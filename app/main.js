// Router + controls. Hash routes: #/ overview, #/population,
// #/economy, #/prices, #/laender. Controls re-render their page
// in place; the route never changes under a control.

import { renderOverview, renderPopulation, renderEconomy, renderPrices, renderLander } from './pages.js';

const page = document.getElementById('page');
const nav = document.getElementById('nav');

const state = {
  year: 2024,
  popMode: 'share',
  ecoMode: 'nominal',
  priceMode: 'prices',
  landSort: 'pop',
  landGrp: 'all',
};

const TITLES = {
  '/': 'Deutschland in Zahlen — Germany by the numbers',
  '/population': 'Population — Deutschland in Zahlen',
  '/economy': 'Economy — Deutschland in Zahlen',
  '/prices': 'Prices & Work — Deutschland in Zahlen',
  '/laender': 'Länder — Deutschland in Zahlen',
};

function render() {
  const route = (location.hash || '#/').slice(1);
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('on', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = TITLES[route] || TITLES['/'];
  if (route === '/population') page.innerHTML = renderPopulation(state.popMode);
  else if (route === '/economy') page.innerHTML = renderEconomy(state.ecoMode);
  else if (route === '/prices') page.innerHTML = renderPrices(state.priceMode);
  else if (route === '/laender') page.innerHTML = renderLander(state.landSort, state.landGrp);
  else page.innerHTML = renderOverview(state.year);
  window.scrollTo(0, 0);
}

page.addEventListener('click', (ev) => {
  const el = ev.target.closest('button[data-year], button[data-pmode], button[data-emode], button[data-cmode], button[data-sort], button[data-grp]');
  if (!el) return;
  if (el.dataset.year) state.year = Number(el.dataset.year);
  if (el.dataset.pmode) state.popMode = el.dataset.pmode;
  if (el.dataset.emode) state.ecoMode = el.dataset.emode;
  if (el.dataset.cmode) state.priceMode = el.dataset.cmode;
  if (el.dataset.sort) state.landSort = el.dataset.sort;
  if (el.dataset.grp) state.landGrp = el.dataset.grp;
  render();
});

window.addEventListener('hashchange', render);
render();
