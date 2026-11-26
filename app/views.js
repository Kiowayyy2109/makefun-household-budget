// The four views. Each returns an HTML string for #app; every figure is computed from the shared ledger in
// data.js plus the live state (added transactions, paid bills), so all views always agree.

import {
  HOUSEHOLD, CATEGORIES, TREND, BILLS,
  formatIDR, categoryById, spentByCategory, totals, prettyDate,
} from './data.js';

function chipFor(cat, spent) {
  if (cat.id === 'savings') {
    return spent >= cat.budget
      ? '<span class="chip ok">Funded in full</span>'
      : '<span class="chip warn">On the way</span>';
  }
  if (spent > cat.budget) return `<span class="chip over">Over by ${formatIDR(spent - cat.budget)}</span>`;
  if (spent === cat.budget) return '<span class="chip ok">Fully spent — to the rupiah</span>';
  if (spent / cat.budget >= 0.85) return '<span class="chip warn">Careful — nearly full</span>';
  return '<span class="chip ok">On track</span>';
}

function barRow(cat, spent, showChip = true) {
  const pct = Math.min(100, Math.round((spent / cat.budget) * 100));
  const over = spent > cat.budget;
  return `
  <div class="bar-row">
    <div class="bar-head">
      <span><span class="cat-dot" style="background:${cat.color}"></span><strong>${cat.label}</strong>
      ${showChip ? chipFor(cat, spent) : ''}</span>
      <span class="amt">${formatIDR(spent)} of ${formatIDR(cat.budget)} · ${Math.round((spent / cat.budget) * 100)}%</span>
    </div>
    <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${over ? '#b23a2e' : cat.color}"></div></div>
  </div>`;
}

function trendChart() {
  const max = 13;
  const H = 190;
  const base = 226;
  let bars = '';
  TREND.forEach((m, i) => {
    const x = 44 + i * 86;
    const ih = (m.income / max) * H;
    const sh = (m.spent / max) * H;
    bars += `
      <rect x="${x}" y="${base - ih}" width="26" height="${ih}" rx="4" fill="#1f6f43"></rect>
      <rect x="${x + 30}" y="${base - sh}" width="26" height="${sh}" rx="4" fill="#c2543a"></rect>
      <text x="${x + 28}" y="${base + 20}" text-anchor="middle" font-size="13" fill="#66736b">${m.month}</text>`;
    if (i === TREND.length - 1) {
      bars += `<text x="${x + 13}" y="${base - ih - 7}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#14522f">${m.income.toFixed(1)}</text>
               <text x="${x + 43}" y="${base - sh - 7}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#b23a2e">${m.spent.toFixed(2)}</text>`;
    }
  });
  return `<svg viewBox="0 0 560 252" width="100%" role="img" aria-label="Income and spending, June to November">
    <line x1="30" y1="${base}" x2="545" y2="${base}" stroke="#ddd5c2" stroke-width="2"></line>${bars}</svg>
    <div class="legend"><span><i style="background:#1f6f43"></i>Income (Rp millions)</span><span><i style="background:#c2543a"></i>Spent</span><span>November is this month — the gap is what the family keeps.</span></div>`;
}

