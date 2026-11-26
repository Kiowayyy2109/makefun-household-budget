// Keluarga Wijaya — the router and the live state. The ledger starts from data.js; transactions added and
// bills marked paid live here in memory, and every view re-renders from the same state, so the whole site
// stays consistent without a single network request.

import { TRANSACTIONS, BILLS } from './data.js';
import { viewOverview, viewTransactions, viewPlanner, viewBills } from './views.js';

const state = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
};

const app = document.getElementById('app');
const tabs = document.getElementById('tabs');

const ROUTES = {
  '': viewOverview,
  transactions: viewTransactions,
  planner: viewPlanner,
  bills: viewBills,
};

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function route() {
  const key = location.hash.replace(/^#\//, '').split('/')[0];
  const view = ROUTES[key] ?? viewOverview;
  app.innerHTML = view(state);
  for (const a of tabs.querySelectorAll('a')) {
    a.classList.toggle('on', a.dataset.route === (ROUTES[key] ? key : ''));
  }
  window.scrollTo(0, 0);
  const form = document.getElementById('add-form');
  if (form) form.addEventListener('submit', onAdd);
}

function onAdd(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const amount = Math.abs(Math.round(Number(fd.get('amount'))));
  const text = String(fd.get('text') ?? '').trim();
  const date = String(fd.get('date') ?? '');
  const category = String(fd.get('category') ?? 'other');
  if (!amount || !text || !date) return;
  state.transactions.push({
    date,
    text: escapeHtml(text),
    category,
    amount: category === 'income' ? amount : -amount,
  });
  route();
}

app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action="toggle-bill"]');
  if (!btn) return;
  const bill = state.bills.find((b) => b.id === btn.dataset.id);
  if (bill) {
    bill.paid = !bill.paid;
    state.bills.sort((a, b) => Number(a.paid) - Number(b.paid) || a.due.localeCompare(b.due));
    route();
  }
});

window.addEventListener('hashchange', route);
route();
