const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = 'C:\\Users\\LegrandFlynn\\court-of-claude.html';
const PDF_PATH = 'C:\\Users\\LegrandFlynn\\pawsome-proposal.pdf';
const PORT = 8765;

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

const PROPOSAL = `Pawsome is an AI-powered dog-walking platform for urban professionals.

Problem: Dog owners in cities struggle to find reliable last-minute dog walkers. Apps like Rover charge 20-25% fees, take 4+ hours to book, and offer no real-time GPS tracking or photo updates during walks. Owners are left anxious and overpaying.

Solution: Pawsome uses AI to match owners with vetted, nearby walkers in under 60 seconds. Features include live GPS tracking, automated photo report cards at the end of each walk, and instant payment processing. Walkers are background-checked and rated after every walk.

Business Model: 15% commission per walk ($25 avg = $3.75 per walk). Premium subscription at $19/month for priority matching, discounted walks, and extended insurance coverage. Walkers pay $5/month listing fee to stay on the platform.

Target Market: Urban professionals aged 25-45 in dense metro areas (NYC, SF, Chicago) who own dogs and work 9-5+ hour days. 5 million potential users across the top 10 US metro areas.

Competitive Advantage: AI matching cuts booking time from ~4 hours to <60 seconds. Real-time GPS + photo report cards build owner trust. Fees are 40% lower than Rover (15% vs 25%). Walkers are pre-vetted with background checks and in-person interviews.

Why Now: Post-pandemic pet ownership surged 23% (2020-2024). Remote work is ending — 72% of companies now require at least partial in-office attendance. Millions of dogs are home alone and need midday walks. The market is desperate for a faster, cheaper, more transparent solution.

Revenue Projection: Pilot in NYC year 1 (2,500 active users, $500K ARR). Expand to 5 cities by year 2 (10K users, $2M ARR). Target 30 cities and $12M ARR by year 3. Unit economics: $6.50 average gross profit per walk, 68% gross margin.`;

const SUMMARY_PROPOSAL = PROPOSAL.split('\n\n').slice(0, 3).join('\n\n');

async function testMode(page, mode, label, opts = {}) {
  const { needsPdf = true, needsHonor = true } = opts;
  console.log(`\n──── ${label} ────`);

  if (mode === 'gauntlet') {
    await page.click('.mode-card:first-child');
  } else if (mode === 'fulltrial') {
    await page.click('.mode-card.accent-crimson');
  } else {
    await page.click('.mode-card.accent-teal');
  }
  console.log('  Clicked mode card');

  await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
  console.log('  Warden message loaded');

  const modeLabel = await page.textContent('#mode-label');
  console.log('  Mode label:', modeLabel.trim());

  if (needsPdf) {
    await page.setInputFiles('#file-input', PDF_PATH);
    await page.waitForSelector('#attach-label', { state: 'visible', timeout: 5000 });
    console.log('  PDF attached');
  }

  const text = needsHonor ? PROPOSAL + '\n\nYour honor.' : SUMMARY_PROPOSAL;
  await page.fill('#chat-input', text);
  console.log('  Proposal typed');

  await page.click('#send-btn');
  console.log('  Submitted - waiting for verdict...');

  try {
    await page.waitForFunction(() => {
      const v = document.getElementById('verdict');
      return v && v.style.opacity === '1';
    }, { timeout: 120000 });

    await new Promise(r => setTimeout(r, 2000));
    console.log('  Verdict loaded');

    const badge = await page.textContent('#verdict-badge');
    const byline = await page.textContent('#verdict-byline');
    const provider = await page.textContent('#provider-tag');
    const meta = await page.innerHTML('#report-meta');

    const badgeText = badge.trim();
    const bylineText = byline.trim().substring(0, 100);

    console.log(`  Badge: ${badgeText}`);
    console.log(`  Byline: ${bylineText}...`);
    console.log(`  Provider: ${provider.trim()}`);
    console.log(`  Meta: ${meta.trim().substring(0, 80)}...`);

    if (mode === 'summary') {
      const works = await page.$$eval('.trail-step', els => els.map(e => e.textContent));
      console.log(`  Summary items: ${works.length}`);
    } else {
      const stages = await page.$$eval('.stage-card', cards => cards.map(c => {
        const name = c.querySelector('.stage-card-name')?.textContent;
        const score = c.querySelector('.stage-score')?.textContent;
        const pill = c.querySelector('.stage-verdict-pill')?.textContent;
        return { name, score, pill };
      }));
      console.log(`  Stages resolved: ${stages.length}`);
      stages.forEach((s, i) => console.log(`    ${i+1}. ${s.name || 'N/A'} | ${s.score || 'N/A'} | ${s.pill || 'N/A'}`));
    }

    const fv = await page.textContent('#fv-value').catch(() => null);
    if (fv) console.log(`  Final Verdict: ${fv.trim()}`);

    console.log(`  ✓ ${label} PASSED`);
    return true;
  } catch (err) {
    console.log(`  ✗ ${label} FAILED: ${err.message}`);
    await page.screenshot({ path: `C:\\Users\\LegrandFlynn\\court-debug-${mode}.png`, fullPage: true });
    return false;
  }
}

server.listen(PORT, async () => {
  console.log('Server on http://localhost:' + PORT);

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on('console', msg => {
    if (msg.type() === 'error') console.log('  CONSOLE ERROR:', msg.text());
  });
  page.on('pageerror', err => console.log('  PAGE ERROR:', err.message));

  await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
  console.log('Page loaded');

  // Check provider pills on welcome screen
  const pills = await page.$$eval('.provider-pill', els => els.map(e => e.textContent));
  console.log('Provider pills:', pills);

  const results = [];

  // Test 1: THE GAUNTLET
  results.push(await testMode(page, 'gauntlet', 'THE GAUNTLET', { needsPdf: true, needsHonor: true }));

  // Back to welcome
  await page.click('.new-session-btn');
  await new Promise(r => setTimeout(r, 800));
  console.log('\n  Back to welcome screen\n');

  // Test 2: THE FULL TRIAL
  results.push(await testMode(page, 'fulltrial', 'THE FULL TRIAL', { needsPdf: true, needsHonor: true }));

  // Back to welcome
  await page.click('.new-session-btn');
  await new Promise(r => setTimeout(r, 800));
  console.log('\n  Back to welcome screen\n');

  // Test 3: SUMMARY HEARING
  results.push(await testMode(page, 'summary', 'SUMMARY HEARING', { needsPdf: false, needsHonor: false }));

  console.log('\n══════════════════════════════════');
  console.log('  ALL MODE TESTS COMPLETE');
  console.log(`  Gauntlet:      ${results[0] ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`  Full Trial:    ${results[1] ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`  Summary:       ${results[2] ? '✓ PASS' : '✗ FAIL'}`);
  console.log('══════════════════════════════════\n');

  await page.screenshot({ path: 'C:\\Users\\LegrandFlynn\\court-verdict-final.png', fullPage: true });
  console.log('Final screenshot saved');

  await browser.close();
  server.close();
  process.exit(results.every(r => r) ? 0 : 1);
});
