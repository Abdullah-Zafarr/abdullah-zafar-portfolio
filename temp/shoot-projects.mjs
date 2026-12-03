import { spawn } from 'node:child_process';
import { writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9337;
const userDir = join(tmpdir(), `az-cdp-${Date.now()}`);
mkdirSync(userDir, { recursive: true });

const chrome = spawn(chromePath, [
  '--headless=new',
  '--no-sandbox',
  '--disable-gpu',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDir}`,
  '--window-size=1440,960',
  'about:blank'
], { stdio: 'ignore' });

const wait = ms => new Promise(r => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await wait(150);
  }
  throw new Error('CDP timeout');
}

let id = 0;
async function run() {
  const wsUrl = await getWs();
  const ws = new WebSocket(wsUrl);
  await new Promise(res => ws.addEventListener('open', res, { once: true }));

  const pending = new Map();
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, msg => msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result));
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');

  const shoot = async (w, h, outFile) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
    await send('Page.navigate', { url: 'http://127.0.0.1:8765/projects/' });
    await wait(1400);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
    await send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.querySelector('.catalog-head');
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 76);
      })()`
    });
    await wait(450);
    const metrics = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        cards: document.querySelectorAll('.plate-card').length
      })`,
      returnByValue: true
    });
    console.log(`${outFile}:`, metrics.result.value);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(outFile, Buffer.from(shot.data, 'base64'));
  };

  await shoot(1440, 960, 'C:\\Users\\Hp\\Downloads\\abdullah-zafar-portfolio\\temp\\projects-cards-desktop.png');
  await shoot(390, 844, 'C:\\Users\\Hp\\Downloads\\abdullah-zafar-portfolio\\temp\\projects-cards-mobile.png');

  ws.close();
}

try {
  await run();
} finally {
  chrome.kill();
  await wait(300);
  try { rmSync(userDir, { recursive: true, force: true }); } catch {}
}
