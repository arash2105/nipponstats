// NipponStats — single-page app, written for this entry.
// Hash-routed views over the Japan figures in data.js. No network: every
// chart is an inline SVG built from local data, every page is rendered here.
import { yearly, popSeries, ageSlices, sectorSlices, prefectures } from "./data.js";

// ---- state ---------------------------------------------------------------
let year = 2024; // selected year, shared by every view
let q = ""; // prefecture table search text (lower-cased)
let sortCol = 0; // prefecture table sort column (0 = name)
let sortUp = true; // sort direction

const rowForYear = (y) => yearly.find((r) => r.year === y) || yearly[0];

// ---- small HTML builders --------------------------------------------------
const pageHead = (title, sub) =>
  `<div class="page-header"><h2>${title}</h2><p>${sub}</p></div>`;

const kpi = (title, value, note, badge, tone) => `
  <div class="kpi-card">
    <div class="kpi-title">${title}</div>
    <div class="kpi-value">${value}</div>
    <div class="kpi-meta"><span>${note}</span>${
      badge ? `<span class="badge-trend ${tone || "positive"}">${badge}</span>` : ""
    }</div>
  </div>`;

const section = (title, sub, body, source) => `
  <div class="section-card">
    <h3>${title}</h3>
    <p class="section-desc">${sub}</p>
    ${body}
    <div class="source-note">${source}</div>
  </div>`;

// ---- charts (inline SVG, data-driven) -------------------------------------
// Line chart over [year, value] pairs. Value labels sit above their point,
// except near the top of the plot where they drop below it, so a label never
// collides with the top gridline's number.
function lineChart(series) {
  const W = 520, H = 230, L = 46, R = 14, T = 28, B = 34;
  const vals = series.map((p) => p[1]);
  const lo = Math.min(...vals) - 0.6, hi = Math.max(...vals) + 0.6;
  const px = (i) => L + (i / (series.length - 1)) * (W - L - R);
  const py = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const pts = series.map((p, i) => [px(i), py(p[1]), p[0], p[1]]);

  let s = `<svg viewBox="0 0 ${W} ${H}">`;
  for (let g = 0; g <= 4; g++) {
    const y = T + (g / 4) * (H - T - B);
    const v = (hi - (g / 4) * (hi - lo)).toFixed(1);
    s += `<line x1="${L}" y1="${y}" x2="${W - R}" y2="${y}" stroke="#eee" stroke-dasharray="4"/>`;
    s += `<text x="${L - 8}" y="${y + 4}" font-size="10" fill="#777" text-anchor="end">${v}</text>`;
  }
  s += `<polyline fill="none" stroke="#bc002d" stroke-width="3" points="${pts.map((p) => `${p[0]},${p[1]}`).join(" ")}"/>`;
  for (const [x, y, yr, v] of pts) {
    const labY = y < T + 22 ? y + 20 : y - 12;
    s += `<circle cx="${x}" cy="${y}" r="5" fill="#bc002d" stroke="#fff" stroke-width="2"/>`;
    s += `<text x="${x}" y="${H - 14}" font-size="11" fill="#555" text-anchor="middle">${yr}</text>`;
    s += `<text x="${x}" y="${labY}" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">${v}M</text>`;
  }
  return s + "</svg>";
}

// Bar chart over [label, share, value] triples. Bars are scaled to 80%.
function barChart(items) {
  const W = 520, H = 230, B = 34, BW = 62, GAP = 34, X0 = 62, CAP = 80;
  let s = `<svg viewBox="0 0 ${W} ${H}">`;
  items.forEach((it, i) => {
    const x = X0 + i * (BW + GAP);
    const h = (it[1] / CAP) * (H - B - 20);
    const y = H - B - h;
    const short = it[0].split(" ")[0];
    s += `<rect x="${x}" y="${y}" width="${BW}" height="${h}" fill="#bc002d" rx="4"/>`;
    s += `<text x="${x + BW / 2}" y="${y - 8}" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">${it[1]}%</text>`;
    s += `<text x="${x + BW / 2}" y="${H - 14}" font-size="10" fill="#555" text-anchor="middle">${short}</text>`;
  });
  return s + "</svg>";
}

