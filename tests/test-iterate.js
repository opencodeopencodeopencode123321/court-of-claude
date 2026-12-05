const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = 'C:\\Users\\LegrandFlynn\\court-of-claude.html';
const PDF_PATH = 'C:\\Users\\LegrandFlynn\\polaris-proposal.pdf';
const PORT = 8765;
const LOG_FILE = 'C:\\Users\\LegrandFlynn\\opencode\\iterations.log';

const server = http.createServer((req, res) => {
  const filePath = req.url === '/' ? HTML_PATH : path.join(path.dirname(HTML_PATH), req.url);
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

const PROPOSALS = [];

// === PROPOSAL v1 ===
PROPOSALS.push({
  version: 1,
  text: `Your honor. Polaris Cold Storage Development LLC proposes to develop a 150,000 SF pharmaceutical-grade cold storage facility in the Greenville-Spartanburg, SC industrial corridor, serving the GLP-1 biologic cold chain market.

The market gap:
The US cold storage market is $46.3B (2025) growing at 10.7% CAGR. Yet 60% of existing inventory was built before 1990 — average age 42 years (Newmark 2025). These legacy facilities lack temperature flexibility, automation readiness, and pharmaceutical GDP certifications. The GSP region has zero pharmaceutical-grade third-party cold storage within 60 miles despite hosting 12+ FDA-registered drug manufacturing facilities.

The asset:
150,000 SF with three temperature zones (pharma cold 2°-8°C, frozen -20°C, ambient). Semi-automated ASRS for high-throughput pharma zone. Total project cost: $42.5M ($235/SF all-in — 15% below national average due to low-cost GSP construction market). Stabilized NOI: $4.8M (11.3% yield on cost).

Market data:
GLP-1 market: $53.6B (2023) to $119.8B projected (2030), 17.5% CAGR, all requiring 2°-8°C cold chain (PharmaSalmanac 2025). Cold storage rents have grown 100%+ since 2020 (Newmark). Pipeline moderating to 5.9M SF — lowest since 2020 — supply constraint ahead. Americold/EQT $1.3B JV in May 2026 valued cold storage at ~$320/SF — validating our $235/SF all-in cost. National cold storage = only 1.9% of total industrial base — specialized, high-barrier sector.

Competitive position:
Lineage and Americold dominate food cold chain but have no pharma-dedicated GDP facility in the Southeast interior. Americold posted a $114.5M net loss in 2025 with an aging legacy portfolio. US Cold Storage (founded 1891) is food-focused with limited pharma certifications. Polaris would be the first new-build pharma-grade facility in the region with fully flexible temperature zones and automated systems.

Objections addressed:
Interest rates: 6.5% fixed, 2yr IO, 480bps DSC. Americold's May 2026 JV at sub-6% cap demonstrates market appetite. Tenant concentration: max 35% single tenant with LOI in hand for 28K SF. 3 additional prospects active. Cost overruns: GMP contract, 7.5% contingency, pre-con 90% complete. GLP-1 uncertainty: facility serves food cold chain as backup (80% of demand). Competition: 18-24 month construction timeline, specialty contractor scarcity, 2.5MW power requirements — high barriers to entry.

Financials (conservative):
Year 1: 60% occupancy, $3.6M revenue, $2.7M NOI. Year 2: 92% occupancy, $5.8M revenue, $4.8M NOI (stabilized). Year 3: 95% occupancy, $6.2M revenue, $5.1M NOI. Equity IRR: 19.2% (10yr projected). Exit at 6.5% cap in year 5 = ~$74M gross value ($32M gain on $42.5M cost).
Capital stack: $17M equity (40%), $25.5M construction loan (60%, 6.5%, 25yr amort). Institutional LP committed for 60% of equity ($10.2M).
Team: Sponsors have developed 1.2M+ SF of industrial/logistics across the Southeast over 15 years, including 280K SF of cold storage. GC pre-qualified with 8 cold storage projects. Refrigeration partner is top-5 national design-build firm.

Your honor.`
});

async function runTest(proposal) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
  log(`Loaded page`);

  // Click Full Trial mode card
  await page.click('.mode-card.accent-crimson');
  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  log(`Full Trial mode selected`);

  // Attach PDF
  await page.setInputFiles('#file-input', PDF_PATH);
  await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
  log(`PDF attached`);

  // Type proposal
  await page.fill('#chat-input', proposal.text);
  log(`Proposal v${proposal.version} typed (${proposal.text.length} chars)`);

  // Submit
  await page.click('#send-btn');
  log(`Submitted — waiting for verdict...`);

  let result = { passed: false, reason: '', scores: [], badge: '', summary: '' };

  try {
    await page.waitForFunction(() => {
      const v = document.getElementById('verdict');
      return v && v.style.opacity === '1';
    }, { timeout: 150000 });

    await new Promise(r => setTimeout(r, 2000));
    log(`Verdict loaded`);

    const badge = await page.textContent('#verdict-badge');
    const byline = await page.textContent('#verdict-byline');
    const provider = await page.textContent('#provider-tag');
    const fv = await page.textContent('#fv-value').catch(() => 'N/A');

    result.badge = badge.trim();
    result.summary = byline.trim();

    log(`Badge: ${result.badge}`);
    log(`Byline: ${result.summary}`);
    log(`Provider: ${provider.trim()}`);
    log(`Final: ${fv.trim()}`);

    // Get stage scores
    const stages = await page.$$eval('.stage-card', cards => cards.map(c => {
      const name = c.querySelector('.stage-card-name')?.textContent;
      const score = c.querySelector('.stage-score')?.textContent;
      const pill = c.querySelector('.stage-verdict-pill')?.textContent;
      return { name, score, pill };
    }));

    result.scores = stages.map(s => ({
      name: s.name || '',
      score: s.score ? parseInt(s.score) : null,
      passed: s.pill === 'ADVANCED',
      sealed: s.pill?.includes('SEALED')
    }));

    log(`Stages (${stages.length}):`);
    stages.forEach((s, i) => log(`  ${i+1}. ${s.name} | ${s.score || 'N/A'} | ${s.pill || 'N/A'}`));

    result.passed = result.badge === 'PASSED';
    if (!result.passed) {
      // Find which stage failed
      const failed = result.scores.find(s => s.score !== null && s.score < 7);
      if (failed) {
        result.reason = `Failed at ${failed.name} with ${failed.score}/10`;
      } else {
        // Find first sealed stage — that tells us where it died
        const firstSealed = result.scores.find(s => s.sealed);
        const sealedIdx = firstSealed ? result.scores.indexOf(firstSealed) : -1;
        if (sealedIdx > 0) {
          const prev = result.scores[sealedIdx - 1];
          result.reason = `Died at ${prev.name} (${prev.score}/10) — ${result.summary}`;
        } else {
          result.reason = result.summary;
        }
      }
    }

    log(`RESULT: ${result.passed ? '✓ PASSED' : '✗ DENIED — ' + result.reason}`);

    await page.screenshot({ path: `C:\\Users\\LegrandFlynn\\court-iter-v${proposal.version}.png`, fullPage: true });

  } catch (err) {
    log(`ERROR: ${err.message}`);
    result.reason = `Exception: ${err.message}`;
    await page.screenshot({ path: `C:\\Users\\LegrandFlynn\\court-iter-v${proposal.version}-error.png`, fullPage: true });
  }

  await browser.close();
  return result;
}

async function main() {
  fs.writeFileSync(LOG_FILE, `=== ITERATION LOG ${new Date().toISOString()} ===\n\n`);

  let attempt = 0;
  let lastResult = null;

  // We'll start with what we have and iterate based on results
  // Since we can only modify the prompt (not the JS), we need to get it right
  // Let me try the current proposal first
  for (let i = 0; i < PROPOSALS.length; i++) {
    attempt++;
    log(`\n=== ATTEMPT ${attempt}: v${PROPOSALS[i].version} ===`);
    lastResult = await runTest(PROPOSALS[i]);
    if (lastResult.passed) {
      log(`\n★★★★★ PASSED on attempt ${attempt} ★★★★★`);
      break;
    }
  }

  log(`\n=== FINAL RESULT: ${lastResult.passed ? 'PASSED' : 'FAILED after ' + attempt + ' attempts'} ===`);
  if (!lastResult.passed) {
    log(`Last failure: ${lastResult.reason}`);
    log(`Last scores: ${JSON.stringify(lastResult.scores)}`);
  }

  server.close();
  process.exit(lastResult.passed ? 0 : 1);
}

server.listen(PORT, main);
