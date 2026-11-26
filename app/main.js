import { countryInfo, globalStats, populationHistory, ageDistribution, gdpSectors, prefecturesData } from './data.js';

let currentYear = "2024";

// Prefecture table state: live search query + sort key/direction, set by the
// table's own controls. Sorting is implemented here (the draft's headers
// showed a sort mark but had no sort code behind it).
let prefQuery = "";
let prefSortKey = "name";
let prefSortAsc = true;

// Simple SVG Chart Helpers
function renderLineChart(data) {
  const w = 500, h = 220;
  const padding = 40;
  const values = data.map(d => d.value);
  const min = Math.min(...values) - 0.5;
  const max = Math.max(...values) + 0.5;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (w - padding * 2);
    const y = h - padding - ((d.value - min) / (max - min)) * (h - padding * 2);
    return { x, y, ...d };
  });

  const polylinePoints = points.map(p => `${p.x},${p.y}`).join(' ');

  let svg = `<svg viewBox="0 0 ${w} ${h}">`;
  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = padding + (i / 4) * (h - padding * 2);
    const val = (max - (i / 4) * (max - min)).toFixed(1);
    svg += `<line x1="${padding}" y1="${y}" x2="${w - padding}" y2="${y}" stroke="#eee" stroke-dasharray="4"/>`;
    svg += `<text x="${padding - 8}" y="${y + 4}" font-size="10" fill="#777" text-anchor="end">${val}</text>`;
  }

  // Line
  svg += `<polyline fill="none" stroke="#bc002d" stroke-width="3" points="${polylinePoints}" />`;

  // Points & Labels
  points.forEach(p => {
    svg += `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#bc002d" stroke="#fff" stroke-width="2"/>`;
    svg += `<text x="${p.x}" y="${h - 15}" font-size="11" fill="#555" text-anchor="middle">${p.year}</text>`;
    svg += `<text x="${p.x}" y="${p.y - 12}" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">${p.value}M</text>`;
  });

  svg += `</svg>`;
  return svg;
}

function renderBarChart(data) {
  const w = 500, h = 220;
  const padding = 40;
  let svg = `<svg viewBox="0 0 ${w} ${h}">`;

  const maxShare = 80;
  const barWidth = 60;
  const gap = 35;
  const startX = 60;

  data.forEach((d, i) => {
    const x = startX + i * (barWidth + gap);
    const barHeight = (d.share / maxShare) * (h - padding * 2);
    const y = h - padding - barHeight;

    svg += `<rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="#bc002d" rx="4"/>`;
    svg += `<text x="${x + barWidth / 2}" y="${y - 8}" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">${d.share}%</text>`;
    svg += `<text x="${x + barWidth / 2}" y="${h - 15}" font-size="10" fill="#555" text-anchor="middle">${d.sector.split(' ')[0]}</text>`;
  });

  svg += `</svg>`;
  return svg;
}

function renderDonutChart(data) {
  const w = 300, h = 220;
  const cx = 110, cy = 110, r = 70, cutout = 45;
  let total = data.reduce((sum, d) => sum + d.percentage, 0);
  let cumulativeAngle = 0;

  let svg = `<svg viewBox="0 0 ${w} ${h}">`;

  data.forEach(d => {
    const angle = (d.percentage / total) * 360;
    const x1 = cx + r * Math.cos(Math.PI * (cumulativeAngle - 90) / 180);
    const y1 = cy + r * Math.sin(Math.PI * (cumulativeAngle - 90) / 180);
    const x2 = cx + r * Math.cos(Math.PI * (cumulativeAngle + angle - 90) / 180);
    const y2 = cy + r * Math.sin(Math.PI * (cumulativeAngle + angle - 90) / 180);
    const largeArc = angle > 180 ? 1 : 0;

    const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    svg += `<path d="${pathData}" fill="${d.color}" stroke="#fff" stroke-width="2"/>`;
    cumulativeAngle += angle;
  });

  // Cutout hole
  svg += `<circle cx="${cx}" cy="${cy}" r="${cutout}" fill="#ffffff"/>`;

  // Legend on right
  data.forEach((d, i) => {
    const ly = 60 + i * 35;
    svg += `<rect x="200" y="${ly}" width="12" height="12" fill="${d.color}" rx="2"/>`;
    svg += `<text x="220" y="${ly + 10}" font-size="11" font-weight="600" fill="#333">${d.group}</text>`;
    svg += `<text x="220" y="${ly + 22}" font-size="11" fill="#777">${d.percentage}%</text>`;
  });

  svg += `</svg>`;
  return svg;
}

