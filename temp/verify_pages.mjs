import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profileDir = path.resolve('temp/chrome-verify-profile');
fs.mkdirSync(profileDir, { recursive: true });

const chrome = spawn(chromeExe, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--remote-debugging-port=9229',
  `--user-data-dir=${profileDir}`,
  '--window-size=1440,900',
  'about:blank'
], { stdio: 'ignore' });

async function waitForDevTools() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9229/json/list');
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

const routes = [
  { name: 'home-gate', url: 'http://127.0.0.1:4173/' },
  { name: 'home-browse', url: 'http://127.0.0.1:4173/?profile=Recruiter', shot: 'temp/verify-home.png' },
  { name: 'projects', url: 'http://127.0.0.1:4173/projects/?profile=Recruiter', shot: 'temp/verify-projects.png' },
  { name: 'experience', url: 'http://127.0.0.1:4173/experience/?profile=Recruiter' },
  { name: 'about', url: 'http://127.0.0.1:4173/about/?profile=Recruiter' },
  { name: 'blog', url: 'http://127.0.0.1:4173/blog/?profile=Recruiter' },
  { name: 'contact', url: 'http://127.0.0.1:4173/contact/?profile=Recruiter' },
  { name: '404', url: 'http://127.0.0.1:4173/404.html' }
];

let cdp;
try {
  const wsUrl = await waitForDevTools();
  cdp = await connectCDP(wsUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');

  const consoleErrors = [];
  const failedRequests = [];
  const localRequests = new Map();

  cdp.on('Runtime.exceptionThrown', p => {
    consoleErrors.push(`[exception] ${p.exceptionDetails?.text || ''} ${p.exceptionDetails?.exception?.description || ''}`);
  });
  cdp.on('Runtime.consoleAPICalled', p => {
    if (p.type === 'error') {
      consoleErrors.push(`[console.error] ${p.args.map(a => a.value || a.description).join(' ')}`);
    }
  });
  cdp.on('Network.requestWillBeSent', p => {
    localRequests.set(p.requestId, p.request.url);
  });
  cdp.on('Network.responseReceived', p => {
    const url = p.response.url;
    if (url.startsWith('http://127.0.0.1:4173') && p.response.status >= 400) {
      failedRequests.push(`${p.response.status} ${url}`);
    }
  });
  cdp.on('Network.loadingFailed', p => {
    const url = localRequests.get(p.requestId) || '';
    if (url.startsWith('http://127.0.0.1:4173') && !p.canceled) {
      failedRequests.push(`FAILED ${url}: ${p.errorText}`);
    }
  });

  const results = [];
  for (const r of routes) {
    consoleErrors.length = 0;
    failedRequests.length = 0;
    const loaded = new Promise(res => {
      const handler = () => res();
      cdp.on('Page.loadEventFired', handler);
    });
    await cdp.send('Page.navigate', { url: r.url });
    await loaded;
    await new Promise(res => setTimeout(res, 650));

    const check = await cdp.send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const imgs = [...document.querySelectorAll('img')].map(img => ({
          src: img.getAttribute('src'),
          complete: img.complete,
          naturalWidth: img.naturalWidth
        }));
        const brokenImgs = imgs.filter(i => i.src && (!i.complete || i.naturalWidth === 0));
        const unrenderedIcons = [...document.querySelectorAll('[data-lucide]')].map(el => el.getAttribute('data-lucide'));
        const svgs = document.querySelectorAll('svg.lucide').length;
        const videos = [...document.querySelectorAll('video')].map(v => ({
          preload: v.getAttribute('preload'),
          poster: v.getAttribute('poster'),
          readyState: v.readyState
        }));
        const navTiming = performance.getEntriesByType('navigation')[0];
        return {
          title: document.title,
          imgCount: imgs.length,
          brokenImgs,
          unrenderedIcons,
          renderedLucideSvgs: svgs,
          videos,
          domInteractiveMs: navTiming ? Math.round(navTiming.domInteractive) : null,
          loadEventMs: navTiming ? Math.round(navTiming.loadEventEnd) : null
        };
      })()`
    });

    if (r.shot) {
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(r.shot, Buffer.from(shot.data, 'base64'));
    }

    results.push({
      route: r.name,
      ...check.result.value,
      consoleErrors: [...consoleErrors],
      failedRequests: [...failedRequests]
    });
  }

  console.log(JSON.stringify(results, null, 2));
} finally {
  try { cdp?.close(); } catch {}
  try { chrome.kill(); } catch {}
}
