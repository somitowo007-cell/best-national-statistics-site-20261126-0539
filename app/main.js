import { HEADLINES, SECTIONS, SERIES, SOURCE, YEARS } from './data.js';
import { chartSvg, dataTable } from './charts.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');
const chartModes = {};

function navHtml(active) {
  const links = [{ id: 'overview', title: 'Overview' }, ...SECTIONS];
  nav.innerHTML = links.map((s) =>
    `<a href="#/${s.id}" class="${s.id === active ? 'on' : ''}">${s.title}</a>`).join('');
}

function overviewHtml() {
  const cards = HEADLINES.map((h) => `
    <a class="card" href="#/${h.section}">
      <span class="card-label">${h.label}</span>
      <strong class="card-value">${h.value}</strong>
      <span class="card-note">${h.note}</span>
    </a>`).join('');
  const pop = SERIES.population;
  return `
    <section class="hero">
      <h2>Indonesia in numbers</h2>
      <p>283 million people across 17,000 islands — the world’s fourth most populous nation, its largest Muslim-majority country, and Southeast Asia’s biggest economy. Every figure on this site is a real World Bank statistic, charted from 2014 to 2024.</p>
    </section>
    <section class="cards">${cards}</section>
    <section class="panel">
      <div class="panel-head"><h3>${pop.label}</h3>${modeToggle('population')}</div>
      ${chartSvg(pop, YEARS, chartModes.population || 'line')}
      <p class="src">Indicator ${pop.code} · ${SOURCE}</p>
    </section>`;
}

function modeToggle(id) {
  const mode = chartModes[id] || 'line';
  return `<span class="toggle">
    <button data-chart="${id}" data-mode="line" class="${mode === 'line' ? 'on' : ''}">Line</button>
    <button data-chart="${id}" data-mode="bar" class="${mode === 'bar' ? 'on' : ''}">Bars</button>
  </span>`;
}

function sectionHtml(section) {
  const charts = section.charts.map((id) => {
    const s = SERIES[id];
    return `<section class="panel">
      <div class="panel-head"><h3>${s.label}</h3>${modeToggle(id)}</div>
      ${chartSvg(s, YEARS, chartModes[id] || 'line')}
      <details><summary>Data table</summary>${dataTable(s, YEARS)}</details>
      <p class="src">Indicator ${s.code} · ${SOURCE}</p>
    </section>`;
  }).join('');
  const facts = section.facts.map((f) => `
    <div class="fact"><span class="fact-label">${f.label}</span>
    <strong class="fact-value">${f.value}</strong>
    <span class="fact-code">${f.code}</span></div>`).join('');
  return `
    <section class="hero"><h2>${section.title}</h2><p>${section.intro}</p></section>
    <section class="facts">${facts}</section>
    ${charts}`;
}

function render() {
  const id = (location.hash.replace('#/', '') || 'overview');
  navHtml(id);
  const section = SECTIONS.find((s) => s.id === id);
  app.innerHTML = section ? sectionHtml(section) : overviewHtml();
  app.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      chartModes[btn.dataset.chart] = btn.dataset.mode;
      render();
    });
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