// Views
function renderOverviewView(stats) {
  return `
    <div class="page-header">
      <h2>Japan National Overview</h2>
      <p>Comprehensive socioeconomic indicators and key statistical highlights for ${currentYear}.</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">Total Population</div>
        <div class="kpi-value">${stats.population}</div>
        <div class="kpi-meta">
          <span>Annual Change</span>
          <span class="badge-trend negative">${stats.popGrowth}</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Gross Domestic Product</div>
        <div class="kpi-value">${stats.gdp}</div>
        <div class="kpi-meta">
          <span>Real GDP Growth</span>
          <span class="badge-trend positive">${stats.gdpGrowth}</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Inflation Rate</div>
        <div class="kpi-value">${stats.inflation}</div>
        <div class="kpi-meta">
          <span>Consumer Price Index</span>
          <span class="badge-trend positive">Stable</span>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Unemployment Rate</div>
        <div class="kpi-value">${stats.unemployment}</div>
        <div class="kpi-meta">
          <span>Labor Force Survey</span>
          <span class="badge-trend positive">Optimal</span>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="section-card">
        <h3>Population Trend (2020–2024)</h3>
        <p class="section-desc">Total resident population in millions over the past five years.</p>
        <div class="chart-container">
          ${renderLineChart(populationHistory)}
        </div>
        <div class="source-note">Source: Statistics Bureau of Japan &amp; World Bank, ${currentYear}</div>
      </div>

      <div class="section-card">
        <h3>Age Demographic Breakdown</h3>
        <p class="section-desc">Distribution of population across key age brackets.</p>
        <div class="chart-container">
          ${renderDonutChart(ageDistribution)}
        </div>
        <div class="source-note">Source: Ministry of Internal Affairs and Communications, ${currentYear}</div>
      </div>
    </div>
  `;
}

function renderPopulationView(stats) {
  return `
    <div class="page-header">
      <h2>Population &amp; Demographics</h2>
      <p>Detailed breakdown of Japan's population dynamics, aging indices, and longevity statistics.</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">Total Population</div>
        <div class="kpi-value">${stats.population}</div>
        <div class="kpi-meta"><span>National Census Estimate</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Life Expectancy</div>
        <div class="kpi-value">${stats.lifeExpectancy}</div>
        <div class="kpi-meta"><span>Global Ranking: #1</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Elderly Population (65+)</div>
        <div class="kpi-value">29.3%</div>
        <div class="kpi-meta"><span>Super-aging Society Index</span></div>
      </div>
    </div>

    <div class="section-card">
      <h3>5-Year Population Trajectory</h3>
      <p class="section-desc">Decline rate visualization from 2020 to 2024.</p>
      <div class="chart-container" style="height: 300px;">
        ${renderLineChart(populationHistory)}
      </div>
      <div class="source-note">Source: UN Population Division &amp; Statistics Bureau, ${currentYear}</div>
    </div>
  `;
}

