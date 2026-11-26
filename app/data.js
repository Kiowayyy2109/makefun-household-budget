// Keluarga Wijaya — the household's November 2026 ledger. This file is the single source of truth: every
// total on the site is computed from these transactions, so the dashboard, the planner and the ledger can
// never disagree with each other. Amounts are Indonesian rupiah, whole numbers.

export const HOUSEHOLD = {
  name: 'Keluarga Wijaya',
  members: 'Bima (father) · Sari (mother) · Nadia (12) · Bima Jr. (8)',
  monthLabel: 'November 2026',
  today: '2026-11-26',
};

export const CATEGORIES = [
  { id: 'rent', label: 'Rent & Home', budget: 3000000, color: '#8a5a44' },
  { id: 'groceries', label: 'Groceries', budget: 2400000, color: '#2e7d4f' },
  { id: 'transport', label: 'Transport', budget: 900000, color: '#3f6fb5' },
  { id: 'school', label: 'School', budget: 1250000, color: '#7a4fa3' },
  { id: 'utilities', label: 'Utilities & Internet', budget: 850000, color: '#c08a1e' },
  { id: 'dining', label: 'Dining Out', budget: 800000, color: '#c2543a' },
  { id: 'health', label: 'Health', budget: 600000, color: '#2a9d8f' },
  { id: 'savings', label: 'Savings & Emergency', budget: 1500000, color: '#1f6f43' },
  { id: 'fun', label: 'Entertainment', budget: 500000, color: '#b5447c' },
  { id: 'other', label: 'Other', budget: 400000, color: '#66707a' },
];

export const TRANSACTIONS = [
  { date: '2026-11-01', text: 'House rent — November', category: 'rent', amount: -3000000 },
  { date: '2026-11-02', text: 'Weekly groceries — Pasar Senen', category: 'groceries', amount: -612000 },
  { date: '2026-11-03', text: 'Petrol — Pertalite', category: 'transport', amount: -150000 },
  { date: '2026-11-04', text: 'School fees — Nadia, November', category: 'school', amount: -850000 },
  { date: '2026-11-05', text: 'Salary — Bima', category: 'income', amount: 10000000 },
  { date: '2026-11-05', text: 'Savings deposit — BCA', category: 'savings', amount: -1000000 },
  { date: '2026-11-06', text: 'Electricity token', category: 'utilities', amount: -200000 },
  { date: '2026-11-07', text: 'Mobile credit & data', category: 'other', amount: -100000 },
  { date: '2026-11-08', text: 'Family dinner — Sate Khas Senayan', category: 'dining', amount: -286000 },
  { date: '2026-11-09', text: 'Weekly groceries — Pasar Senen', category: 'groceries', amount: -588500 },
  { date: '2026-11-10', text: 'Petrol + tolls', category: 'transport', amount: -185000 },
  { date: '2026-11-11', text: 'Pharmacy — vitamins & flu medicine', category: 'health', amount: -164000 },
  { date: '2026-11-12', text: 'Side business income — Sari', category: 'income', amount: 2500000 },
  { date: '2026-11-14', text: 'Family streaming subscription', category: 'fun', amount: -89000 },
  { date: '2026-11-15', text: 'Coffee & snacks for the kids', category: 'dining', amount: -92000 },
  { date: '2026-11-16', text: 'Weekly groceries + 10 kg rice stock', category: 'groceries', amount: -645000 },
  { date: '2026-11-17', text: 'Motorbike light service', category: 'transport', amount: -220000 },
  { date: '2026-11-18', text: 'Books & stationery — Bima Jr.', category: 'school', amount: -176000 },
  { date: '2026-11-19', text: 'Household cleaning supplies', category: 'other', amount: -87500 },
  { date: '2026-11-20', text: 'Water bill — PDAM', category: 'utilities', amount: -118000 },
  { date: '2026-11-20', text: 'Emergency fund deposit', category: 'savings', amount: -500000 },
  { date: '2026-11-22', text: 'Meatballs & iced tea — small treat', category: 'dining', amount: -118000 },
  { date: '2026-11-23', text: 'Weekly groceries — Pasar Senen', category: 'groceries', amount: -571000 },
  { date: '2026-11-23', text: 'Cinema tickets — the three of us', category: 'fun', amount: -150000 },
  { date: '2026-11-24', text: 'Petrol — Pertalite', category: 'transport', amount: -150000 },
  { date: '2026-11-25', text: 'Dentist check-up — Nadia', category: 'health', amount: -250000 },
];

export const BILLS = [
  { id: 'b1', text: 'Water bill — PDAM', due: '2026-11-20', amount: 118000, paid: true },
  { id: 'b2', text: 'Internet — IndiHome', due: '2026-11-27', amount: 315000, paid: false },
  { id: 'b3', text: 'Motorbike instalment', due: '2026-11-28', amount: 725000, paid: false },
  { id: 'b4', text: 'Electricity token top-up', due: '2026-11-30', amount: 200000, paid: false },
  { id: 'b5', text: 'Health insurance premium', due: '2026-12-02', amount: 350000, paid: false },
  { id: 'b6', text: 'School fees — Nadia, December', due: '2026-12-05', amount: 850000, paid: false },
];

// Six months of family cash flow (rupiah millions), for the dashboard trend chart.
export const TREND = [
  { month: 'Jun', income: 11.8, spent: 10.9 },
  { month: 'Jul', income: 12.1, spent: 11.4 },
  { month: 'Aug', income: 12.0, spent: 10.6 },
  { month: 'Sep', income: 12.3, spent: 11.1 },
  { month: 'Oct', income: 12.2, spent: 10.8 },
  { month: 'Nov', income: 12.5, spent: 10.302 },
];

export function formatIDR(n) {
  const sign = n < 0 ? '−Rp ' : 'Rp ';
  return sign + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatShort(n) {
  if (Math.abs(n) >= 1000000) return 'Rp ' + (n / 1000000).toFixed(2).replace('.', ',') + ' jt';
  return formatIDR(n);
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: 'Income', color: '#1f6f43' };
}

export function spentByCategory(transactions) {
  const sums = new Map(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of transactions) {
    if (t.amount < 0 && sums.has(t.category)) sums.set(t.category, sums.get(t.category) - t.amount);
  }
  return sums;
}

export function totals(transactions) {
  let income = 0;
  let spent = 0;
  for (const t of transactions) {
    if (t.amount >= 0) income += t.amount;
    else spent -= t.amount;
  }
  const planned = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  return { income, spent, left: income - spent, planned };
}

export function prettyDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
