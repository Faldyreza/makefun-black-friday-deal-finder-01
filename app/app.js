// BARGAIN RADAR — search, filters, sort and render for the deal finder.
// Deals live in data.js; this file only reads them and draws the page.

import { DEALS } from './data.js';

const VERDICT_LABEL = {
  'true-low': 'TRUE LOW',
  'strong-price': 'STRONG PRICE',
  'routine-sale': 'ROUTINE SALE',
};
const VERDICT_RANK = { 'true-low': 0, 'strong-price': 1, 'routine-sale': 2 };

const els = {
  search: document.getElementById('search'),
  category: document.getElementById('filter-category'),
  store: document.getElementById('filter-store'),
  discount: document.getElementById('filter-discount'),
  verdict: document.getElementById('filter-verdict'),
  sort: document.getElementById('sort'),
  reset: document.getElementById('reset'),
  resetEmpty: document.getElementById('reset-empty'),
  deals: document.getElementById('deals'),
  empty: document.getElementById('empty'),
  resultLine: document.getElementById('result-line'),
  statDeals: document.getElementById('stat-deals'),
  statTrue: document.getElementById('stat-true'),
  statStrong: document.getElementById('stat-strong'),
  statSaved: document.getElementById('stat-saved'),
};

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function fillOptions(select, values) {
  for (const v of values) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

function dealCard(deal) {
  const pct = discountOf(deal);
  const saved = deal.usual - deal.sale;
  const card = document.createElement('article');
  card.className = 'deal';
  card.dataset.product = deal.product.toLowerCase();

  const top = document.createElement('div');
  top.className = 'deal-top';
  const store = document.createElement('span');
  store.className = 'store-chip';
  store.textContent = deal.store;
  const cat = document.createElement('span');
  cat.className = 'category-chip';
  cat.textContent = deal.category;
  top.append(store, cat);

  const name = document.createElement('h2');
  name.textContent = deal.product;

  const prices = document.createElement('div');
  prices.className = 'prices';
  const sale = document.createElement('span');
  sale.className = 'sale-price';
  sale.textContent = money(deal.sale);
  const usual = document.createElement('span');
  usual.className = 'usual-price';
  usual.textContent = money(deal.usual);
  const badge = document.createElement('span');
  badge.className = 'discount-badge';
  badge.textContent = '−' + pct + '%';
  prices.append(sale, usual, badge);

  const saveLine = document.createElement('p');
  saveLine.className = 'save-line';
  saveLine.textContent = 'You save ' + money(saved) + ' off the usual ' + money(deal.usual) + '.';

  const verdict = document.createElement('span');
  verdict.className = 'badge badge-' + deal.verdict;
  verdict.textContent = VERDICT_LABEL[deal.verdict] || deal.verdict;

  const evidence = document.createElement('p');
  evidence.className = 'evidence';
  evidence.textContent = deal.evidence;

  const meta = document.createElement('p');
  meta.className = 'deal-meta';
  meta.textContent = 'Checked ' + deal.checkedAt + ' · Price read at ' + deal.source + '.';

  const link = document.createElement('a');
  link.className = 'view-deal';
  link.href = deal.link;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'View deal at ' + deal.store + ' →';

  card.append(top, name, prices, saveLine, verdict, evidence, meta, link);
  return card;
}

function readState() {
  return {
    q: els.search.value.trim().toLowerCase(),
    category: els.category.value,
    store: els.store.value,
    minDiscount: Number(els.discount.value || 0),
    verdict: els.verdict.value,
    sort: els.sort.value,
  };
}

function applyFilters(list, state) {
  return list.filter((deal) => {
    if (state.q && !deal.product.toLowerCase().includes(state.q)) return false;
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minDiscount) return false;
    if (state.verdict && deal.verdict !== state.verdict) return false;
    return true;
  });
}

function applySort(list, sort) {
  const out = [...list];
  if (sort === 'discount-desc') out.sort((a, b) => discountOf(b) - discountOf(a) || a.sale - b.sale);
  if (sort === 'price-asc') out.sort((a, b) => a.sale - b.sale);
  if (sort === 'price-desc') out.sort((a, b) => b.sale - a.sale);
  if (sort === 'verdict') out.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
  if (sort === 'savings-desc') out.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  return out;
}

function render() {
  const state = readState();
  const shown = applySort(applyFilters(DEALS, state), state.sort);
  els.deals.replaceChildren(...shown.map(dealCard));
  els.empty.hidden = shown.length > 0;
  els.deals.hidden = shown.length === 0;
  els.resultLine.innerHTML =
    'Showing <strong>' + shown.length + '</strong> of <strong>' + DEALS.length + '</strong> deals' +
    (state.q || state.category || state.store || state.minDiscount || state.verdict
      ? ' matching your search'
      : ' — use search or filters to narrow it down');
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.category) params.set('category', state.category);
  if (state.store) params.set('store', state.store);
  if (state.minDiscount) params.set('min-discount', String(state.minDiscount));
  if (state.verdict) params.set('verdict', state.verdict);
  if (state.sort !== 'discount-desc') params.set('sort', state.sort);
  const next = params.toString();
  history.replaceState(null, '', next ? '?' + next : location.pathname);
}

function resetAll() {
  els.search.value = '';
  els.category.value = '';
  els.store.value = '';
  els.discount.value = '0';
  els.verdict.value = '';
  els.sort.value = 'discount-desc';
  render();
}

function initFromUrl() {
  const params = new URLSearchParams(location.search);
  if (params.get('q')) els.search.value = params.get('q');
  if (params.get('category')) els.category.value = params.get('category');
  if (params.get('store')) els.store.value = params.get('store');
  if (params.get('min-discount')) els.discount.value = params.get('min-discount');
  if (params.get('verdict')) els.verdict.value = params.get('verdict');
  if (params.get('sort')) els.sort.value = params.get('sort');
}

function initStats() {
  const trueLows = DEALS.filter((d) => d.verdict === 'true-low').length;
  const strong = DEALS.filter((d) => d.verdict === 'strong-price').length;
  const saved = DEALS.reduce((sum, d) => sum + (d.usual - d.sale), 0);
  els.statDeals.textContent = String(DEALS.length);
  els.statTrue.textContent = String(trueLows);
  els.statStrong.textContent = String(strong);
  els.statSaved.textContent = money(saved);
}

fillOptions(els.category, [...new Set(DEALS.map((d) => d.category))].sort());
fillOptions(els.store, [...new Set(DEALS.map((d) => d.store))].sort());
initFromUrl();
initStats();
for (const el of [els.search, els.category, els.store, els.discount, els.verdict, els.sort]) {
  el.addEventListener('input', render);
  el.addEventListener('change', render);
}
els.reset.addEventListener('click', resetAll);
els.resetEmpty.addEventListener('click', resetAll);
render();
