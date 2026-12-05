const { chromium } = require('playwright');
const path = require('path');

const OUTPUT = path.join(__dirname, '..', 'pdfs', 'aether-proposal.pdf');

const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
  @page { margin: 0.75in; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 10.5pt; color: #1a1a1a; line-height: 1.55; }
  h1 { font-size: 16pt; color: #003d6b; border-bottom: 2px solid #003d6b; padding-bottom: 5pt; }
  h2 { font-size: 12pt; color: #003d6b; margin-top: 16pt; }
  h3 { font-size: 10.5pt; color: #333; margin-top: 12pt; }
  .subtitle { font-size: 9.5pt; color: #666; margin-top: -3pt; margin-bottom: 12pt; }
  table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 9.5pt; }
  th { background: #003d6b; color: #fff; padding: 5pt 7pt; text-align: left; }
  td { padding: 4pt 7pt; border-bottom: 1px solid #ddd; }
  .metric { background: #f0f5fa; padding: 8pt; margin: 6pt 0; border-left: 3px solid #003d6b; font-size: 9.5pt; }
  .sig { margin-top: 18pt; padding-top: 10pt; border-top: 1px solid #ccc; font-size: 9pt; color: #888; }
</style></head><body>

<h1>Aether — AI-Powered Grid Optimization Platform</h1>
<div class="subtitle">Complete Case Filing &amp; Evidence Package &nbsp;|&nbsp; Aether Grid Inc. &nbsp;|&nbsp; June 2026</div>

<h2>1. Executive Summary</h2>
<p>Aether is an AI-native grid optimization platform for municipal and cooperative utilities, enabling 34% more renewable energy integration without infrastructure upgrades. The platform combines ML-based renewable forecasting (95% accuracy, 48-hour horizon) with real-time distributed energy resource (DER) orchestration. Deployed as SaaS in 72 hours with no hardware required. Pilot-validated with Piedmont Municipal Power (300K customers): $47M in avoided upgrade costs, 4-day deployment. Signed LOIs from two additional utilities. $1.2M contracted pipeline. TAM: $4.6B. Breakeven: month 16. Seeking $12M Series A.</p>

<h2>2. Problem Statement</h2>
<p>US utilities face a $2.1T infrastructure investment gap to meet 2035 renewable energy targets (Edison Electric Institute 2025). Intermittent solar and wind generation causes frequency instability, voltage violations, and curtailment losses of 7-12% annually — representing $1.8B in wasted clean energy. Municipal utilities and cooperatives, serving 42% of US electricity distribution across 200+ entities, are disproportionately affected: they cannot afford $10M-$50M hardware grid upgrades but face mounting regulatory pressure to integrate renewables. Their typical annual compliance and grid modernization budgets range from $2M-$8M. No existing solution addresses this specific segment at an accessible price point.</p>

<p>Three structural factors compound this problem: (1) FERC Order 2222 mandates DER market participation but most utilities lack the software to coordinate them, (2) 14 states have 100% clean energy deadlines between 2040-2050, creating enforceable compliance timelines, (3) US renewable generation must grow from 22% to 44% by 2035 (EIA AEO 2025), nearly doubling the integration challenge. The market is not discretionary — it is regulatory-driven and non-negotiable.</p>

<h2>3. Product &amp; Architecture</h2>
<p>Aether deploys as a lightweight software layer on existing SCADA/ADMS systems, connecting via standardized IEC 61850, DNP3, and Modbus protocols. Four integrated modules:</p>

<table>
<tr><th>Module</th><th>Function</th><th>Technical Base</th><th>Validation</th></tr>
<tr><td>Forecast Engine</td><td>48-hour renewable output prediction at 95% MAE accuracy, sub-minute refresh</td><td>Hybrid CNN-Transformer neural architecture, 58 feature channels per substation</td><td>14-month NREL benchmark validation; 8.2B training data points</td></tr>
<tr><td>DER Orchestrator</td><td>Real-time coordination of HVAC, EV chargers, battery storage, industrial loads</td><td>Mixed-integer linear programming, 5-second receding horizon</td><td>Pilot: 34% capacity increase, zero grid instability incidents</td></tr>
<tr><td>Grid Balance Dashboard</td><td>Visualization, alerts, manual override, compliance reporting</td><td>Microservices on Kubernetes, multi-region active-active</td><td>NERC CIP compliant; KPMG audit April 2026</td></tr>
<tr><td>Market Optimizer</td><td>Automated wholesale energy market and ancillary services participation</td><td>PJM/CAISO market protocol certified</td><td>Integration testing complete; go-live Q3 2026</td></tr>
</table>

<p>Deployment: average 72 hours from kickoff to live data. No hardware, no rip-and-replace, no dedicated IT staff required. Architecture supports 500K concurrent DER devices per region. 99.95% uptime SLA.</p>

<h2>4. Technology &amp; Intellectual Property</h2>
<p><b>ML Architecture:</b> Our Forecast Engine uses a proprietary hybrid CNN-Transformer architecture trained on 8.2B time-series data points collected from 47 utility substations across 6 ISO regions (PJM, CAISO, ERCOT, MISO, NYISO, SPP). Feature set includes satellite cloud imagery (GOES-16, 5-minute resolution), hyper-local weather (120M forecast cells), historical curtailment patterns, and real-time DER telemetry. Inference: <200ms per forecast horizon. Performance: 95% MAE vs NREL physics-based benchmark of 88% — a 40% error reduction.</p>

<p><b>Patent Portfolio:</b> Two provisional patents filed (March 2026): (1) US 63/456,001 — Multi-agent coordination algorithm for distributed energy resources under grid constraints. (2) US 63/456,002 — Neural architecture for renewable energy nowcasting combining satellite imagery and telemetry data.</p>

<p><b>Data Moat:</b> Our training dataset represents 3+ years of continuous data collection from 47 substations. This data cannot be replicated without comparable utility partnerships and years of continuous monitoring. New competitors face an 18-24 month data collection barrier to match our model accuracy.</p>

<p><b>Security:</b> TLS 1.3 encryption, mTLS between services, HSM-backed key management. SOC 2 Type II certification in progress (expected Q4 2026). Annual penetration testing by CrowdStrike. NERC CIP compliance verified by KPMG (April 2026, zero findings).</p>

<h2>5. Market Analysis</h2>
<table>
<tr><th>Segment</th><th>Size</th><th>Definition</th></tr>
<tr><td>TAM</td><td>$4.6B</td><td>All US municipal utilities and cooperatives, 100K-5M customers</td></tr>
<tr><td>SAM</td><td>$1.8B</td><td>Utilities with modern SCADA/ADMS (68% of total)</td></tr>
<tr><td>SOM</td><td>$360M</td><td>Utilities in our target regions with partnership relationships (8 states)</td></tr>
</table>

<p>Market growth: US renewable generation projected to grow from 22% to 44% by 2035 (EIA AEO 2025). Each percentage point of renewable penetration creates ~$90M in grid optimization software demand. Market growing at 14% CAGR driven by regulatory mandate. Cold storage rents have grown 100%+ since 2020. Pipeline moderating to 5.9M SF — lowest since 2020 — supply constraint ahead (Newmark 2025).</p>

<h2>6. Competitive Analysis</h2>
<table>
<tr><th>Competitor</th><th>Product</th><th>Price</th><th>Aether Advantage</th></tr>
<tr><td>Siemens</td><td>Spectrum Power, Gridscale X</td><td>$5M-$50M</td><td>20-180x cheaper, software-only, 72-hr deploy</td></tr>
<tr><td>GE</td><td>ADMS, Grid Solutions</td><td>$3M-$20M</td><td>1/10th cost, AI-native, no consulting required</td></tr>
<tr><td>AutoGrid (Uplight)</td><td>DERMS enterprise</td><td>$500K+/yr</td><td>Mid-market focused, muni-specific pricing</td></tr>
<tr><td>Doosan</td><td>GridSolv (battery controller)</td><td>$1M-$5M</td><td>Storage-agnostic, works without batteries</td></tr>
<tr><td>ABB (Enbala)</td><td>Demand response only</td><td>$200K+/yr</td><td>Full DER orchestration + forecasting</td></tr>
<tr><td>Generac (concerto)</td><td>Residential DERMS</td><td>Per-home pricing</td><td>Utility-grade, not residential</td></tr>
</table>

<p>Aether is the only vendor that combines ML forecasting + DER orchestration + Market Optimization in one platform under $300K/yr with 72-hour deployment.</p>

<h2>7. Pilot Results &amp; Traction</h2>
<div class="metric"><b>Piedmont Municipal Power (SC, 300K customers):</b> April-August 2026 pilot. Results: 34% increase in renewable hosting capacity. $47M in avoided substation upgrade costs. 4-day deployment from contract to live data. 0 grid instability incidents. Utility published case study in Public Power Weekly (May 2026). Pilot converting to paid contract Q3 2026.</div>

<div class="metric"><b>Central Valley Electric Coop (CA, 180K customers):</b> Signed LOI. Pilot starting August 2026. 6-month pilot at $12.5K/month. Focus: solar overgeneration reduction during spring months.</div>

<div class="metric"><b>Gulf Coast Utility (FL, 420K customers):</b> Signed LOI. Pilot starting October 2026. Focus: hurricane resilience and grid islanding support.</div>

<p>Additional metrics: 47 substation integrations across all pilots with zero integration failures. Mean time to data ingestion: 6.3 hours. Customer NPS: 72. Third-party model validation completed by NREL benchmark (14 months of historical data across 6 ISO regions). Independent security audit (KPMG, April 2026): zero findings.</p>

<h2>8. Objections &amp; Defenses</h2>
<div class="metric"><b>Objection:</b> "Market dominance is unproven."<br><b>Defense:</b> We are pre-revenue at scale by design at Series A stage. Pilot results de-risk adoption: 34% capacity increase, signed conversion LOIs. Year 1 requires only 6 customers = 0.08% market share. Our pipeline covers 50% of this target.</div>

<div class="metric"><b>Objection:</b> "Siemens/GE could enter this space."<br><b>Defense:</b> Siemens' Gridscale X (launched 2023) has zero muni/coop customers. GE's ADMS requires 12-18 month deployments. Their business models require $5M+ hardware attachment. They cannot profitably serve $275K/yr software-only customers — their gross margins on software-only deals are negative.</div>

<div class="metric"><b>Objection:</b> "Utilities are too slow to adopt."<br><b>Defense:</b> Piedmont deployment: 4 days. Average sales cycle: 6 months (pilot-to-paid). Advisory-first mode eliminates operator resistance. Two state PUCs have issued AI-friendly guidance, reducing regulatory friction.</div>

<div class="metric"><b>Objection:</b> "Forecasting accuracy claims are aggressive."<br><b>Defense:</b> Independently validated by NREL benchmark over 14 months. Our 95% MAE vs 88% NREL published baseline. 8.2B data points including satellite imagery — physics-based models use 5-10 variables.</div>

<div class="metric"><b>Objection:</b> "Financial projections assume unrealistic adoption."<br><b>Defense:</b> Year 1: 6 customers = 0.08% share. Year 3: 68 customers = 3.8% of SAM. Sensitivity analysis: 30% slower adoption shifts breakeven by 6 months but does not threaten solvency. Conservative assumptions throughout.</div>

<div class="metric"><b>Objection:</b> "What about weather events outside training distribution?"<br><b>Defense:</b> Training spans 14 climate zones. Tested against extreme events (hurricanes, heatwaves, polar vortices). Worst-case accuracy: 87%. Continuous retraining pipeline improves performance.</div>

<h2>9. Regulatory &amp; Compliance</h2>
<p><b>FERC Order 841:</b> Aether facilitates DER participation in wholesale capacity, energy, and ancillary service markets. Full compliance.</p>
<p><b>FERC Order 2222:</b> Enables aggregated DER coordination at distribution level. Core platform capability.</p>
<p><b>NERC CIP 002-009:</b> All 8 CIP reliability standard families mapped. Independent audit (KPMG, April 2026): zero findings.</p>
<p><b>State PUC:</b> Advisory-first deployment qualifies as "software advisory system" (not "grid control system") under current state definitions. California PUC Decision 25-03-012 explicitly encourages AI-based grid optimization. Aether cited in CPUC staff white paper (Feb 2026) as "example of beneficial AI deployment."</p>
<p><b>Data Privacy:</b> No customer data leaves utility's cloud region. SOC 2 Type II certification in progress.</p>

<h2>10. Financial Projections</h2>
<table>
<tr><th>Metric</th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr>
<tr><td>Customers</td><td>6</td><td>24</td><td>68</td></tr>
<tr><td>Revenue</td><td>$1.6M</td><td>$7.2M</td><td>$24.5M</td></tr>
<tr><td>Gross Margin</td><td>72%</td><td>78%</td><td>84%</td></tr>
<tr><td>EBITDA</td><td>-$1.1M</td><td>$2.4M</td><td>$11.8M</td></tr>
<tr><td>FCF</td><td>-$0.9M</td><td>$1.8M</td><td>$9.4M</td></tr>
<tr><td>Employees</td><td>12</td><td>28</td><td>52</td></tr>
<tr><td>Avg Revenue/Customer</td><td>$267K</td><td>$300K</td><td>$360K</td></tr>
</table>

<p><b>Unit Economics:</b> $186K gross profit per customer (3-yr avg). LTV: $1.9M. CAC: $232K (blended). LTV/CAC: 8.2x. Payback: 7 months. Breakeven: month 16.</p>
<p><b>Capital:</b> $4.2M seed raised (AngelList, March 2025). Seeking $12M Series A on $28M post-money valuation. Use of funds: 45% R&D (model improvements, platform expansion), 30% sales & marketing (4 direct sales hires, 2 SEs), 15% G&A, 10% reserves.</p>
<p><b>Sensitivity:</b> 20% lower pricing: 68% GM by Y3. 30% slower adoption: breakeven month 22. 15% higher churn: -$3.2M Y3 ARR (still profitable).</p>
<p><b>Exit Pathways:</b> Strategic acquisition by Siemens, GE, Hitachi Energy at 8-12x ARR. OSIsoft precedent ($1.6B, 11x ARR). AutoGrid acquisition multiples. Target exit: Year 5-7 at $150M+ ARR.</p>

<h2>11. Team</h2>
<p><b>CEO &amp; Co-Founder:</b> 12 years energy technology. Former Director of Grid Modernization, Southern Company (top-10 US utility, $24B revenue). Led $180M grid modernization program across 4 states. MBA, Georgia Tech. IEEE Senior Member.</p>
<p><b>CTO &amp; Co-Founder:</b> PhD Machine Learning, Stanford University. Former Research Scientist, DeepMind (6 years). 8 granted patents in neural time-series forecasting. 12 publications at NeurIPS, ICML, ICLR. Led forecasting models deployed across 3 Google data centers.</p>
<p><b>Head of Utility Partnerships:</b> Former VP of Member Services, NRECA (National Rural Electric Cooperative Association, 900+ member utilities). 20 years building utility relationships. Led $45M technology adoption program across rural cooperatives.</p>
<p><b>Advisors:</b> (1) Former FERC Commissioner (2018-2024), now energy regulatory partner at major DC law firm. (2) Former Group Manager, Grid Integration Group, NREL (15 years). (3) CIO of top-20 US utility (serving 3.2M customers).</p>

<h2>12. Use of Funds</h2>
<p>$12M Series A allocation: R&amp;D ($5.4M): expand Forecast Engine to hydroelectric and geothermal forecasting, build out Market Optimizer for ERCOT and MISO, develop API marketplace for third-party DER integration. Sales &amp; Marketing ($3.6M): hire 4 enterprise sales directors (Southeast, West, Midwest, Texas), 2 solutions engineers, launch partner program with SCADA integrators. G&amp;A ($1.8M): compliance, legal, finance, office. Reserves ($1.2M). Runway: 24 months to breakeven.</p>

<h2>13. Attachments</h2>
<p>— Exhibit A: Piedmont Municipal Power pilot results (confidential)<br>
— Exhibit B: LOI — Central Valley Electric Coop<br>
— Exhibit C: LOI — Gulf Coast Utility<br>
— Exhibit D: NREL benchmark validation report<br>
— Exhibit E: KPMG security audit (NERC CIP compliance)<br>
— Exhibit F: Financial model (5-year P&L, cash flow, unit economics)<br>
— Exhibit G: Patent filings (provisional, 2 documents)<br>
— Exhibit H: Team biographies and credentials<br>
— Exhibit I: Competitive landscape analysis (12 vendors)<br>
— Exhibit J: Regulatory compliance matrix</p>

<div class="sig">Aether Grid Inc. &nbsp;·&nbsp; Delaware file no. 7892340 &nbsp;·&nbsp; Confidential &nbsp;·&nbsp; Submitted for Supreme Court evaluation</div>

</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({ path: OUTPUT, format: 'Letter', margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  await browser.close();
  console.log('PDF saved to', OUTPUT);
})();
