import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profileDir = path.resolve('temp/chrome-verify-profile-2');
fs.mkdirSync(profileDir, { recursive: true });

const chrome = spawn(chromeExe, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--remote-debugging-port=9231',
  `--user-data-dir=${profileDir}`,
  '--window-size=1440,900',
  'about:blank'
], { stdio: 'ignore' });

async function waitForDevTools() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9231/json/list');
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error('Chrome CDP did not start');
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const listeners = new Map();
    ws.onopen = () => resolve({
      send(method, params = {}) {
        const id = nextId++;
        return new Promise((res, rej) => {
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      },
      on(event, fn) {
        if (!listeners.has(event)) listeners.set(event, []);
        listeners.get(event).push(fn);
      },
      close() { ws.close(); }
    });
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method && listeners.has(msg.method)) {
        for (const fn of listeners.get(msg.method)) fn(msg.params);
      }
    };
    ws.onerror = reject;
  });
}

let cdp;
try {
  const wsUrl = await waitForDevTools();
  cdp = await connectCDP(wsUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');

  const errors = [];
  const failed = [];
  cdp.on('Runtime.exceptionThrown', p => errors.push(p.exceptionDetails?.text || 'exception'));
  cdp.on('Runtime.consoleAPICalled', p => { if (p.type === 'error') errors.push(p.args.map(a => a.value || a.description).join(' ')); });
  cdp.on('Network.responseReceived', p => {
    if (p.response.url.startsWith('http://127.0.0.1:4173') && p.response.status >= 400) failed.push(`${p.response.status} ${p.response.url}`);
  });

  const checkRoute = async (url, fn) => {
    const loaded = new Promise(res => cdp.on('Page.loadEventFired', res));
    await cdp.send('Page.navigate', { url });
    await loaded;
    await new Promise(r => setTimeout(r, 350));
    if (fn) await fn();
    const res = await cdp.send('Runtime.evaluate', {
      returnByValue: true,
      expression: `({
        unconvertedI: document.querySelectorAll('i[data-lucide]').length,
        renderedSvg: document.querySelectorAll('svg.lucide').length
      })`
    });
    return { url, ...res.result.value };
  };

  const rHome = await checkRoute('http://127.0.0.1:4173/?profile=Recruiter');
  const rProj = await checkRoute('http://127.0.0.1:4173/projects/?profile=Recruiter', async () => {
    await cdp.send('Runtime.evaluate', { expression: `document.getElementById('view-grid-btn')?.click();` });
    await new Promise(r => setTimeout(r, 150));
    await cdp.send('Runtime.evaluate', { expression: `document.querySelector('.pcard-link-primary')?.click();` });
    await new Promise(r => setTimeout(r, 250));
  });
  const projModal = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `({ modalOpen: document.getElementById('details-modal')?.open, gridCards: document.querySelectorAll('.project-catalog-card').length })`
  })).result.value;

  const rBlog = await checkRoute('http://127.0.0.1:4173/blog/?profile=Recruiter', async () => {
    await cdp.send('Runtime.evaluate', { expression: `document.querySelector('.read-btn')?.click();` });
    await new Promise(r => setTimeout(r, 250));
  });
  const blogModal = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `({ articleOpen: document.getElementById('article-modal')?.open })`
  })).result.value;

  const rExp = await checkRoute('http://127.0.0.1:4173/experience/?profile=Recruiter');
  const rAbout = await checkRoute('http://127.0.0.1:4173/about/?profile=Recruiter');
  const rContact = await checkRoute('http://127.0.0.1:4173/contact/?profile=Recruiter');
  const r404 = await checkRoute('http://127.0.0.1:4173/404.html');

  console.log(JSON.stringify({
    routes: [rHome, rProj, rBlog, rExp, rAbout, rContact, r404],
    projModal,
    blogModal,
    errors,
    failed
  }, null, 2));
} finally {
  try { cdp?.close(); } catch {}
  try { chrome.kill(); } catch {}
}