function renderEconomyView(stats) {
  return `
    <div class="page-header">
      <h2>Economy &amp; Macro-Indicators</h2>
      <p>Gross domestic product, industrial sector shares, employment, and fiscal performance.</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">Nominal GDP</div>
        <div class="kpi-value">${stats.gdp}</div>
        <div class="kpi-meta"><span>World Bank National Accounts</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">GDP Annual Growth</div>
        <div class="kpi-value">${stats.gdpGrowth}</div>
        <div class="kpi-meta"><span>Cabinet Office Estimates</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Unemployment Rate</div>
        <div class="kpi-value">${stats.unemployment}</div>
        <div class="kpi-meta"><span>Labor Force Survey</span></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="section-card">
        <h3>GDP Sector Share Breakdown</h3>
        <p class="section-desc">Contribution of primary industries to total economic output.</p>
        <div class="chart-container">
          ${renderBarChart(gdpSectors)}
        </div>
        <div class="source-note">Source: Bank of Japan &amp; Cabinet Office, ${currentYear}</div>
      </div>

      <div class="section-card">
        <h3>Key Economic Highlights</h3>
        <p class="section-desc">Structural performance metrics for the Japanese market.</p>
        <ul style="padding-left: 1.25rem; font-size: 0.95rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
          <li><strong>Primary Export Sectors:</strong> Automobiles, semiconductor manufacturing equipment, iron &amp; steel.</li>
          <li><strong>Interest Rate Policy:</strong> Transitioning toward normalized monetary policy with a current target rate around 0.25%.</li>
          <li><strong>Labor Productivity:</strong> Continuous upward revision through automation and digital transformation initiatives.</li>
        </ul>
        <div class="source-note" style="margin-top: 2.2rem;">Source: Ministry of Finance, ${currentYear}</div>
      </div>
    </div>
  `;
}

function renderHealthEducationView(stats) {
  return `
    <div class="page-header">
      <h2>Health &amp; Education</h2>
      <p>Healthcare infrastructure, literacy rates, and human development indicators.</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">Life Expectancy</div>
        <div class="kpi-value">${stats.lifeExpectancy}</div>
        <div class="kpi-meta"><span>World Health Organization</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Literacy Rate</div>
        <div class="kpi-value">${stats.literacyRate}</div>
        <div class="kpi-meta"><span>Adult Total Population</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Healthcare Expenditure</div>
        <div class="kpi-value">11.1% of GDP</div>
        <div class="kpi-meta"><span>Universal Health Coverage</span></div>
      </div>
    </div>

    <div class="section-card">
      <h3>Education &amp; Human Capital Standards</h3>
      <p class="section-desc">Overview of educational attainment and public investment.</p>
      <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1rem;">
        Japan maintains near-universal enrollment through upper secondary education, with over 95% of high school graduates proceeding to tertiary education or professional vocational institutes. PISA rankings consistently place Japanese students among global leaders in mathematics, reading, and scientific literacy.
      </p>
      <div class="source-note">Source: Ministry of Education, Culture, Sports, Science and Technology (MEXT), ${currentYear}</div>
    </div>
  `;
}

function renderEnvironmentView(stats) {
  return `
    <div class="page-header">
      <h2>Environment &amp; Energy</h2>
      <p>Carbon emissions, renewable energy transition, and sustainability metrics.</p>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-title">CO2 Emissions / Capita</div>
        <div class="kpi-value">${stats.co2PerCapita}</div>
        <div class="kpi-meta"><span>IEA Energy Statistics</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Renewable Energy Share</div>
        <div class="kpi-value">${stats.renewableEnergy}</div>
        <div class="kpi-meta"><span>Solar, Hydro &amp; Wind</span></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-title">Carbon Neutrality Target</div>
        <div class="kpi-value">2050 Goal</div>
        <div class="kpi-meta"><span>Green Transformation (GX)</span></div>
      </div>
    </div>

    <div class="section-card">
      <h3>Energy Mix &amp; Sustainability Strategy</h3>
      <p class="section-desc">Progress towards decarbonization and clean energy adoption.</p>
      <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1rem;">
        Japan is actively expanding its renewable capacity, particularly photovoltaic solar and offshore wind, while restarting compliant nuclear generation units to ensure grid stability and energy security under the Basic Energy Plan.
      </p>
      <div class="source-note">Source: Ministry of Economy, Trade and Industry (METI), ${currentYear}</div>
    </div>
  `;
}

function prefRowHtml(p) {
  return `
    <tr>
      <td><strong>${p.name}</strong></td>
      <td>${p.region}</td>
      <td>${p.population}</td>
      <td>${p.gdp}</td>
      <td>${p.unemployment}</td>
      <td>${p.avgIncome}</td>
    </tr>`;
}

