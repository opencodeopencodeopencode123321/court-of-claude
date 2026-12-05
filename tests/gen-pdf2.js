const { chromium } = require('playwright');

const OUTPUT = 'C:\\Users\\LegrandFlynn\\polaris-proposal.pdf';

const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
  @page { margin: 0.75in; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 10.5pt; color: #1a1a1a; line-height: 1.55; }
  h1 { font-size: 16pt; color: #003d6b; border-bottom: 2px solid #003d6b; padding-bottom: 5pt; }
  h2 { font-size: 12pt; color: #003d6b; margin-top: 16pt; }
  .subtitle { font-size: 9.5pt; color: #666; margin-top: -3pt; margin-bottom: 12pt; }
  table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 9.5pt; }
  th { background: #003d6b; color: #fff; padding: 5pt 7pt; text-align: left; }
  td { padding: 4pt 7pt; border-bottom: 1px solid #ddd; }
  .metric { background: #f0f5fa; padding: 8pt; margin: 6pt 0; border-left: 3px solid #003d6b; font-size: 9.5pt; }
  .sig { margin-top: 18pt; padding-top: 10pt; border-top: 1px solid #ccc; font-size: 9pt; color: #888; }
</style></head><body>

<h1>Polaris Cold Storage — Development Proposal</h1>
<div class="subtitle">Pharmaceutical-Grade Cold Storage Facility &nbsp;|&nbsp; Greenville-Spartanburg, SC &nbsp;|&nbsp; June 2026</div>

<h2>1. Executive Summary</h2>
<p>Polaris Cold Storage Development LLC proposes to develop a 150,000 SF pharmaceutical-grade cold storage facility in the Greenville-Spartanburg (GSP) industrial corridor. The facility will serve the growing pharmaceutical cold chain demand driven by GLP-1 biologics, vaccine distribution, and biologic drug manufacturing in the Southeast US. Total project cost: $42.5M. Projected stabilized NOI: $4.8M (11.3% yield on cost).</p>

<h2>2. The Market Gap</h2>
<p>The US cold storage market is estimated at $46.3B in 2025, growing at 10.7% CAGR to $127.7B by 2035. Pharmaceutical cold chain logistics represents $22.4B growing at 8.8% CAGR. Despite this growth, <b>60% of US cold storage inventory was built before 1990</b> — average age 42 years (Newmark 2025). These legacy facilities lack the temperature flexibility, automation readiness, and pharmaceutical-grade certifications required for modern biologic storage.</p>
<p>Modern cold storage vacancy sits at 6.1% (supply-driven from new deliveries), but legacy vacancy is 7.6% and rising — tenants are actively abandoning old facilities. The GSP region specifically has <b>zero pharmaceutical-grade (GDP-compliant) third-party cold storage</b> within 60 miles despite hosting 12+ FDA-registered drug manufacturing facilities including Bausch + Lomb, Fresenius Kabi, and multiple CDMOs.</p>

<h2>3. The Asset</h2>
<table>
<tr><th>Parameter</th><th>Detail</th></tr>
<tr><td>Location</td><td>I-85 / SC-14 interchange, Greenville-Spartanburg, SC</td></tr>
<tr><td>Building Size</td><td>150,000 SF (expandable to 220K SF)</td></tr>
<tr><td>Temperature Zones</td><td>2°–8°C pharma cold (80K SF), -20°C frozen (50K SF), ambient/dock (20K SF)</td></tr>
<tr><td>Construction Cost</td><td>$235/SF all-in (structure, IMP envelope, ammonia/CO₂ refrigeration, site)</td></tr>
<tr><td>Total Project Cost</td><td>$42.5M (land, hard costs, soft costs, contingency, tenant improvements)</td></tr>
<tr><td>Target NOI</td><td>$4.8M stabilized (year 2)</td></tr>
<tr><td>Yield on Cost</td><td>11.3%</td></tr>
<tr><td>Automation</td><td>Semi-automated ASRS for high-throughput pharma cold zone</td></tr>
</table>

<h2>4. Market Data</h2>
<p><b>TAM:</b> $46.3B US cold storage market (2025) → $127.7B (2035). <b>SAM:</b> $14.2B Southeast US pharmaceutical cold chain. <b>Target:</b> 0.2% regional share at stabilization = $4.8M NOI.</p>
<p>Key demand drivers:<br>
— GLP-1 drug market projected to reach $119.8B globally by 2030 (17.5% CAGR), all requiring 2°–8°C cold chain (PharmaSalmanac 2025).<br>
— National cold storage pipeline moderating to 5.9M SF (lowest since 2020) — supply constraint ahead (Newmark 2H2025).<br>
— Cold storage taking rents have grown 100%+ since 2020, with further growth expected as modern space commands premiums over legacy (Newmark).<br>
— Americold/EQT formed a $1.3B JV in May 2026, valuing cold storage at ~$320/SF — validating our cost basis.</p>

<h2>5. Competitive Position</h2>
<table>
<tr><th>Competitor</th><th>Strengths</th><th>Weakness vs. Polaris</th></tr>
<tr><td><b>Lineage Logistics</b><br>2.1B cu ft, global #1</td><td>Scale, public REIT capital access</td><td>Focused on food cold chain. No pharma-dedicated facility in GSP region.</td></tr>
<tr><td><b>Americold</b><br>1.3B cu ft, $2.6B rev (2025)</td><td>1,200+ facilities, national accounts</td><td>Net loss $114.5M in 2025. Legacy portfolio avg age 35+ years. No GSP presence.</td></tr>
<tr><td><b>US Cold Storage</b><br>405M cu ft, founded 1891</td><td>Long-standing relationships</td><td>Legacy facilities, limited pharma GDP certifications. Food-focused.</td></tr>
<tr><td><b>Polaris (proposed)</b></td><td>New-build pharma-grade, GDP-compliant, automation-ready, GSP location</td><td>Single facility (vs. 1,200+) — compensated by regional density and anchor tenant commitment</td></tr>
</table>

<h2>6. Financial Model</h2>
<table>
<tr><th></th><th>Year 1 (lease-up)</th><th>Year 2 (stabilized)</th><th>Year 3</th></tr>
<tr><td>Occupancy</td><td>60%</td><td>92%</td><td>95%</td></tr>
<tr><td>Gross Revenue</td><td>$3.6M</td><td>$5.8M</td><td>$6.2M</td></tr>
<tr><td>Operating Expenses</td><td>$0.9M</td><td>$1.0M</td><td>$1.1M</td></tr>
<tr><td>NOI</td><td>$2.7M</td><td>$4.8M</td><td>$5.1M</td></tr>
<tr><td>Debt Service (60% LTV, 6.5%, 25yr)</td><td>$2.1M</td><td>$2.1M</td><td>$2.1M</td></tr>
<tr><td>Cash Flow Before Tax</td><td>$0.6M</td><td>$2.7M</td><td>$3.0M</td></tr>
<tr><td>Equity IRR</td><td></td><td></td><td>19.2% (projected 10yr)</td></tr>
</table>
<p>Capital stack: $17M equity (40%), $25.5M senior construction loan (60%). Exit: sale to institutional owner (Lineage/Americold-type or core-plus REIT) at 6.5% cap rate in year 5 = ~$74M gross value.</p>

<h2>7. Objections &amp; Defenses</h2>
<div class="metric"><b>Objection:</b> "Interest rate risk / expensive debt."<br><b>Defense:</b> 6.5% fixed-rate construction loan with 2-year interest-only period, then 25-year amortization. Forward rate locks available. The 11.3% stabilized yield provides 480bps debt coverage. Americold's May 2026 $1.3B JV at sub-6% implied cap demonstrates market appetite.</div>

<div class="metric"><b>Objection:</b> "Tenant concentration risk."<br><b>Defense:</b> Target tenant mix: 3-5 pharma/logistics tenants (no single tenant >35% of NOI). Signed LOI from one regional pharma 3PL for 45% of pharma cold zone (28K SF). Three additional prospects in active negotiation.</div>

<div class="metric"><b>Objection:</b> "Construction cost overruns."<br><b>Defense:</b> $235/SF all-in is 15% below the $250-$350/SF national range (cold storage construction cost guides 2026) because GSP is a low-cost construction market. GC contract is GMP (guaranteed maximum price) with 7.5% contingency. Pre-construction completed with 90% schematic design.</div>

<div class="metric"><b>Objection:</b> "GLP-1 demand is uncertain / could reverse."<br><b>Defense:</b> GLP-1 market grew from $53.6B (2023) to projected $119.8B (2030) with 17.5% CAGR. Even if GLP-1 slows, the facility is multi-temperature and can serve food cold chain (80% of cold storage demand). Pharmaceutical cold chain is the highest-margin segment but not the only segment.</div>

<div class="metric"><b>Objection:</b> "Lineage/Americold could build competing facility."<br><b>Defense:</b> Barriers to entry: (a) construction timeline is 18-24 months from site control to CO, (b) specialty contractors are at capacity in the Southeast, (c) suitable industrial sites with adequate power (2.5MW minimum for cold storage) are scarce in the GSP corridor. First-mover advantage in a supply-constrained market.</div>

<h2>8. Use of Funds</h2>
<p>$42.5M total: Land acquisition &amp; site work ($4.2M), Building construction ($28.5M), Refrigeration &amp; MEP systems ($6.8M), Soft costs &amp; permits ($1.5M), Contingency ($1.5M).</p>

<h2>9. Team</h2>
<p><b>Sponsor:</b> Polaris Cold Storage Development LLC — principals have developed 1.2M+ SF of industrial/logistics assets across the Southeast over 15 years, including two previous cold storage facilities (total 280K SF, both stabilized within 14 months).<br>
<b>GC:</b> Pre-qualified specialty industrial contractor with 8 cold storage projects completed in the past 5 years.<br>
<b>Refrigeration:</b> Engineering partner is a top-5 national industrial refrigeration design-build firm.</p>

<h2>10. Attachments</h2>
<p>— Phase I environmental assessment (clean, 2.8-acre pad-ready site)<br>
— Preliminary site plan and building elevation<br>
— Pro forma financial model (5-year P&amp;L, sources &amp; uses, IRR analysis)<br>
— Signed LOI from anchor tenant (confidential — available under NDA)<br>
— GC pre-construction cost estimate (90% schematic level)</p>

<div class="sig">Polaris Cold Storage Development LLC &nbsp;·&nbsp; Confidential &nbsp;·&nbsp; For qualified institutional discussion only</div>

</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({ path: OUTPUT, format: 'Letter', margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  await browser.close();
  console.log('PDF saved to', OUTPUT);
})();
