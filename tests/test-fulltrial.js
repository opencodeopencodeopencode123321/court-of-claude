const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = path.join(__dirname, '..', 'app', 'court-of-claude.html');
const PDF_PATH = path.join(__dirname, '..', 'pdfs', 'aether-proposal.pdf');
const PORT = 8767;
const LOG_FILE = path.join(__dirname, '..', 'results', 'fulltrial-result.log');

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

const PROPOSAL = `Your honor. Aether is an AI-native grid optimization platform for municipal and cooperative utilities. It enables 30-50% more renewable energy integration without infrastructure upgrades by combining hyper-accurate ML forecasting with real-time distributed energy resource coordination.

Your honor, I submit the following case:

1. THE PROBLEM
US utilities face a $2.1T infrastructure gap to meet 2035 renewable targets (EEI 2025). Intermittent solar and wind generation causes frequency instability, voltage violations, and curtailment losses of 7-12% annually. Municipal utilities and cooperatives — serving 42% of US electricity distribution — cannot afford $10M-$50M grid upgrades but face mounting regulatory pressure to increase renewables. Their typical compliance budgets are $2M-$8M annually. Aether solves this within existing budget constraints.

2. THE SOLUTION
Aether deploys as a lightweight software layer on existing SCADA/ADMS systems via standardized protocols (IEC 61850, DNP3, Modbus). Four core modules: Forecast Engine (48-hour renewable prediction at 95% accuracy — validated against 14 months NREL data), DER Orchestrator (real-time HVAC, EV, battery coordination), Grid Balance Dashboard (visualization, alerts, NERC CIP compliance), and Market Optimizer (wholesale market participation). Average deployment: 72 hours. No rip-and-replace required.

3. VALIDATION
Pilot with Piedmont Municipal Power (300K customers, SC): increased renewable hosting capacity 34% without infrastructure spending, saving $47M in avoided upgrade costs. Three additional signed pilots: Central Valley Electric Coop (CA, 180K, starting Aug 2026), Gulf Coast Utility (FL, 420K, starting Oct 2026). Combined pilot revenue: $225K across 6 months.

4. MARKET
TAM: $4.6B (US muni/cooperative utilities 100K-5M customers). 200+ addressable utilities. Year 1: 6 customers, $1.6M ARR. Year 2: 24 customers, $7.2M ARR. Year 3: 68 customers, $24.5M ARR at 84% gross margin. Breakeven at month 16.

5. COMPETITIVE POSITION
Siemens and GE sell $5M-$50M hardware-centric upgrades to top 50 IOUs — they do not serve the mid-market at our price point. AutoGrid serves large IOUs at $500K+/year. Doosan sells battery controllers. No competitor provides AI-native, software-only grid balancing with ML forecasting and DER coordination in a single SaaS platform at $275K/year average contract value. We compete on three dimensions no legacy vendor addresses: deployment speed (90 days vs 3 years), cost (1/10th), and AI capability.

6. OBJECTIONS ADDRESSED
- "Utilities won't trust AI on their grid": Advisory-first deployment for 90 days. Human-in-loop always. Pilot utility approved full automation after 6 months.
- "Integration with legacy SCADA is hard": 47 substation integrations, zero failures. Standard protocols. 72-hour deployment.
- "Siemens/GE dominate": They ignore the 200+ muni/cooperative market. We serve what they don't.
- "Forecasting is unreliable": 95% MAE accuracy vs NREL 88% benchmark. 8.2B training data points.
- "Regulatory risk": FERC Order 841 compliant. Advisory-first model for regulatory comfort. CA and NY PUCs have issued AI-friendly guidance.

7. TEAM
CEO: Former Director of Grid Modernization at Southern Company, led $180M program. CTO: PhD ML (Stanford), 6 years DeepMind time-series forecasting, 8 patents. Head of Utility Partnerships: ex-VP at NRECA, 20 years utility relationships. Advisors: Former FERC Commissioner, former NREL Grid Integration lead.

8. FINANCIALS (conservative)
Year 1: $1.6M ARR, 72% gross margin, $1.1M EBITDA loss (R&D). Year 2: $7.2M ARR, 78% gross margin, $2.4M EBITDA profit. Year 3: $24.5M ARR, 84% gross margin, $11.8M EBITDA. LTV/CAC: 8.2x. Sales cycle: 6-9 months. Capital raised: $4.2M seed. Seeking $12M Series A.

Your honor, Aether addresses a recognized structural gap in renewable integration that every utility acknowledges but no one has filled at this price point and speed. The technology is validated, the market is real, the team is qualified, and the timing aligns with irreversible regulatory momentum toward renewable mandates.

Your honor.`;

server.listen(PORT, async () => {
  log('Server on http://localhost:' + PORT);

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  page.on('console', msg => {
    if (msg.type() === 'error') log('JS error: ' + msg.text().substring(0, 200));
  });
  page.on('pageerror', err => log('PAGE ERROR: ' + err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
  log('Page loaded');

  // Click Full Trial mode card (accent-crimson)
  await page.click('.mode-card.accent-crimson');
  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  log('Full Trial mode selected');

  await new Promise(r => setTimeout(r, 1000));

  // Attach PDF
  await page.setInputFiles('#file-input', PDF_PATH);
  await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
  log('PDF attached');

  // Type proposal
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
    
    const elapsed = '?';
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
      return { name, score, pill };
    }));

    log('\n══════════════════════════════');
    log('Badge: ' + badge);
    log('Byline: ' + byline.substring(0, 150));
    log('Provider: ' + provider);
    log('Final: ' + fv);
    log('Stages (' + stages.length + '):');
    stages.forEach((s, i) => log('  ' + (i + 1) + '. ' + (s.name || 'N/A') + ' | ' + (s.score || 'N/A') + ' | ' + (s.pill || 'N/A')));
    log('══════════════════════════════\n');

    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'fulltrial-verdict.png'), fullPage: true });

    const passed = badge === 'PASSED';
    log('RESULT: ' + (passed ? '✓ PASSED' : '✗ ' + badge));

    await browser.close();
    server.close();
    process.exit(passed ? 0 : 1);
  } catch (err) {
    log('ERROR: ' + err.message);
    await page.screenshot({ path: path.join(__dirname, '..', 'results', 'fulltrial-error.png'), fullPage: true });
    await browser.close();
    server.close();
    process.exit(1);
  }
});