export function viewOverview(state) {
  const t = totals(state.transactions);
  const spent = spentByCategory(state.transactions);
  const saved = spent.get('savings');
  const topCats = [...CATEGORIES].sort((a, b) => spent.get(b.id) - spent.get(a.id)).slice(0, 5);
  const unpaid = state.bills.filter((b) => !b.paid);
  const nextBills = unpaid.slice(0, 3);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return `
  <h1 class="page">November at a glance</h1>
  <p class="lede">The Wijaya family's money for ${HOUSEHOLD.monthLabel} — income in, spending out, and what's left, all from one ledger. Today is ${prettyDate(HOUSEHOLD.today)}; the month closes in four days.</p>

  <section class="grid cards">
    <div class="card stat"><div class="label">Income received</div><div class="value">${formatIDR(t.income)}</div><div class="note">Salary Rp 10.000.000 + side business Rp 2.500.000</div></div>
    <div class="card stat"><div class="label">Spent so far</div><div class="value">${formatIDR(t.spent)}</div><div class="note">${Math.round((t.spent / t.planned) * 100)}% of the Rp ${formatIDR(t.planned).slice(3)} plan</div></div>
    <div class="card stat hero"><div class="label">Left this month</div><div class="value">${formatIDR(t.left)}</div><div class="note">Before the bills below fall due</div></div>
    <div class="card stat"><div class="label">Saved in November</div><div class="value">${formatIDR(saved)}</div><div class="note">Savings + emergency fund, fully funded</div></div>
  </section>

  <div class="grid two">
    <section class="card">
      <h2>Where the money went <span class="sub">— top five categories</span></h2>
      ${topCats.map((c) => barRow(c, spent.get(c.id))).join('')}
      <p class="note" style="color:var(--dim);font-size:13.5px">Full envelope-by-envelope plan on the <a href="#/planner">Planner</a> page.</p>
    </section>
    <section class="card">
      <h2>Coming bills <span class="sub">— ${unpaid.length} unpaid, ${formatIDR(unpaid.reduce((s, b) => s + b.amount, 0))}</span></h2>
      ${nextBills.map((b) => `
        <div class="bill">
          <span class="when">${prettyDate(b.due).replace(' 2026', '')}</span>
          <span class="what">${b.text}</span>
          <span class="amt">${formatIDR(b.amount)}</span>
        </div>`).join('')}
      <p style="margin:12px 0 0 0"><a href="#/bills">See all bills →</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Six months of cash flow <span class="sub">— the family has kept a surplus every month since June</span></h2>
    ${trendChart()}
  </section>

  <section class="card">
    <h2>Latest activity</h2>
    <table>
      <tr><th>Date</th><th>Description</th><th class="hideS">Category</th><th class="num">Amount</th></tr>
      ${recent.map((r) => `
        <tr class="${r.amount >= 0 ? 'income' : ''}">
          <td>${prettyDate(r.date).replace(' 2026', '')}</td>
          <td>${r.text}</td>
          <td class="hideS">${categoryById(r.category).label}</td>
          <td class="num">${r.amount >= 0 ? '+' : ''}${formatIDR(r.amount)}</td>
        </tr>`).join('')}
    </table>
    <p style="margin:12px 0 0 0"><a href="#/transactions">Full ledger →</a></p>
  </section>`;
}

export function viewTransactions(state) {
  const t = totals(state.transactions);
  const rows = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  return `
  <h1 class="page">Transactions</h1>
  <p class="lede">Every rupiah in and out of the Wijaya household in November — ${rows.length} entries. Add one and every total on the site updates with it.</p>

  <section class="card">
    <h2>Add a transaction</h2>
    <form class="add" id="add-form">
      <label>Date<input type="date" name="date" value="${HOUSEHOLD.today}" required></label>
      <label>Description<input type="text" name="text" placeholder="e.g. Weekly groceries — Pasar Senen" required></label>
      <label>Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount (Rp)<input type="number" name="amount" min="1" step="500" placeholder="150000" required></label>
      <button type="submit">Add</button>
    </form>
    <p class="note" style="color:var(--dim);font-size:13.5px;margin:10px 0 0 0">Spending is entered as a positive amount and stored as money out; pick “Income” and it counts as money in.</p>
  </section>

  <section class="card">
    <table>
      <tr><th>Date</th><th>Description</th><th class="hideS">Category</th><th class="num">Amount</th></tr>
      ${rows.map((r) => {
        const cat = categoryById(r.category);
        return `<tr class="${r.amount >= 0 ? 'income' : ''}">
          <td>${prettyDate(r.date).replace(' 2026', '')}</td>
          <td>${r.text}</td>
          <td class="hideS"><span class="cat-dot" style="background:${cat.color}"></span>${cat.label}</td>
          <td class="num">${r.amount >= 0 ? '+' : ''}${formatIDR(r.amount)}</td>
        </tr>`;
      }).join('')}
      <tr><td colspan="3"><strong>November balance</strong></td><td class="num"><strong>${formatIDR(t.left)}</strong></td></tr>
    </table>
  </section>`;
}