// Numbers inside display strings ("14.1M", "$1,050B", "2.7%", "¥5.1M").
function prefSortValue(p, key) {
  const raw = String(p[key]);
  const num = parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? raw.toLowerCase() : num;
}

function renderPrefRows() {
  const tbody = document.getElementById('pref-table-body');
  if (!tbody) return;
  const rows = prefecturesData
    .filter(p => !prefQuery || p.name.toLowerCase().includes(prefQuery) || p.region.toLowerCase().includes(prefQuery))
    .slice()
    .sort((a, b) => {
      const va = prefSortValue(a, prefSortKey);
      const vb = prefSortValue(b, prefSortKey);
      const cmp = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb));
      return prefSortAsc ? cmp : -cmp;
    });
  tbody.innerHTML = rows.map(prefRowHtml).join('');
}

function renderRegionsView() {
  return `
    <div class="page-header">
      <h2>Prefectures &amp; Regional Statistics</h2>
      <p>Explore demographic, economic, and income data across Japan's major prefectures.</p>
    </div>

    <div class="section-card">
      <h3>Prefectural Database</h3>
      <p class="section-desc">Filter and search key metrics for top prefectures.</p>

      <div class="filter-bar">
        <input type="text" id="pref-search" class="search-input" placeholder="Search prefecture or region..." value="${prefQuery}">
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th data-sort="name">Prefecture ↕</th>
              <th data-sort="region">Region ↕</th>
              <th data-sort="population">Population ↕</th>
              <th data-sort="gdp">Gross Prefectural Product ↕</th>
              <th data-sort="unemployment">Unemployment ↕</th>
              <th data-sort="avgIncome">Avg Annual Income ↕</th>
            </tr>
          </thead>
          <tbody id="pref-table-body">
            ${prefecturesData.map(prefRowHtml).join('')}
          </tbody>
        </table>
      </div>
      <div class="source-note">Source: Regional Economic and Fiscal Analysis (Cabinet Office), ${currentYear}</div>
    </div>
  `;
}

// Router & State Management
function router() {
  const hash = window.location.hash || '#/';
  const stats = globalStats[currentYear] || globalStats["2024"];
  const mainContent = document.getElementById('main-content');

  // Update nav active states
  document.querySelectorAll('.nav-link').forEach(link => {
    const route = link.getAttribute('data-route');
    if (hash === '#' + route || (hash === '#/' && route === '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Render correct view
  if (hash.startsWith('#/population')) {
    mainContent.innerHTML = renderPopulationView(stats);
  } else if (hash.startsWith('#/economy')) {
    mainContent.innerHTML = renderEconomyView(stats);
  } else if (hash.startsWith('#/health-education')) {
    mainContent.innerHTML = renderHealthEducationView(stats);
  } else if (hash.startsWith('#/environment')) {
    mainContent.innerHTML = renderEnvironmentView(stats);
  } else if (hash.startsWith('#/regions')) {
    mainContent.innerHTML = renderRegionsView();
    renderPrefRows();
    setupPrefectureInteractions();
  } else {
    mainContent.innerHTML = renderOverviewView(stats);
  }

  // Scroll to top on route change
  window.scrollTo(0, 0);
}

function setupPrefectureInteractions() {
  const searchInput = document.getElementById('pref-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      prefQuery = e.target.value.toLowerCase();
      renderPrefRows();
    });
  }

  document.querySelectorAll('.data-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.getAttribute('data-sort');
      if (prefSortKey === key) {
        prefSortAsc = !prefSortAsc;
      } else {
        prefSortKey = key;
        prefSortAsc = true;
      }
      renderPrefRows();
    });
  });
}

// Event Listeners
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
  const yearSelect = document.getElementById('global-year');
  if (yearSelect) {
    yearSelect.value = currentYear;
    yearSelect.addEventListener('change', (e) => {
      currentYear = e.target.value;
      router();
    });
  }

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
    });
    mobileNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('active'));
    });
  }

  router();
});
