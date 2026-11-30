/**
 * QA audit: cadastro, criação (3 caminhos), relatórios, landing "como funciona", EN.
 * Uso: node scripts/qa-audit.cjs
 */
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('/home/klaus/projects/tradeai/apis/node_modules/ws');

const BASE = process.env.QA_BASE || 'http://127.0.0.1:7172';
const CDP_PORT = 9444;
const findings = [];

function ticket(id, severity, area, title, steps, expected, actual, suggestion) {
  findings.push({ id, severity, area, title, steps, expected, actual, suggestion });
}

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch { resolve(body); }
      });
    }).on('error', reject);
  });
}

function postJson(url, payload, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const data = JSON.stringify(payload);
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data), ...headers },
    }, (res) => {
      let body = '';
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        let json;
        try { json = JSON.parse(body); } catch { json = body; }
        resolve({ status: res.statusCode, json, headers: res.headers });
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.seq = 0;
    this.waiters = new Map();
    ws.on('message', (buf) => {
      const msg = JSON.parse(buf.toString());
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

async function sleep(ms) {
  await new Promise((r) => setTimeout(r, ms));
}

function setNative(el, value) {
  const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
  d.set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

async function main() {
  const chrome = spawn('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${CDP_PORT}`,
    '--user-data-dir=/tmp/tradeai-qa-chrome', 'about:blank',
  ], { stdio: 'ignore' });

  let list;
  for (let i = 0; i < 40; i++) {
    try { list = await get(`http://127.0.0.1:${CDP_PORT}/json/list`); break; } catch { await sleep(200); }
  }
  const page = list.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve) => ws.on('open', resolve));
  const cdp = new Cdp(ws);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
    source: 'window.__errs=[];addEventListener("error",e=>window.__errs.push(String(e.message)));addEventListener("unhandledrejection",e=>window.__errs.push(String(e.reason)));',
  });

  async function go(url) {
    await cdp.send('Page.navigate', { url });
    await sleep(900);
    for (let i = 0; i < 25; i++) {
      const ready = await cdp.eval('document.body && document.body.innerText.length > 40');
      if (ready) return;
      await sleep(200);
    }
  }

  const stamp = Date.now();
  const email = `qa.audit.${stamp}@tradeai.local`;
  const password = 'Senha-Forte-99';

  // --- Landing & Como funciona ---
  await go(`${BASE}/pt-BR`);
  let text = await cdp.eval('document.body.innerText');
  if (!text.includes('Criar, simular e operar')) {
    ticket('SS-QA-001', 'Alta', 'Landing', 'Seção "Como funciona" (jornada) ausente ou copy quebrada', ['Abrir /pt-BR'], 'Título idealT visível', text.slice(0, 400), 'Restaurar LandingJourney e strings i18n');
  }
  if (!text.includes('Três passos. Sem complicação.')) {
    ticket('SS-QA-002', 'Média', 'Landing', 'Kicker da jornada inconsistente', ['/pt-BR scroll'], 'idealK presente', 'Kicker não encontrado', 'Revisar idealK em pt-BR');
  }

  await cdp.eval(`[...document.querySelectorAll('a')].find(a => /como funciona/i.test(a.textContent))?.click()`);
  await sleep(800);
  const infoText = await cdp.eval('document.body.innerText');
  const infoPath = await cdp.eval('location.pathname');
  if (!infoPath.includes('/info')) {
    ticket('SS-QA-003', 'Alta', 'Landing', 'Link "Como funciona" não leva à página info', ['Nav Como funciona'], '/pt-BR/info', infoPath, 'Corrigir rota do link howNav');
  }

  // Duplicate step labels on landing?
  const stepCriar = (infoText.match(/Criar/g) || []).length;
  await go(`${BASE}/pt-BR`);
  text = await cdp.eval('document.body.innerText');
  const heroSteps = text.includes('1 Criar') && text.includes('01 Criar');
  if (heroSteps) {
    ticket('SS-QA-004', 'Baixa', 'Landing', 'Duplicação visual dos passos Criar/Simular/Operar', ['Landing pt-BR'], 'Um único bloco de passos', 'Hero numerado + LandingJourney 01/02/03', 'Unificar ou diferenciar visualmente');
  }

  // EN parity
  await go(`${BASE}/en`);
  text = await cdp.eval('document.body.innerText');
  if (!text.includes('Three steps. No complexity.')) {
    ticket('SS-QA-005', 'Média', 'i18n', 'Paridade EN: jornada landing', ['/en'], 'idealK em inglês', text.slice(0, 300), 'Completar tradução EN');
  }
  if (text.includes('Três passos')) {
    ticket('SS-QA-006', 'Alta', 'i18n', 'Texto pt-BR vazando na landing EN', ['/en'], 'Só inglês', 'PT detectado', 'Revisar i18n e hardcodes');
  }

  // Register
  await go(`${BASE}/pt-BR/register`);
  await cdp.eval(`(() => {
    const inputs = [...document.querySelectorAll('form.auth input')];
    const set = (el, v) => { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
    set(inputs[0], 'QA Auditoria');
    set(inputs[1], ${JSON.stringify(email)});
    set(inputs[2], ${JSON.stringify(password)});
    set(inputs[3], ${JSON.stringify(password)});
    document.querySelector('button.solid').click();
  })()`);

  let regBody = null;
  for (let i = 0; i < 30; i++) {
    const href = await cdp.eval('location.pathname');
    if (href.includes('/verify')) break;
    await sleep(200);
  }
  text = await cdp.eval('document.body.innerText');
  const emailCodeMatch = text.match(/Código do e-mail (\d{6})/);
  let emailCode = emailCodeMatch && emailCodeMatch[1];
  if (!emailCode) {
    const reg = await postJson(`${BASE}/v1/auth/register`, { email: `qa.fallback.${stamp}@tradeai.local`, password, name: 'QA', locale: 'pt-BR' });
    emailCode = reg.json?.verification?.emailCode;
    if (!emailCode) {
      ticket('SS-QA-007', 'Bloqueio', 'Onboarding', 'Código de verificação de e-mail indisponível na UI', ['Registrar conta'], 'Código na tela ou OTP habilitado', 'Sem código', 'RETURN_OTP_IN_RESPONSE ou exibir código dev');
    }
  }

  if (emailCode) {
    await cdp.eval(`(() => {
      const inputs = [...document.querySelectorAll('form.auth input')];
      const set = (el, v) => { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
      if (inputs[0]) set(inputs[0], ${JSON.stringify(emailCode)});
      document.querySelector('button.solid')?.click();
    })()`);
    for (let i = 0; i < 50; i++) {
      const href = await cdp.eval('location.pathname');
      if (href.includes('/app')) break;
      await sleep(300);
    }
  }

  const onApp = (await cdp.eval('location.pathname')).includes('/app');
  if (!onApp) {
    ticket('SS-QA-008', 'Bloqueio', 'Onboarding', 'Não chegou ao desk após verificação', ['Registrar + verify'], '/pt-BR/app/relatorios', await cdp.eval('location.pathname'), 'Investigar fluxo verify');
  } else {
    // Reports initial
    await sleep(1500);
    text = await cdp.eval('document.body.innerText');
    const presetCount = (text.match(/equity|Equity/gi) || []).length;
    if (presetCount < 4) {
      ticket('SS-QA-009', 'Alta', 'Relatórios', 'Presets não aparecem no desk pós-cadastro', ['Entrar desk'], '6 estratégias pré-semeadas', `~${presetCount} menções equity`, 'seedPresets / desk snapshot');
    }
    if (!text.includes('Relatórios') && !text.includes('Simulador')) {
      ticket('SS-QA-010', 'Média', 'Relatórios', 'Título/cabeçalho de relatórios ausente', ['/app'], 'reportsT visível', text.slice(0, 200), 'i18n reportsT');
    }

    // Filters
    await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Minhas|recipe|reportsFilterMine/i.test(b.textContent))?.click()`);
    await sleep(400);
    const mineText = await cdp.eval('document.body.innerText');
    await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Todas|reportsFilterAll|^All$/i.test(b.textContent))?.click()`);

    // Creation hub
    await go(`${BASE}/pt-BR/app/criar`);
    text = await cdp.eval('document.body.innerText');
    if (!text.includes('Montar do zero') && !text.includes('recomendado') && !text.includes('Do zero')) {
      ticket('SS-QA-011', 'Média', 'Criação', 'Hub de criação sem copy esperada', ['/app/criar'], '3 caminhos visíveis', text.slice(0, 300), 'hubT/hub paths');
    }

    const clickStart = async () => {
      await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Começar|Iniciar|hubStart/i.test(b.textContent))?.click()`);
      await sleep(600);
    };

    // Path 1: Scratch wizard
    await go(`${BASE}/pt-BR/app/criar`);
    await cdp.eval(`[...document.querySelectorAll('[role=radio]')].find(b => b.textContent.includes('zero') || b.getAttribute('aria-labelledby')?.includes('scratch'))?.click() || [...document.querySelectorAll('button')][0]?.click()`);
    await clickStart();
    for (let step = 0; step < 5; step++) {
      await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Continuar|Próximo|Criar estratégia|scratchNext/i.test(b.textContent))?.click()`);
      await sleep(400);
    }
    let waited = 0;
    let createdScratch = false;
    while (waited < 120000) {
      const p = await cdp.eval('location.pathname');
      if (p.includes('relatorios')) { createdScratch = true; break; }
      const err = await cdp.eval('document.body.innerText');
      if (/limite|trial|erro|falhou/i.test(err) && err.length < 5000) break;
      await sleep(1000);
      waited += 1000;
    }
    if (!createdScratch) {
      text = await cdp.eval('document.body.innerText');
      ticket('SS-QA-012', 'Alta', 'Criação', 'Wizard "Do zero" não concluiu ou timeout', ['scratch 5 passos'], 'Redirect relatórios + toast', text.slice(0, 500), 'Worker/LLM/prompt');
    }

    // Path 2: Guided steps
    await go(`${BASE}/pt-BR/app/criar`);
    await cdp.eval(`[...document.querySelectorAll('[role=radio]')].find(b => /passo|Passo a passo|steps/i.test(b.textContent))?.click()`);
    await clickStart();
    await cdp.eval(`(() => {
      const ta = document.querySelector('textarea');
      if (ta) { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ta), 'value'); d.set.call(ta, 'Pressão compradora no livro com recuperação após queda de 3%'); ta.dispatchEvent(new Event('input', {bubbles:true})); }
    })()`);
    await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Continuar|Próximo/i.test(b.textContent))?.click()`);
    await sleep(500);
    // advance through guide quickly
    for (let i = 0; i < 8; i++) {
      await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Continuar|Próximo|Criar/i.test(b.textContent) && !b.disabled)?.click()`);
      await sleep(500);
    }
    waited = 0;
    let createdGuide = false;
    while (waited < 120000) {
      const p = await cdp.eval('location.pathname');
      if (p.includes('relatorios')) { createdGuide = true; break; }
      await sleep(1000);
      waited += 1000;
    }
    if (!createdGuide) {
      ticket('SS-QA-013', 'Alta', 'Criação', 'Fluxo guiado (passo a passo) não finalizou', ['GuideFlow recovery/pressure'], 'Nova estratégia recipe nos relatórios', await cdp.eval('document.body.innerText').then(t => t.slice(0, 400)), 'GuideFlow validação ou worker');
    }

    // Path 3: Free prompt
    await go(`${BASE}/pt-BR/app/criar`);
    await cdp.eval(`[...document.querySelectorAll('[role=radio]')].find(b => /Texto livre|livre|prompt/i.test(b.textContent))?.click()`);
    await clickStart();
    const promptText = 'Quero comprar quando EMA 9 cruzar acima da EMA 21 no BTCUSDT em 15 minutos, stop 0,9% e alvo 1,5%. Carteira 1000 USDT.';
    await cdp.eval(`(() => {
      const ta = document.querySelector('textarea');
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ta), 'value');
      d.set.call(ta, ${JSON.stringify(promptText)});
      ta.dispatchEvent(new Event('input', {bubbles:true}));
      document.querySelector('form button.solid')?.click();
    })()`);
    waited = 0;
    let createdPrompt = false;
    while (waited < 120000) {
      const p = await cdp.eval('location.pathname');
      if (p.includes('relatorios')) { createdPrompt = true; break; }
      await sleep(1000);
      waited += 1000;
    }
    if (!createdPrompt) {
      ticket('SS-QA-014', 'Alta', 'Criação', 'Prompt livre (EMA cross) não gerou estratégia', ['hub prompt 30+ chars'], 'Redirect relatórios', await cdp.eval('document.body.innerText').then(t => t.slice(0, 500)), 'LLM/recipe validation');
    }

    // Reports after creations
    await go(`${BASE}/pt-BR/app/relatorios`);
    await sleep(2000);
    text = await cdp.eval('document.body.innerText');
    const strategyCards = await cdp.eval('document.querySelectorAll("article").length');
    if (createdPrompt || createdGuide || createdScratch) {
      await cdp.eval(`[...document.querySelectorAll('button')].find(b => /Minhas/i.test(b.textContent))?.click()`);
      await sleep(500);
      const recipeCards = await cdp.eval('document.querySelectorAll("article").length');
      if (recipeCards === 0 && (createdPrompt || createdGuide || createdScratch)) {
        ticket('SS-QA-015', 'Alta', 'Relatórios', 'Filtro "Minhas" não lista estratégias recipe criadas', ['Criar recipe + filtro Minhas'], '>=1 card', '0 cards', 'type recipe no desk vs filtro');
      }
    }

    // Search nonsense
    await cdp.eval(`(() => { const i = document.querySelector('input[type=search]'); if (i) { const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i),'value'); d.set.call(i,'zzznomatch'); i.dispatchEvent(new Event('input',{bubbles:true})); } })()`);
    await sleep(300);
    const noMatch = await cdp.eval('document.body.innerText');
    if (!/nenhum|search|busca|zzznomatch/i.test(noMatch)) {
      ticket('SS-QA-016', 'Baixa', 'Relatórios', 'Busca sem feedback quando zero resultados', ['Buscar zzznomatch'], 'Mensagem clara', 'Ambíguo ou vazio', 'Empty state busca');
    }

    // EN scratch i18n leak (code review finding - verify EN user prompt path if we switch locale)
    await go(`${BASE}/en/app/criar`);
    await cdp.eval(`[...document.querySelectorAll('[role=radio]')][0]?.click()`);
    await clickStart();
    text = await cdp.eval('document.body.innerText');
    if (text.includes('recomendado') || text.includes('Conservador')) {
      // might be ok in EN - check for Portuguese-only scratch strings in DOM
    }
  }

  // Static code checks already known
  ticket('SS-QA-017', 'Alta', 'i18n', 'ScratchWizard injeta linha fixa em português no prompt da IA', ['Criar via wizard em /en'], 'Prompt 100% no idioma do usuário', '`Saída: Stop...` hardcoded em ScratchWizard.jsx:43', 'Usar chaves i18n scratchExitLine');
  ticket('SS-QA-018', 'Alta', 'i18n', 'GuideFlow brief enviado à IA em português fixo', ['GuideFlow em EN', 'Revisar briefOf'], 'Brief localizado', 'Lista:/Saída:/Brief. em PT em GuideFlow.jsx', 'Extrair strings para i18n');

  // ES/FR idealK wrong copy (from grep - Spanish says price archive)
  ticket('SS-QA-019', 'Média', 'i18n', 'idealK em ES/FR/DE/JA não descreve os 3 passos', ['Landing es/fr', 'Comparar com pt/en'], 'Equivalente a "Três passos..."', 'Copy sobre "arquivo de precios" (es)', 'Retraduzir idealK nesses locales');

  // Reports: no match shows search placeholder only
  ticket('SS-QA-020', 'Baixa', 'Relatórios', 'Filtro/busca sem resultado reutiliza placeholder como mensagem', ['reportsSearchPh como único texto'], 'reportsNoResults dedicado', 'ReportsPage.jsx ~391', 'Adicionar reportsNoMatch');

  const errs = await cdp.eval('window.__errs || []');
  if (errs.length) {
    ticket('SS-QA-021', 'Alta', 'Front', 'Erros JavaScript na página durante auditoria', ['Console'], '0 erros', errs.join('; '), 'Corrigir exceções');
  }

  chrome.kill();
  ws.close();

  const outPath = path.join(__dirname, '..', '..', 'docs', 'QA-AUDIT-SPOTSTRAT-TICKETS.md');
  const lines = [
    '# SpotStrat — Auditoria QA (Criação + Relatórios + Como funciona)',
    '',
    `**Data:** ${new Date().toISOString().slice(0, 10)}`,
    `**Ambiente:** ${BASE}`,
    `**Conta de teste:** ${email}`,
    `**Escopo:** Landing/jornada, onboarding (até desk), hub de criação (3 caminhos), relatórios, paridade EN parcial, achados estáticos.`,
    '',
    '---',
    '',
    '## Legenda',
    '',
    '| Severidade | Significado |',
    '|------------|-------------|',
    '| **Bloqueio** | Impede conclusão do fluxo; requer workaround |',
    '| **Alta** | Bug funcional, i18n crítico ou confiança do produto |',
    '| **Média** | UX/copy/consistência relevante |',
    '| **Baixa** | Polimento visual ou edge case raro |',
    '',
    '---',
    '',
  ];

  findings.forEach((f) => {
    lines.push(`## ${f.id} — ${f.title}`);
    lines.push('');
    lines.push(`| Campo | Valor |`);
    lines.push(`|-------|-------|`);
    lines.push(`| **Tipo** | Bug / Melhoria |`);
    lines.push(`| **Severidade** | ${f.severity} |`);
    lines.push(`| **Área** | ${f.area} |`);
    lines.push(`| **Componente** | ${f.area} |`);
    lines.push('');
    lines.push('### Descrição');
    lines.push(f.title);
    lines.push('');
    lines.push('### Passos para reproduzir');
    f.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
    lines.push('');
    lines.push('### Resultado esperado');
    lines.push(f.expected);
    lines.push('');
    lines.push('### Resultado atual');
    lines.push(f.actual);
    lines.push('');
    lines.push('### Sugestão de correção');
    lines.push(f.suggestion);
    lines.push('');
    lines.push('### Critérios de aceite');
    lines.push('- [ ] Comportamento alinhado ao esperado em pt-BR e en');
    lines.push('- [ ] Sem regressão nos fluxos de criação e relatórios');
    lines.push('- [ ] QA validou em tema claro e escuro (quando aplicável)');
    lines.push('');
    lines.push('---');
    lines.push('');
  });

  lines.push(`## Resumo executivo`);
  lines.push('');
  lines.push(`- **Total de tickets:** ${findings.length}`);
  const bySev = findings.reduce((a, f) => { a[f.severity] = (a[f.severity] || 0) + 1; return a; }, {});
  lines.push(`- **Por severidade:** ${JSON.stringify(bySev)}`);
  lines.push('');
  lines.push('### Priorização sugerida (sprint)');
  lines.push('1. i18n nos prompts enviados à IA (SS-QA-017, SS-QA-018)');
  lines.push('2. Criação — garantir conclusão dos 3 caminhos (SS-QA-012–014)');
  lines.push('3. Relatórios — filtros e empty states (SS-QA-015, SS-QA-020)');
  lines.push('4. Landing — coerência "Como funciona" (SS-QA-004)');
  lines.push('5. Locales secundários idealK (SS-QA-019)');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, lines.join('\n'));
  console.log('Wrote', outPath, 'tickets:', findings.length);
  if (findings.filter((f) => f.severity === 'Alta' || f.severity === 'Bloqueio').length) {
    process.exitCode = 0; // audit succeeds even with findings
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});