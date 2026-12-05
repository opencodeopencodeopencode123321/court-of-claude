const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = 'C:\\Users\\LegrandFlynn\\court-of-claude\\app\\court-of-claude.html';
const PDF_PATH = 'C:\\Users\\LegrandFlynn\\court-of-claude\\pdfs\\polaris-proposal.pdf';
const PORT = 8765;
const LOG_FILE = 'C:\\Users\\LegrandFlynn\\court-of-claude\\results\\test-all-modes.log';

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
  const ts = new Date().toISOString().slice(11,19);
  const line = `[${ts}] ${msg}`;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\n');
}

const POLARIS_FULL = `Your honor. Polaris Cold Storage Development LLC proposes to build a 150,000 SF pharmaceutical-grade cold storage facility in Greenville-Spartanburg, SC — the first GDP-certified third-party pharma cold storage within 60 miles of 12+ FDA-registered drug manufacturing facilities.

The market gap is well-documented. The US cold storage market is $46.3B (2025) growing at 10.7% CAGR. 60% of existing inventory was built before 1990 with an average age of 42 years (Newmark 2025). Modern cold storage comprises only 1.9% of total US industrial base. The GLP-1 drug market alone requires $53.6B in 2023 growing to $119.8B by 2030 (PharmaSalmanac 2025) — all requiring 2°-8°C cold chain. Despite this, the GSP region has zero pharmaceutical-grade third-party cold storage capacity.

Our 150,000 SF facility will have three temperature zones: pharma cold (2°-8°C), frozen (-20°C), and ambient, with semi-automated ASRS. Total project cost is $42.5M or $235/SF all-in, which is 15% below the national average due to GSP's low-cost construction market. Stabilized NOI of $4.8M delivers an 11.3% yield on cost.

Competitive analysis shows Lineage (2.1B cu ft, global #1) and Americold (1.3B cu ft, $2.6B revenue) dominate food cold chain but have zero pharma-dedicated GDP facilities in the Southeast interior. Americold posted a $114.5M net loss in 2025 with an aging portfolio. US Cold Storage (founded 1891) is food-focused. Polaris would be the region's first new-build pharma-grade facility.

Every objection has been addressed. Interest rate risk: 6.5% fixed-rate loan with 2-year interest-only period, providing 480bps debt service coverage. Tenant concentration: maximum 35% single tenant, with a signed LOI for 28K SF (45% of pharma zone) and three additional prospects. Construction risk: GMP contract with 7.5% contingency, pre-construction 90% complete. GLP-1 dependency: facility serves food cold chain (80% of demand) as diversified revenue base. Competition: 18-24 month construction timeline, specialty contractor scarcity, and 2.5MW minimum power requirements create high barriers to entry.

Financials are conservative. Year 1: 60% occupancy, $3.6M revenue, $2.7M NOI. Year 2: 92% occupancy, $5.8M revenue, $4.8M NOI. Year 5 sale to institutional buyer at 6.5% cap rate yields ~$74M gross value ($32M gain on $42.5M cost). Capital stack: $17M equity (40%), $25.5M construction loan (60%, 6.5%, 25-year amortization). Institutional LP committed for 60% of equity.

The sponsors have developed 1.2M+ SF of industrial assets across the Southeast over 15 years including 280K SF of cold storage, both stabilized within 14 months. GC has completed 8 cold storage projects. Refrigeration partner is a top-5 national design-build firm.

Your honor.`;

const SUMMARY_TEXT = `Hey — I'm working on a cold storage business. We want to build pharmaceutical-grade cold storage in South Carolina where there's a shortage. The GLP-1 drug boom means more biologics need temperature-controlled storage. We'd be the only pharma-grade facility in the region. Construction costs are $42.5M, projected returns are solid at 11.3% yield. What do you think?`;

const MODES = [
  { name: 'summary',    label: 'SUMMARY HEARING',   card: '.mode-card.accent-teal',        needsPdf: false, text: SUMMARY_TEXT,     wantsHonor: false, timeout: 60000 },
  { name: 'gauntlet',   label: 'THE GAUNTLET',      card: null,                             needsPdf: true,  text: POLARIS_FULL,   wantsHonor: true,  timeout: 120000, cardIdx: 1 },
  { name: 'fulltrial',  label: 'THE FULL TRIAL',    card: '.mode-card.accent-crimson',     needsPdf: true,  text: POLARIS_FULL,   wantsHonor: true,  timeout: 120000 },
  { name: 'ultimate',   label: 'THE ULTIMATE TRIAL', card: '.mode-card.accent-whitegold',   needsPdf: true,  text: POLARIS_FULL,   wantsHonor: true,  timeout: 300000 },
];

