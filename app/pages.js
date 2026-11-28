// Page renderers. Each route returns an HTML string for #page.
// State (selected year, chart mode, table sort/filter) lives in
// main.js and is passed in; renderers are pure.

import { YEARS, POP, GDP_NOM, GDP_REAL, CPI, UNEMP, GDP_PC, AGE, LANDER, EXPORT_TO, FACTS_2024 } from './data.js';
import { lineChart, barChart, hbars, ageBars } from './charts.js';

const fmtEur = (v) => `€${Math.round(v).toLocaleString('en-US')}`;
const fmtPct = (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
const fmtPctPlain = (v) => `${v.toFixed(1)}%`;

function kpi(label, value, note) {
  return `<div class="kpi"><div class="kpi-v">${value}</div><div class="kpi-l">${label}</div><div class="kpi-n">${note}</div></div>`;
}

function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function sourcesBox() {
  return `<section class="box sources">
    <h2>Sources &amp; methods</h2>
    <p>Population, GDP and prices: <strong>Destatis</strong> (Federal Statistical Office), national accounts August 2026 vintage, population update on the 2022-census basis. Unemployment: <strong>Federal Employment Agency</strong>, registered rate. Public debt and deficit: <strong>Eurostat / Bundesbank</strong>, end-2024. Life expectancy, fertility: <strong>World Bank WDI</strong> and <strong>UN World Population Prospects 2024</strong>. Exports: <strong>Destatis</strong> foreign trade and <strong>UN Comtrade</strong> via World Trade Atlas. Renewables: <strong>AGEE-Stat / Umweltbundesamt</strong>. Real GDP growth is the Destatis series as published in January 2025; a later revision puts 2023 at −1.0% and 2024 at 0.0%. Länder populations are Destatis end-2024 figures.</p>
  </section>`;
}

// ---- Overview: dashboard with a year explorer ----------------
export function renderOverview(year) {
  const i = YEARS.indexOf(year);
  const btns = YEARS.map((y) => `<button class="yr${y === year ? ' on' : ''}" data-year="${y}">${y}</button>`).join('');
  const focus = `<p class="focus"><strong>${year} in focus:</strong> ${POP[i].toFixed(1)} million people · GDP €${GDP_NOM[i].toLocaleString('en-US')} billion · growth ${fmtPct(GDP_REAL[i])} · prices ${fmtPctPlain(CPI[i])} · unemployment ${fmtPctPlain(UNEMP[i])}.</p>`;
  return `
  <section class="hero">
    <p class="kicker">The federal statistics atlas · Germany · Updated 28 November 2026</p>
    <h1>Germany by the numbers</h1>
    <p class="lede">83.5 million people, a €4.39 trillion economy, inflation back near target and the labour market holding at 6.0%. Every figure comes from the official source, year-stamped.</p>
    <div class="yr-row" role="group" aria-label="Choose a year">${btns}</div>
    ${focus}
  </section>
  <section class="kpis">
    ${kpi('Population', `${POP[i].toFixed(1)}m`, 'end of year')}
    ${kpi('Nominal GDP', `€${GDP_NOM[i].toLocaleString('en-US')}bn`, 'current prices')}
    ${kpi('Real growth', fmtPct(GDP_REAL[i]), 'on previous year')}
    ${kpi('Consumer prices', fmtPctPlain(CPI[i]), 'inflation, year average')}
    ${kpi('Unemployment', fmtPctPlain(UNEMP[i]), 'registered rate')}
    ${kpi('GDP per head', fmtEur(GDP_PC[i]), 'current prices')}
  </section>
  <section class="box">
    <h2>Nominal GDP, 2019–2024</h2>
    ${lineChart({ years: YEARS, values: GDP_NOM, unit: '€ billion, current prices', fmt: (v) => `€${Math.round(v).toLocaleString('en-US')}` })}
    ${srcLine('Destatis, national accounts, August 2026.')}
  </section>
  <section class="box">
    <h2>Latest releases</h2>
    <ul class="releases">
      <li><strong>Real GDP fell 0.2% in 2024</strong> — the second straight year of contraction, after −0.3% in 2023. <span>Destatis, Jan 2025</span></li>
      <li><strong>Consumer prices rose 2.2% in 2024</strong>, down from 5.9% in 2023 and 6.9% in 2022. <span>Destatis CPI</span></li>
      <li><strong>Goods exports reached €1,555.4 billion in 2024</strong>, a €239.1 billion surplus — the United States is now the top market. <span>Destatis foreign trade</span></li>
      <li><strong>Public debt stood at 62.5% of GDP</strong> at the end of 2024, the deficit at −2.8%. <span>Eurostat / Bundesbank</span></li>
    </ul>
  </section>
  ${sourcesBox()}`;
}

// ---- Population ----------------------------------------------
export function renderPopulation(mode) {
  const chart = mode === 'trend'
    ? lineChart({ years: YEARS, values: POP, unit: 'million people, end of year', fmt: (v) => v.toFixed(1), ymin: 82.6, ymax: 83.9 })
    : ageBars({ groups: AGE, mode });
  const title = mode === 'trend' ? 'Population, 2019–2024' : 'Who lives in Germany, 2024';
  const src = mode === 'trend'
    ? 'Destatis, population update, 2022-census basis.'
    : 'Destatis, basic indicators 2024. Shares of the 83.5 million total.';
  return `
  <section class="hero">
    <p class="kicker">Population · 83.5 million · 2024</p>
    <h1>An old, slowly growing country</h1>
    <p class="lede">The median age is 46.3 years and almost one person in four is over 64. It still grew in 2024 — by immigration, not births: 1.39 children per woman is far below replacement.</p>
  </section>
  <section class="kpis">
    ${kpi('Median age', FACTS_2024.medianAge, 'half the population older')}
    ${kpi('Life expectancy', FACTS_2024.lifeExp, 'women 83.2 · men 78.5')}
    ${kpi('Fertility', FACTS_2024.fertility, 'children per woman, 2023')}
    ${kpi('Immigrants', FACTS_2024.immigrants, '13.6m people born abroad')}
  </section>
  <section class="box">
    <h2>${title}</h2>
    <div class="seg" role="group" aria-label="Chart view">
      <button data-pmode="share" class="${mode === 'share' ? 'on' : ''}">Age structure · share</button>
      <button data-pmode="mil" class="${mode === 'mil' ? 'on' : ''}">Age structure · millions</button>
      <button data-pmode="trend" class="${mode === 'trend' ? 'on' : ''}">Trend 2019–2024</button>
    </div>
    ${chart}
    ${srcLine(src)}
    <p class="note">A constrictive age structure: a narrow base of children, a wide band of 55- to 64-year-olds, and 19.4 million people over 64. The 2022 jump reflects net migration after the census revision, not a birth boom.</p>
  </section>
  ${sourcesBox()}`;
}

// ---- Economy -------------------------------------------------
export function renderEconomy(mode) {
  const chart = mode === 'real'
    ? barChart({ years: YEARS, values: GDP_REAL, unit: 'real GDP growth, % on previous year', fmt: fmtPct, color: '#0b6b4a' })
    : lineChart({ years: YEARS, values: GDP_NOM, unit: '€ billion, current prices', fmt: (v) => `€${Math.round(v).toLocaleString('en-US')}` });
  const title = mode === 'real' ? 'Real GDP growth, 2019–2024' : 'Nominal GDP, 2019–2024';
  const src = mode === 'real'
    ? 'Destatis / World Bank WDI. 2021 +3.2% after the −3.8% pandemic drop.'
    : 'Destatis, national accounts, August 2026.';
  return `
  <section class="hero">
    <p class="kicker">Economy · €4,387 billion · 2024</p>
    <h1>The third-largest economy in the world</h1>
    <p class="lede">The economy shrank for a second year in 2024, yet output in current prices kept rising and exports hit a record. Cars and parts alone sold €262 billion abroad.</p>
  </section>
  <section class="kpis">
    ${kpi('Nominal GDP', FACTS_2024.gdp, 'current prices, 2024')}
    ${kpi('Real growth', FACTS_2024.growth, '2024, after −0.3% in 2023')}
    ${kpi('GDP per head', FACTS_2024.gdppc, 'current prices, 2024')}
    ${kpi('Goods exports', FACTS_2024.exports, '2024, surplus €239.1bn')}
  </section>
  <section class="box">
    <h2>${title}</h2>
    <div class="seg" role="group" aria-label="Chart view">
      <button data-emode="nominal" class="${mode === 'nominal' ? 'on' : ''}">Nominal GDP</button>
      <button data-emode="real" class="${mode === 'real' ? 'on' : ''}">Real growth</button>
    </div>
    ${chart}
    ${srcLine(src)}
  </section>
  <section class="box">
    <h2>Where the exports go, 2024</h2>
    ${hbars({ rows: EXPORT_TO, fmt: (v) => `$${v.toFixed(1)}bn` })}
    ${srcLine('UN Comtrade via World Trade Atlas, goods exports, US$ billion. The United States passed China as the top trading partner in 2024.')}
  </section>
  <section class="box">
    <h2>Public money</h2>
    <ul class="releases">
      <li><strong>Public debt 62.5% of GDP</strong> — €2,689 billion at the end of 2024, down from 62.9% a year earlier. <span>Eurostat / Bundesbank</span></li>
      <li><strong>Government deficit −2.8% of GDP</strong> in 2024. <span>Eurostat</span></li>
      <li><strong>Renewables supplied 54.4% of gross electricity consumption</strong> in 2024, up from 46.4% in 2022. <span>AGEE-Stat / UBA</span></li>
    </ul>
  </section>
  ${sourcesBox()}`;
}

// ---- Prices & Work -------------------------------------------
export function renderPrices(mode) {
  const chart = mode === 'jobs'
    ? lineChart({ years: YEARS, values: UNEMP, unit: 'registered unemployment, % of civilian labour force', fmt: fmtPctPlain, color: '#b3261e', ymin: 4.6, ymax: 6.4 })
    : barChart({ years: YEARS, values: CPI, unit: 'consumer price inflation, % on previous year', fmt: fmtPctPlain, color: '#b3261e' });
  const title = mode === 'jobs' ? 'Registered unemployment, 2019–2024' : 'Consumer price inflation, 2019–2024';
  const src = mode === 'jobs'
    ? 'Federal Employment Agency. ILO unemployment was 3.4% in 2024.'
    : 'Destatis CPI. Core inflation was 2.7% in 2024.';
  return `
  <section class="hero">
    <p class="kicker">Prices &amp; work · 2024</p>
    <h1>Prices cooled, jobs held</h1>
    <p class="lede">Inflation fell from 6.9% in 2022 to 2.2% in 2024 while unemployment rose only to 6.0%. 46.1 million people were in work — 81% of 20- to 64-year-olds.</p>
  </section>
  <section class="kpis">
    ${kpi('CPI inflation', FACTS_2024.cpi, '2024, year average')}
    ${kpi('Unemployment', FACTS_2024.unemp, 'registered, 2024')}
    ${kpi('Employed', FACTS_2024.employed, 'domestic concept, 2024')}
    ${kpi('Employment rate', FACTS_2024.empRate, 'ages 20–64, Eurostat')}
  </section>
  <section class="box">
    <h2>${title}</h2>
    <div class="seg" role="group" aria-label="Chart view">
      <button data-cmode="prices" class="${mode === 'prices' ? 'on' : ''}">Inflation</button>
      <button data-cmode="jobs" class="${mode === 'jobs' ? 'on' : ''}">Unemployment</button>
    </div>
    ${chart}
    ${srcLine(src)}
    <p class="note">Energy drove the 2022 spike — 6.9%, the fastest since the 1970s. By 2024 the rate was back near the European Central Bank's 2% target.</p>
  </section>
  ${sourcesBox()}`;
}

// ---- Länder --------------------------------------------------
export function renderLander(sort, grp) {
  const rows = LANDER.filter((r) => grp === 'all' || r.grp === grp);
  const sorted = [...rows].sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'share') return b.share - a.share;
    if (sort === 'dens') return b.dens - a.dens;
    return b.pop - a.pop;
  });
  const th = (key, label) => { const num = key !== 'name'; return `<th${num ? ' class="num"' : ''}><button data-sort="${key}" class="${sort === key ? 'on' : ''}">${label} ${sort === key ? '↓' : ''}</button></th>`; };
  const body = sorted.map((r) => `<tr><td>${r.name}</td><td class="num">${r.pop.toFixed(1)}</td><td class="num">${r.share.toFixed(1)}%</td><td class="num">${r.dens.toLocaleString('en-US')}</td><td>${r.cap}</td></tr>`).join('');
  const filter = (key, label) => `<button data-grp="${key}" class="${grp === key ? 'on' : ''}">${label}</button>`;
  return `
  <section class="hero">
    <p class="kicker">Länder · 16 federal states</p>
    <h1>Ten states hold 89% of Germany</h1>
    <p class="lede">North Rhine-Westphalia alone has 18.0 million people — more than the Netherlands. Berlin packs 4,103 people into every square kilometre; Brandenburg just 87.</p>
  </section>
  <section class="box">
    <h2>The ten largest Länder, 2024</h2>
    <div class="seg" role="group" aria-label="Filter states">
      ${filter('all', 'All ten')} ${filter('west', 'Western')} ${filter('east', 'Eastern')} ${filter('city', 'City-states')}
    </div>
    <table class="tbl">
      <thead><tr>${th('name', 'Land')} ${th('pop', 'Population, m')} ${th('share', 'Share')} ${th('dens', 'People / km²')} <th>Capital</th></tr></thead>
      <tbody>${body}</tbody>
    </table>
    ${srcLine('Destatis, population update, 2022-census basis, end-2024. Shares are of the 83.5 million national total. The ten shown hold 74.3 million people.')}
  </section>
  <section class="box">
    <h2>Population by Land</h2>
    ${hbars({ rows: LANDER.map((r) => ({ name: r.name, val: r.pop })), fmt: (v) => `${v.toFixed(1)}m` })}
    ${srcLine('Destatis, 2024.')}
  </section>
  ${sourcesBox()}`;
}
