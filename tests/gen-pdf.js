const { chromium } = require('playwright');
const path = require('path');

const OUTPUT = 'C:\\Users\\LegrandFlynn\\synthex-proposal.pdf';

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

<h1>Synthex — AI-Powered Healthcare Compliance for Mid-Market</h1>
<div class="subtitle">Confidential Pilot Proposal &amp; Financial Model &nbsp;|&nbsp; Prepared June 2026</div>

<h2>1. Executive Summary</h2>
<p>Synthex is a purpose-built AI compliance platform for mid-market healthcare organizations (10–500 employees). It automates HIPAA/HITECH documentation, audit preparation, policy management, and regulatory change monitoring — reducing compliance overhead by 70% and eliminating audit deficiencies.</p>

<h2>2. The Problem</h2>
<p>Mid-market healthcare providers spend <b>$180K–$350K annually</b> on compliance, mostly manual. Existing solutions are either enterprise-grade suites ($$$, complex) or manual processes (error-prone). <b>78% of mid-market organizations</b> still use spreadsheets and shared drives for HIPAA compliance — a top audit red flag.</p>

<h2>3. Product &amp; Architecture</h2>
<p>Synthex uses a multi-agent AI system trained exclusively on regulatory text. Four specialized agents:</p>
<table>
<tr><th>Agent</th><th>Function</th><th>Validation</th></tr>
<tr><td><b>Policy Engine</b></td><td>Auto-generates & version-controls compliance policies</td><td>Human-in-loop approval required</td></tr>
<tr><td><b>Gap Analyzer</b></td><td>Maps current documentation to 1,200+ HIPAA controls</td><td>Quarterly compliance partner audit</td></tr>
<tr><td><b>Audit Prep</b></td><td>One-click audit-ready documentation export</td><td>OCR-audit citation matching</td></tr>
<tr><td><b>Reg Tracker</b></td><td>Monitors 47+ regulatory sources daily</td><td>Impact assessments auto-generated</td></tr>
</table>

<h2>4. Technical Moat</h2>
<p>Our models are fine-tuned on <b>140K+ regulatory documents</b> and <b>12K+ real audit findings</b> licensed from compliance partners. Maintains a custom knowledge graph mapping every regulatory requirement to specific documentation controls. Generic LLMs hallucinate compliance requirements; Synthex cites exact regulation numbers with section references.</p>

<h2>5. Market</h2>
<table>
<tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr>
<tr><td>Customers</td><td>12 (paid pilots + early adopter)</td><td>48</td><td>142</td></tr>
<tr><td>ARR</td><td>$432K</td><td>$2.1M</td><td>$6.8M</td></tr>
<tr><td>Gross Margin</td><td>74%</td><td>78%</td><td>82%</td></tr>
<tr><td>Employees</td><td>4</td><td>9</td><td>18</td></tr>
</table>
<p>TAM: $4.7B. SAM: $890M (mid-market 10–500 employees). Target: 2% SAM share at year 3.</p>

<h2>6. Competitive Landscape</h2>
<table>
<tr><th>Competitor</th><th>Target</th><th>Price</th><th>Synthex Advantage</th></tr>
<tr><td>ComplyAssistant</td><td>Enterprise (500+)</td><td>$48K+/yr</td><td>1/10th the cost, mid-market fit</td></tr>
<tr><td>MedTrainer</td><td>Enterprise (500+)</td><td>$36K+/yr</td><td>AI-native, no IT staff needed</td></tr>
<tr><td>Manual/Spreadsheets</td><td>All (failing audits)</td><td>Hidden ($200K/yr labor)</td><td>70% cost reduction, audit-proof</td></tr>
<tr><td>Generic AI (ChatGPT)</td><td>Anyone (hallucinates)</td><td>$20/mo (dangerous)</td><td>Trained on regulations, not web text</td></tr>
</table>

<h2>7. Defenses Against Objections</h2>
<div class="metric"><b>Objection:</b> "Regulatory risk if AI is wrong."<br><b>Defense:</b> Every output cites exact regulation numbers. Human-in-loop approval workflow required. Quarterly audits by Henderson Compliance LLP (former OCR auditors).</div>
<div class="metric"><b>Objection:</b> "Why not use enterprise suites?"<br><b>Defense:</b> Enterprise suites cost $36K–$48K+/year and require dedicated IT staff. Mid-market clinics have 1–2 person admin teams. Synthex is deployable in under 4 hours.</div>
<div class="metric"><b>Objection:</b> "Data privacy concerns."<br><b>Defense:</b> SOC 2 Type II certified. HIPAA-compliant by design. Data stays in customer's cloud region. No training on customer data.</div>
<div class="metric"><b>Objection:</b> "What if regulations change?"<br><b>Defense:</b> Regulatory monitoring agent tracks 47+ federal and state sources daily, auto-generates impact assessments and policy updates.</div>

<h2>8. Pilot Commitments</h2>
<p>Three signed pilot LOIs attached. Pilot clinics represent 42 locations across 3 states: Midwest Orthopedic Network (18 locations), Coastal Telehealth Partners (14 locations), Sun Valley Primary Care (10 locations). Pilot pricing: $1,500/mo for 6 months, then standard pricing.</p>

<h2>9. Team</h2>
<p><b>Founder/CEO:</b> 8 years healthcare compliance at大型 health system + 3 years ML engineering. Led compliance for 1,200-bed hospital network.<br>
<b>CTO:</b> ex-AWS AI, built compliance systems for 3 Fortune 500 health insurers. 12 issued patents in NLP/ML.<br>
<b>Advisory Board:</b> Former OCR regional auditor (10 years). Partner at Henderson Compliance LLP (HIPAA litigation).</p>

<h2>10. Financial Projections</h2>
<p>Conservative assumptions: 12-month enterprise sales cycle, 15% monthly churn projection, $280K year-1 burn. Breakeven at month 28. Unit economics: $2,150 average gross profit per customer per month. 74% year-1 gross margin scaling to 82%.</p>

<h2>11. Attachments</h2>
<p>— Pilot LOI: Midwest Orthopedic Network (18 locations)<br>
— Pilot LOI: Coastal Telehealth Partners (14 locations)<br>
— Pilot LOI: Sun Valley Primary Care (10 locations)<br>
— Detailed financial model (5-year P&L, cash flow)<br>
— Architecture overview & security whitepaper</p>

<div style="margin-top:24pt; padding-top:12pt; border-top:1px solid #ccc; font-size:9pt; color:#888;">
Synthex Inc. &nbsp;·&nbsp; Confidential &nbsp;·&nbsp; For evaluation purposes only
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
