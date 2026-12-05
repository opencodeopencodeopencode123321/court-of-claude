const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = path.join(__dirname, '..', 'app', 'court-of-claude.html');
const PDF_PATH = path.join(__dirname, '..', 'pdfs', 'aether-proposal.pdf');
const PROMPT_PATH = path.join(__dirname, '..', 'prompts', 'aether-ultimate-prompt.txt');
const PORT = 8769;
const LOG_FILE = path.join(__dirname, '..', 'results', 'ultimate-result.log');

const server = http.createServer((req, res) => {
  const filePath = req.url === '/' ? HTML_PATH : path.join(path.dirname(HTML_PATH), '../pdfs', path.basename(req.url));
  try {
    const content = fs.readFileSync(filePath);
    const ext = path.extname(filePath);
    const types = { '.html': 'text/html', '.pdf': 'application/pdf' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
    res.end(content);
  } catch (e) {
    res.writeHead(404);
    res.end('Not found');
  }
});

function log(msg) {
  const ts = new Date().toISOString().slice(11, 19);
  const line = `[${ts}] ${msg}`;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\n');
}

const PROPOSAL = fs.readFileSync(PROMPT_PATH, 'utf-8').trim();

let attemptNum = 1;
const attemptArg = process.argv.find(a => a.startsWith('--attempt='));
if (attemptArg) attemptNum = parseInt(attemptArg.split('=')[1]) || 1;

server.listen(PORT, async () => {
  log('=== ULTIMATE TRIAL — Attempt ' + attemptNum + ' ===');
  log('Server on http://localhost:' + PORT);
  log('Prompt: ' + path.basename(PROMPT_PATH) + ' (' + PROPOSAL.length + ' chars)');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(300000);

  page.on('console', msg => {
    if (msg.type() === 'error') log('JS: ' + msg.text().substring(0, 200));
  });
  page.on('pageerror', err => log('PAGE ERROR: ' + err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0', timeout: 30000 });
  log('Page loaded');

  // Click Ultimate Trial mode (first card - accent-whitegold)
  await page.click('.mode-card.accent-whitegold');
  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  log('Ultimate Trial mode selected');

  await new Promise(r => setTimeout(r, 1500));

  // Attach PDF
  await page.setInputFiles('#file-input', PDF_PATH);
  await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
  log('PDF attached: ' + path.basename(PDF_PATH));

  // Type proposal
  await page.fill('#chat-input', PROPOSAL);
  log('Proposal typed');

  // Submit
  await page.click('#send-btn');
  log('Submitted — waiting for verdict (timeout: 300s)...');

  try {
    const startTime = Date.now();
    await page.waitForFunction(() => {
      const v = document.getElementById('verdict');
      return v && v.style.opacity === '1';
    }, { timeout: 300000, polling: 1000 });

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    await new Promise(r => setTimeout(r, 2000));
    log('Verdict loaded (' + elapsed + 's)');

    const badge = (await page.textContent('#verdict-badge')).trim();
    const byline = (await page.textContent('#verdict-byline')).trim();
    const provider = (await page.textContent('#provider-tag')).trim();
    const fv = (await page.textContent('#fv-value').catch(() => 'N/A')).trim();

    // Get stage results
    const stages = await page.$$eval('.stage-card', cards => cards.map(c => {
      const name = c.querySelector('.stage-card-name')?.textContent;
      const score = c.querySelector('.stage-score')?.textContent;
      const pill = c.querySelector('.stage-verdict-pill')?.textContent;
      return { name: name || '', score: score || '', pill: pill || '' };
    }));

    log('\n══════════════════════════════════════');
    log('BADGE: ' + badge);
    log('TIME: ' + elapsed + 's');
    log('PROVIDER: ' + provider);
    log('FINAL: ' + fv);
    log('STAGES (' + stages.length + '):');
    stages.forEach((s, i) => {
      const marker = s.pill === 'EXECUTED' ? ' ✗' : s.pill === 'ADVANCED' ? ' ✓' : '  ';
      log('  ' + marker + ' ' + (i + 1).toString().padStart(2) + '. ' + s.name.padEnd(24) + ' ' + s.score.padStart(6) + ' ' + s.pill);
    });
    log('BYLINE: ' + byline.substring(0, 300));
    log('══════════════════════════════════════\n');

    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'ultimate-verdict.png'), fullPage: true });

    const passed = badge === 'PASSED';
    log('RESULT: ' + (passed ? '★★★★★ PASSED' : '✗ DENIED'));
    if (!passed) {
      const failedStage = stages.find(s => s.pill === 'EXECUTED');
      if (failedStage) log('FAILED AT: ' + failedStage.name + ' (' + failedStage.score + ')');
      log('REASON: ' + byline.substring(0, 300));
    }

    await browser.close();
    server.close();
    process.exit(passed ? 0 : 1);
  } catch (err) {
    log('TIMEOUT/ERROR after 300s: ' + err.message);
    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'ultimate-error.png'), fullPage: true });
    await browser.close();
    server.close();
    process.exit(1);
  }
});