export function viewPlanner(state) {
  const spent = spentByCategory(state.transactions);
  const t = totals(state.transactions);
  const groceries = CATEGORIES.find((c) => c.id === 'groceries');
  const gOver = spent.get('groceries') - groceries.budget;
  const diningLeft = CATEGORIES.find((c) => c.id === 'dining').budget - spent.get('dining');
  return `
  <h1 class="page">The November plan</h1>
  <p class="lede">Ten envelopes, planned before the month began: ${formatIDR(t.planned)} of spending against ${formatIDR(t.income)} of income. The bars below are live — they move with the ledger.</p>

  ${gOver > 0 ? `<div class="tip"><strong>One envelope is over:</strong> Groceries ran ${formatIDR(gOver)} past plan after the rice stock-up on 16 Nov. Dining Out still holds ${formatIDR(diningLeft)} unspent — the family's rule is to cover the overage from there, not from savings.</div>` : ''}

  <section class="card">
    ${CATEGORIES.map((c) => barRow(c, spent.get(c.id))).join('')}
  </section>

  <div class="grid two">
    <section class="card">
      <h2>How the plan is built</h2>
      <p>The rent is fixed and leaves first. Savings are treated as a bill, not a leftover — Rp 1.500.000 moves out on payday week, split between the savings account and the emergency fund. What remains is shared between the weekly envelopes: groceries, transport, dining and the small things.</p>
      <p>Anything unspent at month's end rolls into the emergency fund, which now stands at three months of expenses.</p>
    </section>
    <section class="card">
      <h2>Plan vs. reality</h2>
      <table>
        <tr><th></th><th class="num">Planned</th><th class="num">Actual</th></tr>
        <tr><td>Income</td><td class="num">${formatIDR(t.income)}</td><td class="num">${formatIDR(t.income)}</td></tr>
        <tr><td>Spending</td><td class="num">${formatIDR(t.planned)}</td><td class="num">${formatIDR(t.spent)}</td></tr>
        <tr><td><strong>Kept</strong></td><td class="num"><strong>${formatIDR(t.income - t.planned)}</strong></td><td class="num"><strong>${formatIDR(t.left)}</strong></td></tr>
      </table>
      <p class="note" style="color:var(--dim);font-size:13.5px">Four days early, the family is ahead of plan — the December school fees are already covered by what's left.</p>
    </section>
  </div>`;
}

export function viewBills(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const dueTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) => `
    <div class="bill ${b.paid ? 'paid' : ''}">
      <span class="when">${prettyDate(b.due).replace(' 2026', '')}</span>
      <span class="what">${b.text} ${!b.paid && b.due <= '2026-11-28' ? '<span class="due-soon">· due soon</span>' : ''}</span>
      <span class="amt">${formatIDR(b.amount)}</span>
      <button class="ghost" data-action="toggle-bill" data-id="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>
    </div>`;
  return `
  <h1 class="page">Bills & due dates</h1>
  <p class="lede">The fixed dates the month turns on. ${unpaid.length} bills still to pay, totalling ${formatIDR(dueTotal)} — the money left this month (${formatIDR(totals(state.transactions).left)}) covers them with room to spare.</p>

  <section class="card">
    <h2>Coming up</h2>
    ${unpaid.length ? unpaid.map(row).join('') : '<p class="empty">Nothing outstanding — every bill is settled.</p>'}
  </section>
  <section class="card">
    <h2>Settled</h2>
    ${paid.length ? paid.map(row).join('') : '<p class="empty">Nothing marked paid yet.</p>'}
  </section>
  <p class="note" style="color:var(--dim);font-size:13.5px">Marking a bill paid here only updates this page's list — the ledger entry appears when the money actually moves.</p>`;
}

export { BILLS };
