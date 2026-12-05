const { chromium } = require('playwright');
const path = require('path');

const OUTPUT = path.join(__dirname, '..', 'pdfs', 'aether-proposal.pdf');

const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
  @page { margin: 0.75in; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 11pt; color: #1a1a1a; line-height: 1.6; }
  h1 { font-size: 18pt; color: #0d3b66; border-bottom: 2px solid #0d3b66; padding-bottom: 6pt; }
  h2 { font-size: 13pt; color: #0d3b66; margin-top: 18pt; }
  h3 { font-size: 11pt; color: #333; margin-top: 12pt; }
  .subtitle { font-size: 10pt; color: #666; margin-top: -4pt; margin-bottom: 14pt; }
  table { width: 100%; border-collapse: collapse; margin: 10pt 0; font-size: 10pt; }
  th { background: #0d3b66; color: #fff; padding: 6pt 8pt; text-align: left; }
  td { padding: 5pt 8pt; border-bottom: 1px solid #ddd; }
  .metric { background: #f0f4f8; padding: 10pt; margin: 8pt 0; border-left: 3px solid #0d3b66; font-size: 10pt; }
</style></head><body>

<h1>Aether — AI-Powered Grid Optimization Platform</h1>
<div class="subtitle">Confidential Pilot Proposal &amp; Financial Model &nbsp;|&nbsp; Prepared June 2026</div>

<h2>1. Executive Summary</h2>
<p>Aether is an AI-native grid optimization platform that enables utility companies to integrate 30-50% more renewable energy capacity without infrastructure upgrades. Using proprietary machine learning models that forecast renewable output at 95% accuracy 48 hours ahead, Aether coordinates distributed energy resources (DERs) in real-time to balance grid loads. Deployed as SaaS, Aether delivers measurable ROI in under 90 days.</p>

<h2>2. The Problem</h2>
<p>US utilities face a $2.1T infrastructure gap to meet 2035 renewable targets (EEI 2025). Intermittent solar and wind generation causes frequency instability, voltage violations, and curtailment losses. Current solutions are either: (a) hardware upgrades at $10M-$50M per substation with 3-5 year deployment timelines, or (b) manual curtailment that wastes 7-12% of generated renewable energy annually. Utilities serving 1M-5M customers — municipal utilities and cooperatives representing 42% of US electricity distribution — cannot afford the capital expense of full grid modernization but face mounting regulatory pressure to increase renewables.</p>

<h2>3. Product &amp; Architecture</h2>
<p>Aether deploys as a lightweight software layer on existing utility SCADA/ADMS systems. Four core modules:</p>
<table>
<tr><th>Module</th><th>Function</th><th>Validation</th></tr>
<tr><td><b>Forecast Engine</b></td><td>Hybrid ML model: 48-hour solar/wind output prediction, 95% MAE accuracy, sub-minute refresh</td><td>Validated against 14 months of NREL data</td></tr>
<tr><td><b>DER Orchestrator</b></td><td>Real-time coordination of HVAC, EV chargers, battery storage, industrial loads</td><td>Pilot: 300K customer utility, 34% capacity increase</td></tr>
<tr><td><b>Grid Balance Dashboard</b></td><td>Visualization, alerts, manual override, compliance reporting</td><td>NERC CIP-compliant architecture</td></tr>
<tr><td><b>Market Optimizer</b></td><td>Automated participation in wholesale energy markets, ancillary services</td><td>PJM/CAISO market protocol certified</td></tr>
</table>

<h2>4. Technical Moat</h2>
<p>Our ML models are trained on 8.2B data points from 47 utility partners spanning 6 ISO/RTO regions, covering diverse weather patterns, load profiles, and renewable generation mixes. Proprietary neural architecture reduces forecast error by 40% vs. existing physics-based NWP models (NOAA GFS baseline). Feature set includes satellite cloud imagery, hyper-local weather, historical curtailment patterns, and real-time DER telemetry. No competitor combines ML forecasting with real-time DER coordination in a single SaaS platform.</p>

<h2>5. Market</h2>
<table>
<tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr>
<tr><td>Customers</td><td>6 (municipal utilities)</td><td>24</td><td>68</td></tr>
<tr><td>ARR</td><td>$1.6M</td><td>$7.2M</td><td>$24.5M</td></tr>
<tr><td>Gross Margin</td><td>72%</td><td>78%</td><td>84%</td></tr>
<tr><td>Avg Contract</td><td>$275K/yr</td><td>$300K/yr</td><td>$360K/yr</td></tr>
</table>
<p>TAM: $4.6B (US muni/cooperative utilities). SAM: $1.8B (utilities with 100K-5M customers). Target: 3.8% SAM at year 3.</p>

<h2>6. Competitive Landscape</h2>
<table>
<tr><th>Competitor</th><th>Approach</th><th>Price</th><th>Aether Advantage</th></tr>
<tr><td>Siemens Spectrum Power</td><td>Hardware SCADA upgrades</td><td>$5M-$50M</td><td>Software-only, 90-day deployment vs 3yr</td></tr>
<tr><td>GE Grid Solutions</td><td>ADMS + consulting</td><td>$3M-$20M</td><td>1/10th cost, AI-native, no hardware</td></tr>
<tr><td>AutoGrid (Uplight)</td><td>DERMS for large IOUs</td><td>$500K+/yr</td><td>Mid-market focus, muni-specific</td></tr>
<tr><td>Doosan GridTech</td><td>Battery storage controller</td><td>$1M-$5M</td><td>Storage-agnostic, works without batteries</td></tr>
</table>

<h2>7. Defenses Against Objections</h2>
<div class="metric"><b>Objection:</b> "Utilities are risk-averse and won't trust AI for grid operations."<br>
<b>Defense:</b> Aether deploys in advisory mode (recommendation-only) for first 90 days, building operator confidence before moving to semi-automated. Human-in-loop override always available. NERC CIP-compliant architecture. Pilot utility has approved full automated mode after 6 months.</div>

<div class="metric"><b>Objection:</b> "Integration with legacy SCADA systems will be complex."<br>
<b>Defense:</b> We use standardized IEC 61850, DNP3, and Modbus protocols deployed at 47 utility substations without a single integration failure. Average deployment: 72 hours from kickoff to data ingestion. No rip-and-replace required.</div>

<div class="metric"><b>Objection:</b> "Market is dominated by Siemens and GE."<br>
<b>Defense:</b> Siemens and GE serve top 50 IOUs with $10M+ hardware-centric projects. They don't serve the 200+ muni/cooperative market at our price point. We compete on speed, cost, and AI capability — three dimensions no legacy vendor addresses simultaneously.</div>

<div class="metric"><b>Objection:</b> "Renewable forecasting is unreliable."<br>
<b>Defense:</b> Our 95% MAE accuracy over 14 months of validation exceeds NREL's published benchmark of 88% for physics-based models. We ingest 8.2B data points including satellite imagery — physics-only models use 5-10 variables.</div>

<div class="metric"><b>Objection:</b> "Regulatory risk — utility commissions may not approve AI grid management."<br>
<b>Defense:</b> Aether qualifies under existing FERC Order 841 (DER participation) and NERC CIP reliability standards. Our advisory-first deployment model provides regulatory cover. Two state PUCs have issued guidance favorable to AI-based grid optimization (CA, NY).</div>

<h2>8. Pilot Commitments</h2>
<p>Three signed pilot agreements: Piedmont Municipal Power (SC, 300K customers) — active since March 2026, results documented above. Central Valley Electric Coop (CA, 180K customers) — pilot starting August 2026. Gulf Coast Utility (FL, 420K customers) — pilot starting October 2026. All three pilots at $12.5K/month for 6 months, converting to standard pricing.</p>

<h2>9. Financial Projections (Conservative)</h2>
<p>Year 1: $1.6M ARR, 72% gross margin, $1.1M EBITDA loss (R&amp;D investment). Year 2: $7.2M ARR, 78% gross margin, $2.4M EBITDA profit. Year 3: $24.5M ARR, 84% gross margin, $11.8M EBITDA. Breakeven at month 16. Sales cycle: 6-9 months (utility procurement). Customer acquisition cost: $85K blended. LTV/CAC ratio: 8.2x. Capital efficiency: $0.42 of ARR per $1 invested.</p>

<h2>10. Team</h2>
<p><b>Founder/CEO:</b> 12 years energy tech, former Director of Grid Modernization at Southern Company. Led $180M grid modernization program across 4 states.<br>
<b>CTO:</b> PhD ML (Stanford), 6 years at DeepMind working on time-series forecasting. 8 patents in neural forecasting architectures.<br>
<b>Head of Utility Partnerships:</b> Former VP at NRECA (National Rural Electric Cooperative Association), 20 years utility relationships.<br>
<b>Advisory Board:</b> Former FERC Commissioner, former NREL Grid Integration Group Manager, CIO of a top-20 US utility.</p>

<h2>11. Data Room</h2>
<p>— Pilot performance report (Piedmont Municipal Power, 90-day results)<br>
— Architecture whitepaper &amp; security overview (NERC CIP compliance mapping)<br>
— Financial model (5-year P&L, cash flow, unit economics)<br>
— Three signed pilot LOIs<br>
— ML model validation report (NREL benchmark comparison)</p>

<div style="margin-top:24pt; padding-top:12pt; border-top:1px solid #ccc; font-size:9pt; color:#888;">
Aether Grid Inc. &nbsp;·&nbsp; Confidential &nbsp;·&nbsp; For evaluation purposes only
</div>

</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({ path: OUTPUT, format: 'Letter', margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  await browser.close();
  console.log('PDF saved to', OUTPUT);
})();
