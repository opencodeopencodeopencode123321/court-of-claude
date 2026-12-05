const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = path.join(__dirname, '..', 'app', 'court-of-claude.html');
const PROMPT_PATH = path.join(__dirname, '..', 'prompts', 'solidar-summary-prompt.txt');
const PORT = 8770;
const LOG_FILE = path.join(__dirname, '..', 'results', 'solidar-summary.log');

const server = http.createServer((req, res) => {
  const filePath = req.url === '/' ? HTML_PATH : path.join(path.dirname(HTML_PATH), '../pdfs', path.basename(req.url));
  try {
    const content = fs.readFileSync(filePath);
    const ext = path.extname(filePath);
    const types = { '.html': 'text/html' };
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

server.listen(PORT, async () => {
  log('=== SOLIDAR ZUKUNFT — SUMMARY HEARING ===');
  log('Server on http://localhost:' + PORT);
  log('Prompt: ' + path.basename(PROMPT_PATH) + ' (' + PROPOSAL.length + ' chars)');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(60000);

  page.on('console', msg => {
    if (msg.type() === 'error') log('JS: ' + msg.text().substring(0, 150));
  });
  page.on('pageerror', err => log('PAGE ERROR: ' + err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0', timeout: 30000 });
  log('Page loaded');

  // Click Summary mode (teal card)
  await page.click('.mode-card.accent-teal');
  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  log('Summary mode selected');
  await new Promise(r => setTimeout(r, 1000));

  // Type proposal
  await page.fill('#chat-input', PROPOSAL);
  log('Proposal typed');

  // Submit
  await page.click('#send-btn');
  log('Submitted - waiting for verdict...');

  try {
    await page.waitForFunction(() => {
      const v = document.getElementById('verdict');
      return v && v.style.opacity === '1';
    }, { timeout: 60000 });

    await new Promise(r => setTimeout(r, 2000));
    log('Verdict loaded');

    const badge = (await page.textContent('#verdict-badge')).trim();
    const opinion = (await page.textContent('#verdict-byline')).trim();
    const provider = (await page.textContent('#provider-tag')).trim();
    const verdictOverall = (await page.textContent('.fv-value').catch(() => 'N/A')).trim();

    const items = await page.$$eval('.trail-step', els => els.map(e => e.textContent));

    log('\n══════════════════════════════');
    log('Badge: ' + badge);
    log('Provider: ' + provider);
    log('Verdict: ' + verdictOverall);
    log('Opinion: ' + opinion.substring(0, 200) + '...');
    log('Items (' + items.length + '):');
    items.forEach(w => log('  ' + w));
    log('══════════════════════════════\n');

    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'solidar-summary.png'), fullPage: true });

    const passed = verdictOverall.toLowerCase() === 'promising';
    log('RESULT: ' + (passed ? '✓ PASSED (promising)' : '✗ Got: ' + verdictOverall));
    log('\n'); // spacing for next mode

    await browser.close();
    server.close();
    process.exit(passed ? 0 : 1);
  } catch (err) {
    log('ERROR: ' + err.message);
    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'solidar-summary-error.png'), fullPage: true });
    await browser.close();
    server.close();
    process.exit(1);
  }
});
