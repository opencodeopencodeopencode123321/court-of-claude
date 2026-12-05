const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const HTML_PATH = path.join(__dirname, '..', 'app', 'court-of-claude.html');
const PORT = 8766;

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

const PROPOSAL = `I'm working on something called Aether. It's an AI-powered grid optimization platform for utility companies that helps them integrate intermittent renewable energy sources (solar, wind) into existing power grids without requiring expensive infrastructure upgrades.

The problem is that utilities are struggling with renewable integration. When solar farms and wind turbines feed into the grid, the fluctuations cause instability. Currently, utilities either limit renewable input (wasting clean energy) or spend billions on battery storage and grid upgrades.

Aether uses machine learning to predict renewable output 48 hours in advance at 95% accuracy, then automatically balances grid loads by coordinating distributed energy resources (like commercial building HVAC systems, EV charging stations, and industrial battery storage) in real-time. Think of it as a smart traffic controller for electricity.

We already have a pilot with a mid-sized utility covering 300K customers. In the pilot, we increased their renewable hosting capacity by 34% without any infrastructure spending. That saved them roughly $47M in avoided upgrade costs.

The business model is SaaS: $15K/month per 100K customers served. Target market is the 200+ US municipal utilities and cooperatives that serve 1M-5M customers each. TAM is roughly $1.8B in the US alone.

Competition is mostly hardware-based (Siemens, GE) selling $10M+ SCADA upgrades, or consulting firms doing manual studies. Nobody is doing AI-native, real-time grid balancing at this price point.

What do you think?`;

async function main() {
  server.listen(PORT, async () => {
    console.log('Server on http://localhost:' + PORT);

    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

    page.on('console', msg => {
      if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
    });
    page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

    await page.goto('http://localhost:' + PORT, { waitUntil: 'networkidle0' });
    console.log('Page loaded');

    // Click Summary Hearing mode (the green/teal card)
    await page.click('.mode-card.accent-teal');
    await page.waitForSelector('.msg.warden', { state: 'visible', timeout: 10000 });
    console.log('Summary mode selected');

    // Wait for warden message
    await new Promise(r => setTimeout(r, 1000));

    // Type proposal
    await page.fill('#chat-input', PROPOSAL);
    console.log('Proposal typed (' + PROPOSAL.length + ' chars)');

    // Submit
    await page.click('#send-btn');
    console.log('Submitted - waiting for verdict...');

    try {
      await page.waitForFunction(() => {
        const v = document.getElementById('verdict');
        return v && v.style.opacity === '1';
      }, { timeout: 60000 });

      await new Promise(r => setTimeout(r, 2000));
      console.log('Verdict loaded');

      const badge = await page.textContent('#verdict-badge');
      const opinion = (await page.textContent('#verdict-byline')).trim();
      const provider = (await page.textContent('#provider-tag')).trim();

      // Get summary content
      const works = await page.$$eval('.trail-step', els => els.map(e => e.textContent));
      const verdictOverall = await page.textContent('.fv-value').catch(() => 'N/A');

      console.log('\n══════════════════════════════');
      console.log('Badge: ' + badge.trim());
      console.log('Provider: ' + provider);
      console.log('Verdict: ' + verdictOverall.trim());
      console.log('Opinion: ' + opinion.substring(0, 150) + '...');
      console.log('Summary items (' + works.length + '):');
      works.forEach(w => console.log('  ' + w));
      console.log('══════════════════════════════\n');

      await page.screenshot({ path: path.join(__dirname, '..', 'results', 'summary-result.png'), fullPage: true });

      const passed = verdictOverall.trim().toLowerCase() === 'promising';
      console.log('SUMMARY MODE: ' + (passed ? '✓ PASSED (promising)' : '✗ Got: ' + verdictOverall.trim()));

      await browser.close();
      server.close();
      process.exit(passed ? 0 : 1);
    } catch (err) {
      console.log('ERROR: ' + err.message);
      await page.screenshot({ path: path.join(__dirname, '..', 'results', 'summary-error.png'), fullPage: true });
      await browser.close();
      server.close();
      process.exit(1);
    }
  });
}

main();
