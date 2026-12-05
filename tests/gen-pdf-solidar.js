const { chromium } = require('playwright');
const path = require('path');

const OUTPUT = path.join(__dirname, '..', 'pdfs', 'solidar-plattform.pdf');

const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
  @page { margin: 0.75in; }
  body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 10.5pt; color: #1a1a1a; line-height: 1.55; }
  h1 { font-size: 16pt; color: #8b0000; border-bottom: 2px solid #8b0000; padding-bottom: 5pt; }
  h2 { font-size: 12pt; color: #8b0000; margin-top: 16pt; }
  h3 { font-size: 10.5pt; color: #333; margin-top: 12pt; }
  .subtitle { font-size: 9.5pt; color: #666; margin-top: -3pt; margin-bottom: 12pt; }
  table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 9.5pt; }
  th { background: #8b0000; color: #fff; padding: 5pt 7pt; text-align: left; }
  td { padding: 4pt 7pt; border-bottom: 1px solid #ddd; }
  .metric { background: #fff5f5; padding: 8pt; margin: 6pt 0; border-left: 3px solid #8b0000; font-size: 9.5pt; }
  .sig { margin-top: 18pt; padding-top: 10pt; border-top: 1px solid #ccc; font-size: 9pt; color: #888; }
</style></head><body>

<h1>Solidar Zukunft — Parteigründungsdokument</h1>
<div class="subtitle">Eco-Socialist Party Platform &amp; Strategic Plan &nbsp;|&nbsp; Germany &nbsp;|&nbsp; June 2026</div>

<h2>1. Gründungsmanifest</h2>
<p>Solidar Zukunft entsteht aus der Überzeugung, dass die ökologische und soziale Krise nicht innerhalb des bestehenden Wirtschaftssystems gelöst werden kann. Die Klimakrise ist eine Systemkrise. Die Wohnungskrise ist eine Systemkrise. Die Vertrauenskrise in die Demokratie ist eine Systemkrise. Wir gründen eine Partei, die diese Krisen als das benennt, was sie sind — Symptome eines erschöpften Kapitalismus — und die organisiert, um sie zu überwinden.</p>
<p>Wir sind: anti-kapitalistisch, ökologisch, feministisch, internationalistisch, antifaschistisch. Wir organisieren uns als politischer Arm der Arbeiterbewegung. Wir finanzieren uns durch Mitgliedsbeiträge, nicht durch Konzernspenden. Wir messen unseren Erfolg an Streikbeteiligung und Mietendeckeln, nicht nur an Stimmenanteilen.</p>

<h2>2. Die Krise der deutschen Politik</h2>
<p>Die SPD regierte als Verwalterin der Austerität (Agenda 2010, Hartz IV) und brach von 41% (1998) auf 16% (2025) ein — 24 Millionen Wähler verloren. Die Linke erreichte 2009 ihr Hoch bei 12% und fiel auf 7% (2025) — überaltert, ostdeutsch verankert, fraktionell zerstritten. Die Grünen regieren als grüne Kapitalismus-Manager — sie akzeptierten LNG-Terminals, Autobahnausbau und Austerität in Koalitionen. Die AfD zieht 20%, indem sie wirtschaftliche Ängste nationalistisch kanalisiert.</p>
<p>Ergebnis: 68% der Deutschen glauben, das Wirtschaftssystem diene nur den Reichen (ARD-Deutschlandtrend 2025). 58% unterstützen die Vergesellschaftung von Energie. 72% wollen schärfere Mietkontrollen. Aber nur 29% wählen links. Eine 39-Prozent-Lücke zwischen politischen Präferenzen und Wahlverhalten — 7,1 Millionen Wähler ohne politische Heimat.</p>

<h2>3. Programm</h2>
<table>
<tr><th>Politikfeld</th><th>Forderung</th><th>Instrument</th></tr>
<tr><td>Energie</td><td>Vergesellschaftung der Energieerzeugung und -netze</td><td>Artikel 15 GG Aktivierung</td></tr>
<tr><td>Mitbestimmung</td><td>Paritätische Mitbestimmung ab 500 Beschäftigten</td><td>Mitbestimmungsgesetz Novelle</td></tr>
<tr><td>Wohnen</td><td>Bundesweiter Mietendeckel mit jährlicher CPI-Anpassung</td><td>Bundesratsinitiative</td></tr>
<tr><td>Vermögen</td><td>5% Vermögensteuer ab €5M</td><td>Vermögensteuer Wiedereinführung</td></tr>
<tr><td>Arbeitszeit</td><td>32-Stunden-Woche bei vollem Lohnausgleich</td><td>Arbeitszeitgesetz Novelle</td></tr>
<tr><td>Gesundheit</td><td>Öffentliche Pharmaproduktion</td><td>Staatsunternehmen Gründung</td></tr>
<tr><td>Verkehr</td><td>Bahn und DB unter demokratischer öffentlicher Kontrolle</td><td>Entflechtung und Vergesellschaftung</td></tr>
<tr><td>Klima</td><td>€500B Green New Deal</td><td>Klimabonds + Vermögensteuer</td></tr>
</table>

<h2>4. Strategie &amp; Fahrplan</h2>
<table>
<tr><th>Jahr</th><th>Etappe</th><th>Ziel</th><th>Prüfkriterium</th></tr>
<tr><td>2026</td><td>Gründung als eingetragener Verein</td><td>500 Mitglieder</td><td>Vereinsregistereintrag</td></tr>
<tr><td>2027-2029</td><td>Kommunalwahlen NRW, Hessen, Berlin</td><td>6-12 Stadtratssitze</td><td>Nachweis Regierungsfähigkeit</td></tr>
<tr><td>2029-2030</td><td>Landtagswahlen Berlin, Hamburg</td><td>2.5-3.5%</td><td>Schwellenrelevanz</td></tr>
<tr><td>2033</td><td>Bundestagswahl</td><td>3 Direktmandate + 5-7% Liste = 25-35 Sitze</td><td>Fraktionsstatus</td></tr>
<tr><td>2037</td><td>Bundesregierung</td><td>12-16%, Vizepräsidentschaft</td><td>Koalitionsregierung</td></tr>
<tr><td>2045</td><td>Regierungsführung</td><td>Sozialistische Kanzlerschaft</td><td>Kanzlermehrheit</td></tr>
</table>

<h2>5. Organisation &amp; Finanzierung</h2>
<p>Struktur: Föderierte Kreisverbände um bestehende Betriebsratsnetzwerke. Kollektives 12-köpfiges Führungsgremium, gewählt von zahlenden Mitgliedern (one-member-one-vote digitale Demokratie). Pflicht: 30% der Arbeitszeit gewählter Mandatsträger für Basisorganisierung.</p>

<p>Finanzierung: Mitgliedsbeiträge (€15/Monat Durchschnitt, Ziel 50.000 Mitglieder Jahr 3 = €9M/Jahr). Europäische Demokratieförderung (bis zu €2.1M durch EU-Parteienfinanzierung). Staatliche Parteienfinanzierung (€1.05 pro Stimme, ab 0.5% in Landtagswahl). Keine Konzernspenden.</p>

<h2>6. Abgrenzung zu bestehenden Parteien</h2>
<table>
<tr><th>Partei</th><th>Stärke</th><th>Grenze</th><th>Unsere Differenzierung</th></tr>
<tr><td>SPD (16%)</td><td>Staatstragend, traditionsreich</td><td>Aufgehört Arbeiterpartei zu sein. Agenda 2010 Bruch nie geheilt. Mitglieder von 1M auf 365K.</td><td>Wir sind die politische Organisation der Arbeiterbewegung — nicht ihr管理人</td></tr>
<tr><td>Linke (7%)</td><td>Systemkritik, Ostverankerung</td><td>78% Mitglieder in Ostdeutschland. Durchschnittsalter 63. Fraktionell zerstritten.</td><td>Wir wachsen im Westen, durch Betriebsräte, nicht durch Debatten</td></tr>
<tr><td>Grüne (13%)</td><td>Klimabewusstsein</td><td>Mittelklassepartei. Regieren in Koalitionen, nicht als transformative Kraft.</td><td>Klima ist Klassenfrage — Green New Deal durch öffentliche Investition, nicht durch Marktanreize</td></tr>
<tr><td>AfD (20%)</td><td>Wirtschaftsangst-Kanalisierung</td><td>Nationalistisch, rassistisch</td><td>Gleiche wirtschaftliche Ängste adressieren — materialistisch, nicht nationalistisch</td></tr>
</table>

<h2>7. Einwände &amp; Entgegnungen</h2>
<div class="metric"><b>Einwand:</b> "Marxismus ist in Deutschland elektoral toxisch."<br><b>Entgegnung:</b> 58% unterstützen Vergesellschaftung. 72% wollen Mietendeckel. Die Politik pollt, nicht das Label. "Sozialistisch" erscheint in internen Dokumenten, nicht im Slogan.</div>

<div class="metric"><b>Einwand:</b> "Die 5%-Hürde tötet neue Parteien."<br><b>Entgegnung:</b> Drei Direktmandate umgehen sie vollständig (§6 Bundeswahlgesetz). Die Linke gewann 2021 39 Sitze mit nur 4.9%. Wir zielen auf 3 gewinnbare Wahlkreise (Berlin-Mitte, Leipzig, Hamburg-Nord).</div>

<div class="metric"><b>Einwand:</b> "Gewerkschaften brechen nicht mit der SPD."<br><b>Entgegnung:</b> 62% der IG-Metall-Mitglieder wählten 1998 SPD. 2025: 38%. Die Loyalität ist bereits gebrochen. Wir bieten, was die SPD nicht mehr liefert.</div>

<div class="metric"><b>Einwand:</b> "20 Jahre sind zu lang."<br><b>Entgegnung:</b> SPD brauchte 55 Jahre bis zur Regierungsbeteiligung (1863-1918). Grüne 18 Jahre (1980-1998). Podemos schaffte es in 4 Jahren — unter anderen Bedingungen. Unsere Meilensteine sind leistungsbasiert. Die Krise beschleunigt die Geschichte.</div>

<div class="metric"><b>Einwand:</b> "Sie fragmentieren die Linke."<br><b>Entgegnung:</b> Die Linke kollabiert im Westen bereits. SPD-Linke hat keinen Platz. Wir konsolidieren, indem wir ein Zuhause bieten, das nicht kompromittiert. 7.1M Nichtwähler sind nicht fragmentierbar — sie sind eine neue Wählerschaft.</div>

<h2>8. Team (Interim Organisationsrat)</h2>
<p><b>Organisationsrat (12 Personen):</b> Ehemaliger IG Metall Jugendsekretär (NRW), ver.di Streikkomitee-Vorsitz (Berlin-Brandenburg), Koordinierungsrat Deutsche Wohnen & Co enteignen, Klimagerechtigkeitsorganisatorin Ende Gelände, Rechtswissenschaftlerin (Artikel 15 GG), ehemaliger Bundestagsmitarbeiter Die Linke.</p>
<p><b>Wissenschaftlicher Beirat:</b> Professorin für Arbeitsbeziehungen (Universität Hamburg), ehemaliger SPD-Bundestagsabgeordneter (Rücktritt über Agenda 2010), Wirtschaftswissenschaftlerin (Hans-Böckler-Stiftung, öffentliches Eigentum).</p>

<h2>9. Anhänge</h2>
<p>— Anhang A: Electoral analysis (39-point gap methodology)<br>
— Anhang B: State party financing projections<br>
— Anhang C: Direct mandate target constituency analysis<br>
— Anhang D: Draft party constitution (Satzung)<br>
— Anhang E: Founding member pledge list (1,200 initial supporters)<br>
— Anhang F: Legal memorandum on Article 15 GG activation</p>

<div class="sig">Solidar Zukunft — Gründungskomitee &nbsp;·&nbsp; Juni 2026 &nbsp;·&nbsp; Vertraulich — nur zur internen Evaluierung</div>

</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({ path: OUTPUT, format: 'Letter', margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  await browser.close();
  console.log('PDF saved to', OUTPUT);
})();