async function testMode(page, modeConfig) {
  page.setDefaultTimeout(300000);
  const { name, label, card, needsPdf, text, wantsHonor, timeout, cardIdx } = modeConfig;
  log(`\n──── ${label} ────`);

  if (card) {
    await page.click(card);
  } else if (cardIdx !== undefined) {
    await page.evaluate((idx) => document.querySelectorAll('.mode-card')[idx].click(), cardIdx);
  }

  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 15000 });
  const modeLabel = await page.textContent('#mode-label');
  log(`Mode label: ${modeLabel.trim()}`);

  if (needsPdf) {
    await page.setInputFiles('#file-input', PDF_PATH);
    await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
    log('PDF attached');
  }

  await page.fill('#chat-input', text);
  log(`Proposal typed (${text.length} chars)`);

  await page.click('#send-btn');
  log('Submitted — waiting for verdict...');

  const jsErrors = [];
  const handleError = msg => { if (msg.type() === 'error') jsErrors.push(msg.text()); };
  page.on('console', handleError);

  const timeoutMs = timeout || 120000;
  const startTime = Date.now();

  try {
    await page.waitForFunction(
      () => { const v = document.getElementById('verdict'); return v && v.style.opacity === '1'; },
      { timeout: timeoutMs, polling: 1000 }
    );

    const elapsed = Date.now() - startTime;
    await new Promise(r => setTimeout(r, 2000));
    log(`Verdict loaded (${(elapsed/1000).toFixed(1)}s)`);

    const badge = (await page.textContent('#verdict-badge')).trim();
    const byline = (await page.textContent('#verdict-byline')).trim();
    const provider = (await page.textContent('#provider-tag')).trim();
    const fv = (await page.textContent('#fv-value').catch(() => 'N/A')).trim();
    const pills = await page.$$eval('.provider-pill', els => els.map(e => e.textContent.trim()));
    const headerText = (await page.textContent('#report-header')).trim();

    let stages = [];
    if (name !== 'summary') {
      stages = await page.$$eval('.stage-card', cards => cards.map(c => {
        const nameEl = c.querySelector('.stage-card-name');
        const scoreEl = c.querySelector('.stage-score');
        const pillEl = c.querySelector('.stage-verdict-pill');
        return {
          name: nameEl?.textContent || '',
          score: scoreEl?.textContent || '',
          pill: pillEl?.textContent || ''
        };
      }));
    }

    const passed = badge === 'PASSED';

    log(`Badge: ${badge}`);
    log(`Byline: ${byline.substring(0, 100)}...`);
    log(`Provider: ${provider || '(none)'}`);
    log(`Final: ${fv}`);
    log(`Header: ${headerText}`);
    log(`Provider pills: ${pills.join(', ') || '(none)'}`);
    log(`Stages: ${stages.length}`);
    stages.slice(0, 5).forEach((s, i) => log(`  ${i+1}. ${s.name} | ${s.score || 'N/A'} | ${s.pill || 'N/A'}`));
    if (stages.length > 5) log(`  ... and ${stages.length - 5} more`);
    if (jsErrors.length) log(`JS errors: ${jsErrors.join('; ')}`);
    log(`RESULT: ${passed ? '✓ PASSED' : '✗ ' + badge}`);

    await page.screenshot({ path: `C:\\Users\\LegrandFlynn\\court-of-claude\\results\\verdict-${name}.png`, fullPage: true });

    page.removeListener('console', handleError);
    return { passed, badge, byline, provider, fv, stages, headerText, pills, jsErrors, elapsed };
  } catch (err) {
    const elapsed = Date.now() - startTime;
    log(`ERROR after ${(elapsed/1000).toFixed(1)}s: ${err.message}`);
    if (jsErrors.length) log(`JS errors: ${jsErrors.join('; ')}`);
    await page.screenshot({ path: `C:\\Users\\LegrandFlynn\\court-of-claude\\results\\verdict-${name}-error.png`, fullPage: true });
    page.removeListener('console', handleError);
    return { passed: false, badge: 'ERROR', byline: err.message, provider: '', fv: '', stages: [], headerText: '', pills: [], jsErrors, elapsed };
  }
}

server.listen(PORT, async () => {
  log('Server started on http://localhost:' + PORT);

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on('pageerror', err => log('PAGE ERROR: ' + err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
  log('Page loaded');

  const pills = await page.$$eval('.provider-pill', els => els.map(e => e.textContent));
  log('Welcome provider pills:', pills.join(', ') || '(none)');

  // Mode cards present
  const cardCount = await page.$$eval('.mode-card', els => els.length);
  log(`Mode cards: ${cardCount}`);
  if (cardCount !== 4) log('WARNING: expected 4 mode cards, found ' + cardCount);

  const results = {};

  for (const modeConfig of MODES) {
    results[modeConfig.name] = await testMode(page, modeConfig);
    if (modeConfig.name !== MODES[MODES.length - 1].name) {
      await page.click('.new-session-btn');
      await new Promise(r => setTimeout(r, 1500));
      log('Back to welcome screen');
    }
  }

  log('\n══════════════════════════════════');
  log('  ALL 4 MODES TEST COMPLETE');
  log(`  Summary:      ${results.summary.badge}    (${(results.summary.elapsed/1000).toFixed(1)}s)`);
  log(`  Gauntlet:     ${results.gauntlet.badge}  (${(results.gauntlet.elapsed/1000).toFixed(1)}s)`);
  log(`  Full Trial:   ${results.fulltrial.badge}  (${(results.fulltrial.elapsed/1000).toFixed(1)}s)`);
  log(`  Ultimate:     ${results.ultimate.badge} (${(results.ultimate.elapsed/1000).toFixed(1)}s)`);
  log('');
  ['summary', 'gauntlet', 'fulltrial', 'ultimate'].forEach(n => {
    const r = results[n];
    if (r.jsErrors?.length) log(`  ${n}: ${r.jsErrors.length} JS errors`);
    if (!r.passed && r.badge !== 'HEARD') log(`  ${n}: ${r.badge} - ${r.byline.substring(0, 80)}`);
  });
  log('══════════════════════════════════\n');

  await page.screenshot({ path: 'C:\\Users\\LegrandFlynn\\court-of-claude\\results\\final-screenshot.png', fullPage: true });
  await browser.close();
  server.close();

  const allOk = ['summary', 'gauntlet', 'fulltrial', 'ultimate'].every(n => results[n].badge !== 'ERROR');
  process.exit(allOk ? 0 : 1);
});