// Donut chart over [label, share, colour] triples, legend on the right.
function donutChart(items) {
  const W = 320, H = 230, cx = 110, cy = 115, r = 72, hole = 46;
  const total = items.reduce((a, it) => a + it[1], 0);
  let s = `<svg viewBox="0 0 ${W} ${H}">`;
  let a0 = 0;
  for (const it of items) {
    const span = (it[1] / total) * 360;
    const rad = (d) => (Math.PI * (d - 90)) / 180;
    const x1 = cx + r * Math.cos(rad(a0)), y1 = cy + r * Math.sin(rad(a0));
    const x2 = cx + r * Math.cos(rad(a0 + span)), y2 = cy + r * Math.sin(rad(a0 + span));
    s += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${span > 180 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${it[2]}" stroke="#fff" stroke-width="2"/>`;
    a0 += span;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${hole}" fill="#ffffff"/>`;
  items.forEach((it, i) => {
    const ly = 62 + i * 36;
    s += `<rect x="205" y="${ly}" width="12" height="12" fill="${it[2]}" rx="2"/>`;
    s += `<text x="225" y="${ly + 10}" font-size="11" font-weight="600" fill="#333">${it[0]}</text>`;
    s += `<text x="225" y="${ly + 23}" font-size="11" fill="#777">${it[1]}%</text>`;
  });
  return s + "</svg>";
}

// ---- views -----------------------------------------------------------------
function viewOverview(s) {
  const cards = [
    kpi("Total Population", s.pop, "Annual Change", s.popChange, "negative"),
    kpi("Gross Domestic Product", s.gdp, "Real GDP Growth", s.gdpChange),
    kpi("Inflation Rate", s.inflation, "Consumer Price Index", "Stable"),
    kpi("Unemployment Rate", s.jobless, "Labor Force Survey", "Optimal"),
  ].join("");
  const pop = section(
    "Population Trend (2020–2024)",
    "Total resident population in millions over the past five years.",
    `<div class="chart-container">${lineChart(popSeries)}</div>`,
    `Source: Statistics Bureau of Japan &amp; World Bank, ${year}`
  );
  const age = section(
    "Age Demographic Breakdown",
    "Distribution of population across key age brackets.",
    `<div class="chart-container">${donutChart(ageSlices)}</div>`,
    `Source: Ministry of Internal Affairs and Communications, ${year}`
  );
  return (
    pageHead("Japan National Overview", `Comprehensive socioeconomic indicators and key statistical highlights for ${year}.`) +
    `<div class="kpi-grid">${cards}</div><div class="grid-2">${pop}${age}</div>`
  );
}

function viewPopulation(s) {
  const cards = [
    kpi("Total Population", s.pop, "National Census Estimate"),
    kpi("Life Expectancy", s.life, "Global Ranking: #1"),
    kpi("Elderly Population (65+)", "29.3%", "Super-aging Society Index"),
  ].join("");
  const trend = section(
    "5-Year Population Trajectory",
    "Decline rate visualization from 2020 to 2024.",
    `<div class="chart-container" style="height: 300px;">${lineChart(popSeries)}</div>`,
    `Source: UN Population Division &amp; Statistics Bureau, ${year}`
  );
  return (
    pageHead("Population &amp; Demographics", "Detailed breakdown of Japan's population dynamics, aging indices, and longevity statistics.") +
    `<div class="kpi-grid">${cards}</div>${trend}`
  );
}

function viewEconomy(s) {
  const cards = [
    kpi("Nominal GDP", s.gdp, "World Bank National Accounts"),
    kpi("GDP Annual Growth", s.gdpChange, "Cabinet Office Estimates"),
    kpi("Unemployment Rate", s.jobless, "Labor Force Survey"),
  ].join("");
  const sectors = section(
    "GDP Sector Share Breakdown",
    "Contribution of primary industries to total economic output.",
    `<div class="chart-container">${barChart(sectorSlices)}</div>`,
    `Source: Bank of Japan &amp; Cabinet Office, ${year}`
  );
  const notes = section(
    "Key Economic Highlights",
    "Structural performance metrics for the Japanese market.",
    `<ul style="padding-left: 1.25rem; font-size: 0.95rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
      <li><strong>Primary Export Sectors:</strong> Automobiles, semiconductor manufacturing equipment, iron &amp; steel.</li>
      <li><strong>Interest Rate Policy:</strong> Moving toward normalized monetary policy, with a target rate near 0.25%.</li>
      <li><strong>Labor Productivity:</strong> Rising steadily through automation and digital transformation.</li>
    </ul>`,
    `Source: Ministry of Finance, ${year}`
  );
  return (
    pageHead("Economy &amp; Macro-Indicators", "Gross domestic product, industrial sector shares, employment, and fiscal performance.") +
    `<div class="kpi-grid">${cards}</div><div class="grid-2">${sectors}${notes}</div>`
  );
}

function viewHealth(s) {
  const cards = [
    kpi("Life Expectancy", s.life, "World Health Organization"),
    kpi("Literacy Rate", s.literacy, "Adult Total Population"),
    kpi("Healthcare Expenditure", "11.1% of GDP", "Universal Health Coverage"),
  ].join("");
  const edu = section(
    "Education &amp; Human Capital Standards",
    "Overview of educational attainment and public investment.",
    `<p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1rem;">
      Enrollment stays near universal through upper secondary school, and over 95% of high school graduates move on to university or a professional vocational institute. In PISA tests, Japanese students rank among the world's best in mathematics, reading, and science.
    </p>`,
    `Source: Ministry of Education, Culture, Sports, Science and Technology (MEXT), ${year}`
  );
  return (
    pageHead("Health &amp; Education", "Healthcare infrastructure, literacy rates, and human development indicators.") +
    `<div class="kpi-grid">${cards}</div>${edu}`
  );
}

function viewEnvironment(s) {
  const cards = [
    kpi("CO2 Emissions / Capita", s.co2, "IEA Energy Statistics"),
    kpi("Renewable Energy Share", s.renew, "Solar, Hydro &amp; Wind"),
    kpi("Carbon Neutrality Target", "2050 Goal", "Green Transformation (GX)"),
  ].join("");
  const mix = section(
    "Energy Mix &amp; Sustainability Strategy",
    "Progress towards decarbonization and clean energy adoption.",
    `<p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1rem;">
      Japan keeps growing its renewable capacity, above all photovoltaic solar and offshore wind, while restarting compliant nuclear units so the grid stays stable and energy supply stays secure under the Basic Energy Plan.
    </p>`,
    `Source: Ministry of Economy, Trade and Industry (METI), ${year}`
  );
  return (
    pageHead("Environment &amp; Energy", "Carbon emissions, renewable energy transition, and sustainability metrics.") +
    `<div class="kpi-grid">${cards}</div>${mix}`
  );
}

// ---- prefecture table ------------------------------------------------------
// Columns: 0 name, 1 region, 2 population, 3 GDP, 4 unemployment, 5 income.
// Display strings carry units ("14.1M", "$1,050B"), so sorting pulls the
// number out of the string first.
const cellNum = (txt) => {
  const n = parseFloat(String(txt).replace(/[^0-9.]/g, ""));
  return Number.isNaN(n) ? String(txt).toLowerCase() : n;
};

const prefRow = (p) =>
  `<tr><td><strong>${p[0]}</strong></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td><td>${p[4]}</td><td>${p[5]}</td></tr>`;

function drawPrefRows() {
  const body = document.getElementById("pref-table-body");
  if (!body) return;
  const rows = prefectures
    .filter((p) => !q || p[0].toLowerCase().includes(q) || p[1].toLowerCase().includes(q))
    .slice()
    .sort((a, b) => {
      const va = cellNum(a[sortCol]), vb = cellNum(b[sortCol]);
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sortUp ? cmp : -cmp;
    });
  body.innerHTML = rows.map(prefRow).join("");
}

function viewRegions() {
  const heads = ["Prefecture", "Region", "Population", "Gross Prefectural Product", "Unemployment", "Avg Annual Income"];
  const th = heads.map((h, i) => `<th data-col="${i}">${h} ↕</th>`).join("");
  return (
    pageHead("Prefectures &amp; Regional Statistics", "Explore demographic, economic, and income data across Japan's major prefectures.") +
    section(
      "Prefectural Database",
      "Filter and search key metrics for top prefectures.",
      `<div class="filter-bar">
        <input type="text" id="pref-search" class="search-input" placeholder="Search prefecture or region..." value="${q}">
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr>${th}</tr></thead>
          <tbody id="pref-table-body">${prefectures.map(prefRow).join("")}</tbody>
        </table>
      </div>`,
      `Source: Regional Economic and Fiscal Analysis (Cabinet Office), ${year}`
    )
  );
}

// ---- router ----------------------------------------------------------------
const routes = {
  "/": viewOverview,
  "/population": viewPopulation,
  "/economy": viewEconomy,
  "/health-education": viewHealth,
  "/environment": viewEnvironment,
  "/regions": viewRegions,
};

function render() {
  const hash = window.location.hash || "#/";
  const s = rowForYear(year);
  const main = document.getElementById("main-content");
  const path = hash.slice(1) || "/";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const route = link.getAttribute("data-route");
    link.classList.toggle("active", hash === "#" + route || (hash === "#/" && route === "/"));
  });

  const view = routes[path] || routes["/"];
  main.innerHTML = view(s);
  if (path === "/regions") {
    drawPrefRows();
    wireTable();
  }
  window.scrollTo(0, 0);
}

function wireTable() {
  const input = document.getElementById("pref-search");
  if (input) {
    input.addEventListener("input", (e) => {
      q = e.target.value.toLowerCase();
      drawPrefRows();
    });
  }
  document.querySelectorAll(".data-table th[data-col]").forEach((th) => {
    th.addEventListener("click", () => {
      const col = Number(th.getAttribute("data-col"));
      if (sortCol === col) sortUp = !sortUp;
      else { sortCol = col; sortUp = true; }
      drawPrefRows();
    });
  });
}

// ---- boot ------------------------------------------------------------------
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  const sel = document.getElementById("global-year");
  if (sel) {
    sel.value = String(year);
    sel.addEventListener("change", (e) => {
      year = Number(e.target.value);
      render();
    });
  }
  const btn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("mobile-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.toggle("active"));
    nav.querySelectorAll(".nav-link").forEach((link) =>
      link.addEventListener("click", () => nav.classList.remove("active"))
    );
  }
  render();
});
