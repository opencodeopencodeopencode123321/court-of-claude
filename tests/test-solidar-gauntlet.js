const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = path.join(__dirname, '..', 'app', 'court-of-claude.html');
const PDF_PATH = path.join(__dirname, '..', 'pdfs', 'solidar-plattform.pdf');
const PROMPT_PATH = path.join(__dirname, '..', 'prompts', 'solidar-gauntlet-prompt.txt');
const PORT = 8770;
const LOG_FILE = path.join(__dirname, '..', 'results', 'solidar-gauntlet.log');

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

server.listen(PORT, async () => {
  log('=== SOLIDAR ZUKUNFT — GAUNTLET ===');
  log('Server on http://localhost:' + PORT);
  log('Prompt: ' + path.basename(PROMPT_PATH) + ' (' + PROPOSAL.length + ' chars)');

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  page.on('console', msg => {
    if (msg.type() === 'error') log('JS error: ' + msg.text().substring(0, 200));
  });
  page.on('pageerror', err => log('PAGE ERROR: ' + err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
  log('Page loaded');

  // Click Gauntlet mode (second card - index 1)
  const cards = await page.$$('.mode-card');
  await cards[1].click();
  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  log('Gauntlet mode selected');

  await new Promise(r => setTimeout(r, 1000));

  // Attach PDF
  await page.setInputFiles('#file-input', PDF_PATH);
  await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
  log('PDF attached');

  // Type proposal from prompt file
  await page.fill('#chat-input', PROPOSAL);
  log('Proposal typed (' + PROPOSAL.length + ' chars)');

  // Submit
  await page.click('#send-btn');
  log('Submitted - waiting for verdict...');

  try {
    await page.waitForFunction(() => {
      const v = document.getElementById('verdict');
      return v && v.style.opacity === '1';
    }, { timeout: 180000 });

    await new Promise(r => setTimeout(r, 2000));
    log('Verdict loaded');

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

    log('\n══════════════════════════════');
    log('Badge: ' + badge);
    log('Time: ' + ((Date.now() - (new Date().getTime() - 2000)) / 1000).toFixed(1) + 's');
    log('Provider: ' + provider);
    log('Final: ' + fv);
    log('Stages (' + stages.length + '):');
    stages.forEach((s, i) => log('  ' + (i + 1) + '. ' + s.name + ' | ' + s.score + ' | ' + s.pill));
    log('Byline: ' + byline.substring(0, 200));
    log('══════════════════════════════\n');

    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'solidar-gauntlet-verdict.png'), fullPage: true });

    const passed = badge === 'PASSED';
    log('RESULT: ' + (passed ? '✓ PASSED' : '✗ ' + badge));
    if (!passed) {
      const failedStage = stages.find(s => s.pill === 'EXECUTED');
      log('FAILURE REASON: ' + byline.substring(0, 300));
      if (failedStage) log('FAILED AT: ' + failedStage.name + ' (' + failedStage.score + ')');
    }

    await browser.close();
    server.close();
    process.exit(passed ? 0 : 1);
  } catch (err) {
    log('ERROR: ' + err.message);
    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'solidar-gauntlet-error.png'), fullPage: true });
    await browser.close();
    server.close();
    process.exit(1);
  }
});
