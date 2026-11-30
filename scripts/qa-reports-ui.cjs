const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const WebSocket = require('/home/klaus/projects/tradeai/apis/node_modules/ws');

const BASE = 'http://127.0.0.1:7172';
const PORT = 9555;
const email = fs.readFileSync('/tmp/qa-email.txt', 'utf8').trim();
const pass = 'Senha-Forte-99';

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => resolve(JSON.parse(body)));
    }).on('error', reject);
  });
}

class Cdp {
  constructor(ws) { this.ws = ws; this.seq = 0; this.waiters = new Map();
    ws.on('message', (b) => {
      const msg = JSON.parse(b.toString());
      if (msg.id && this.waiters.has(msg.id)) {
        const { resolve, reject } = this.waiters.get(msg.id);
        this.waiters.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.seq;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.waiters.set(id, { resolve, reject }));
  }
  async eval(expression) {
    const result = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  }
}

async function sleep(ms) { await new Promise((r) => setTimeout(r, ms)); }

async function main() {
  const login = await new Promise((resolve, reject) => {
    const data = JSON.stringify({ email, password: pass });
    const req = http.request({ hostname: '127.0.0.1', port: 7171, path: '/v1/auth/login', method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': data.length } }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => resolve(JSON.parse(body)));
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
  const token = login.accessToken;
  const out = {};

  const chrome = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/qa-reports-ui', 'about:blank'], { stdio: 'ignore' });
  let list;
  for (let i = 0; i < 30; i++) {
    try { list = await get(`http://127.0.0.1:${PORT}/json/list`); break; } catch { await sleep(200); }
  }
  const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.on('open', r));
  const cdp = new Cdp(ws);
  await cdp.send('Page.enable');
  await cdp.send('Page.navigate', { url: `${BASE}/pt-BR/login` });
  await sleep(800);
  await cdp.eval(`localStorage.setItem('tradeai_token', ${JSON.stringify(token)}); localStorage.setItem('tradeai_remember', '1');`);
  await cdp.send('Page.navigate', { url: `${BASE}/pt-BR/app/relatorios` });
  await sleep(2500);
  const text = await cdp.eval('document.body.innerText');
  out.pathname = await cdp.eval('location.pathname');
  out.expiredWall = /acesso terminou|choose a plan/i.test(text);
  out.hasReports = /Relat|Simulador|Equity|Patrim/i.test(text);
  out.strategyCount = await cdp.eval('document.querySelectorAll("article").length');
  out.hasEma = text.includes('EMA') || text.includes('Cruzamento');
  out.hasCaixa = text.includes('Caixa') || text.includes('QA');
  out.kpiPnl = text.match(/Lucro|PnL|PnL acumulado/i) != null;
  out.filterMinhas = false;
  await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Minhas/i.test(b.textContent))?.click()`);
  await sleep(500);
  const afterMinhas = await cdp.eval('document.body.innerText');
  out.recipeCards = await cdp.eval('document.querySelectorAll("article").length');
  out.filterMinhas = out.recipeCards >= 3;
  out.searchEmpty = false;
  await cdp.eval(`(() => { const i = document.querySelector('input[type=search]'); if (!i) return; const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i),'value'); d.set.call(i,'zzzsemresultado'); i.dispatchEvent(new Event('input',{bubbles:true})); })()`);
  await sleep(300);
  const searchText = await cdp.eval('document.body.innerText');
  out.searchEmpty = /nenhum|nada encontrado|0 estrat/i.test(searchText);
  out.searchShowsOnlyPlaceholder = searchText.includes('Buscar') && !/nenhum|nada/i.test(searchText);

  await cdp.send('Page.navigate', { url: `${BASE}/pt-BR/app/criar` });
  await sleep(1200);
  const hub = await cdp.eval('document.body.innerText');
  out.hubOk = /Montar|Começar|passo a passo|Texto livre/i.test(hub);
  out.trialMeter = /prompts|teste|trial/i.test(hub);

  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await sleep(400);
  out.mobileOverflow = await cdp.eval('document.body.scrollWidth > 420');

  await cdp.send('Page.navigate', { url: `${BASE}/en/app/relatorios` });
  await sleep(2000);
  const enText = await cdp.eval('document.body.innerText');
  out.enLeaksPt = /Patrimônio|Todas as estratégias|Minhas estratégias/.test(enText) === false ? false : /Minhas|Todas/.test(enText);

  chrome.kill();
  ws.close();
  fs.writeFileSync('/tmp/qa-reports-ui.json', JSON.stringify(out, null, 2));
  console.log(JSON.stringify(out, null, 2));
}

main().catch((e) => { console.error(e); process.exit(1); });