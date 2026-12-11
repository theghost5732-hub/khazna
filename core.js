/* خزنة — core logic. Pure functions, no DOM. Shared by app.js and the tests. */

export const WEEK_START = 6; /* Saturday */

export const WEEKDAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
export const WEEKDAYS_SHORT = ['حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'];
export const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
export const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const WEEKDAYS_EN_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MONTHS_EN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const AR = '٠١٢٣٤٥٦٧٨٩';
const FA = '۰۱۲۳۴۵۶۷۸۹';

export function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/* ---------- text and numbers ---------- */

export function normalizeDigits(input) {
  return String(input == null ? '' : input)
    .replace(/[٠-٩]/g, (c) => String(AR.indexOf(c)))
    .replace(/[۰-۹]/g, (c) => String(FA.indexOf(c)))
    .replace(/\u066B/g, '.')
    .replace(/\u066C/g, ',');
}

const CURRENCY = new Set(['جنيه', 'جنيها', 'جنيهاً', 'جنيهات', 'ج', 'جم', 'ج.م', 'egp', 'le', 'l.e', 'ريال', 'دولار', 'قرش']);
const VERBS = ['صرفت', 'دفعت', 'اشتريت', 'جالي', 'قبضت', 'استلمت', 'حطيت', 'واخد', 'خدت'];

function stripCurrency(label) {
  const words = label.split(/\s+/).filter(Boolean);
  const kept = words.filter((w) => !CURRENCY.has(w.replace(/[.,،]/g, '').toLowerCase()));
  return kept.join(' ');
}

export function cleanLabel(raw) {
  let label = String(raw == null ? '' : raw).replace(/[\u00A0\u200f\u200e]/g, ' ').replace(/\s+/g, ' ').trim();
  label = label.replace(/^[\s،,.:؛\-]+|[\s،,.:؛\-]+$/g, '');
  label = stripCurrency(label);
  const words = label.split(' ').filter(Boolean);
  if (words.length > 1 && VERBS.includes(words[0])) words.shift();
  return words.join(' ').slice(0, 40).trim();
}

export function parseAmount(input) {
  if (input == null) return null;
  let s = normalizeDigits(input).trim();
  s = s.replace(/[^\d.,]/g, '');
  if (!s) return null;
  const lastComma = s.lastIndexOf(',');
  if (lastComma > -1 && s.indexOf('.') === -1) {
    const tail = s.length - lastComma - 1;
    s = tail === 3 && s.replace(/,/g, '').length > 3 ? s.replace(/,/g, '') : s.replace(/,/g, '.');
  } else {
    s = s.replace(/,/g, '');
  }
  const parts = s.split('.');
  if (parts.length > 2) s = parts[0] + '.' + parts.slice(1).join('');
  const v = Number(s);
  if (!Number.isFinite(v) || v <= 0) return null;
  return round2(v);
}

/* One field, natural typing: "٢٠ طعمية", "سجاير ٥", "٥ جنيه سجاير". */
export function parseEntry(raw) {
  const s = normalizeDigits(raw).replace(/[\u00A0\u200f\u200e]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!s) return { amount: null, label: '' };
  const m = s.match(/\d[\d.,]*/);
  if (!m) return { amount: null, label: cleanLabel(s) };
  const amount = parseAmount(m[0]);
  const rest = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length);
  return { amount, label: cleanLabel(rest) };
}

/* Money is stored as an integer number of piastres. Nothing rounds in floats. */
/* A balance can be negative (an overdrawn account or a credit card), so the
   statement field needs a signed parse. Entry amounts stay strictly positive. */
export function parseSignedAmount(input) {
  if (input == null) return null;
  const raw = normalizeDigits(input).trim();
  if (!raw) return null;
  const negative = /^[-\u2212]/.test(raw);
  const digits = raw.replace(/[-\u2212]/g, '');
  if (!/\d/.test(digits)) return null;
  const abs = parseAmount(digits);
  if (abs == null) {
    const zeros = digits.replace(/[^\d]/g, '');
    if (!zeros || /^0+$/.test(zeros)) return 0;
    return null;
  }
  return negative ? -abs : abs;
}

export function toMinor(major) {
  return Math.round((Number(major) || 0) * 100);
}

export function toMajor(minor) {
  return (Number(minor) || 0) / 100;
}

export function formatMinor(minor, digits = 'ar') {
  return formatMoney(toMajor(minor), digits);
}

export function parseMinor(input) {
  const v = parseAmount(input);
  return v == null ? null : Math.round(v * 100);
}

export function formatMoney(value, digits = 'ar') {
  const n = Number(value) || 0;
  const v = Math.abs(n) < 0.005 ? 0 : Math.abs(n);
  const locale = digits === 'latin' ? 'en-EG' : 'ar-EG';
  const text = new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(v);
  return n < -0.005 ? `\u2212${text}` : text;
}

export function formatCompact(value, digits = 'ar') {
  const v = Math.abs(value);
  const locale = digits === 'latin' ? 'en-EG' : 'ar-EG';
  if (v >= 1000000) return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value / 1000000) + 'م';
  if (v >= 1000) return new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value / 1000) + 'أ';
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value);
}

export function formatTime(ts, digits = 'ar', lang = 'ar') {
  const d = new Date(ts);
  let h = d.getHours();
  const m = d.getMinutes();
  const suffix = lang === 'en' ? (h < 12 ? 'AM' : 'PM') : h < 12 ? 'ص' : 'م';
  h = h % 12 || 12;
  const mm = String(m).padStart(2, '0');
  const hh = digits === 'latin' ? String(h) : String(h).replace(/\d/g, (c) => AR[Number(c)]);
  const mmA = digits === 'latin' ? mm : mm.replace(/\d/g, (c) => AR[Number(c)]);
  return `${hh}:${mmA} ${suffix}`;
}

/* ---------- periods ---------- */

export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function startOfWeek(date, weekStart = WEEK_START) {
  const d = startOfDay(date);
  const diff = (d.getDay() - weekStart + 7) % 7;
  d.setDate(d.getDate() - diff);
  return d;
}

export function startOfMonth(date) {
  const d = startOfDay(date);
  d.setDate(1);
  return d;
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export function addMonths(date, n) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + n);
  return d;
}

export function rangeFor(period, now = new Date(), weekStart = WEEK_START) {
  if (period === 'week') {
    const start = startOfWeek(now, weekStart);
    return { start, end: addDays(start, 7) };
  }
  if (period === 'month') {
    const start = startOfMonth(now);
    return { start, end: addMonths(start, 1) };
  }
  const start = startOfDay(now);
  return { start, end: addDays(start, 1) };
}

export function previousRange(period, now = new Date(), weekStart = WEEK_START) {
  if (period === 'week') {
    const start = addDays(startOfWeek(now, weekStart), -7);
    return { start, end: addDays(start, 7) };
  }
  if (period === 'month') {
    const start = addMonths(startOfMonth(now), -1);
    return { start, end: addMonths(start, 1) };
  }
  const start = addDays(startOfDay(now), -1);
  return { start, end: addDays(start, 1) };
}

export function inRange(ts, range) {
  const t = new Date(ts).getTime();
  return t >= range.start.getTime() && t < range.end.getTime();
}

export function summarize(entries, range) {
  let out = 0;
  let income = 0;
  let count = 0;
  for (const e of entries) {
    if (!inRange(e.ts, range)) continue;
    if (e.type === 'transfer') continue; /* moving money is not spending */
    count += 1;
    if (e.type === 'in') income += Math.round(Number(e.amount) || 0);
    else out += Math.round(Number(e.amount) || 0);
  }
  return { out, income, net: income - out, count };
}

/* Balance per account: opening + income - expense + transfers in - transfers out. */
export function accountBalances(accounts, entries) {
  const map = new Map();
  for (const a of accounts) map.set(a.id, Math.round(Number(a.opening) || 0));
  for (const e of entries) {
    const amount = Math.round(Number(e.amount) || 0);
    if (e.type === 'transfer') {
      if (map.has(e.from)) map.set(e.from, map.get(e.from) - amount);
      if (map.has(e.to)) map.set(e.to, map.get(e.to) + amount);
      continue;
    }
    if (!map.has(e.account)) continue;
    map.set(e.account, map.get(e.account) + (e.type === 'in' ? amount : -amount));
  }
  return accounts.map((a) => ({ id: a.id, name: a.name, balance: map.get(a.id) || 0 }));
}

export function totalBalance(accounts, entries) {
  return accountBalances(accounts, entries).reduce((sum, a) => sum + a.balance, 0);
}

export function budgetState(spent, budget) {
  const b = Math.round(Number(budget) || 0);
  if (!b) return { budget: 0, remaining: 0, pct: 0, over: 0 };
  const remaining = b - spent;
  return {
    budget: b,
    remaining,
    pct: Math.min(100, Math.round((spent / b) * 100)),
    over: remaining < 0 ? -remaining : 0,
  };
}

export function dayKey(ts) {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function groupByDay(entries) {
  const map = new Map();
  for (const e of entries) {
    const k = dayKey(e.ts);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(e);
  }
  return [...map.entries()]
    .map(([key, items]) => {
      const sorted = items.slice().sort((a, b) => new Date(b.ts) - new Date(a.ts));
      let out = 0;
      let income = 0;
      for (const it of sorted) {
        if (it.type === 'transfer') continue;
        if (it.type === 'in') income += Math.round(Number(it.amount) || 0);
        else out += Math.round(Number(it.amount) || 0);
      }
      return { key, items: sorted, out, income, ts: new Date(sorted[0].ts).getTime() };
    })
    .sort((a, b) => b.ts - a.ts);
}

export function buckets(entries, period, now = new Date(), weekStart = WEEK_START, lang = 'ar') {
  const out = [];
  const n = period === 'day' ? 7 : period === 'week' ? 6 : 6;
  for (let i = n - 1; i >= 0; i -= 1) {
    let anchor;
    if (period === 'day') anchor = addDays(now, -i);
    else if (period === 'week') anchor = addDays(startOfWeek(now, weekStart), -7 * i);
    else anchor = addMonths(startOfMonth(now), -i);
    const range = rangeFor(period, anchor, weekStart);
    const sum = summarize(entries, range);
    let label;
    if (period === 'day') label = lang === 'en' ? WEEKDAYS_EN_SHORT[range.start.getDay()] : WEEKDAYS_SHORT[range.start.getDay()];
    else if (period === 'week') label = `${range.start.getDate()}/${range.start.getMonth() + 1}`;
    else label = lang === 'en' ? MONTHS_EN_SHORT[range.start.getMonth()] : MONTHS[range.start.getMonth()].slice(0, 4);
    out.push({ label, out: sum.out, income: sum.income, net: sum.net, range });
  }
  return out;
}

/* Spending grouped by category. Entries with no category fall into one bucket. */
export function topCategories(entries, categories, range, limit = 4) {
  const nameOf = new Map(categories.map((c) => [c.id, c.name]));
  const map = new Map();
  let total = 0;
  for (const e of entries) {
    if (e.type !== 'out' || !inRange(e.ts, range)) continue;
    const amount = Math.round(Number(e.amount) || 0);
    total += amount;
    if (isSplit(e)) {
      for (const p of e.parts) {
        const partKey = p.cat && nameOf.has(p.cat) ? nameOf.get(p.cat) : null;
        map.set(partKey, (map.get(partKey) || 0) + p.amount);
      }
      continue;
    }
    const key = e.cat && nameOf.has(e.cat) ? nameOf.get(e.cat) : null;
    map.set(key, (map.get(key) || 0) + amount);
  }
  return [...map.entries()]
    .map(([name, amount]) => ({ name, amount, share: total ? amount / total : 0 }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function topLabels(entries, range, limit = 4) {
  const map = new Map();
  let total = 0;
  for (const e of entries) {
    if (e.type !== 'out' || !inRange(e.ts, range)) continue;
    const name = (e.label || 'بدون اسم').trim();
    map.set(name, (map.get(name) || 0) + Math.round(Number(e.amount) || 0));
    total += Math.round(Number(e.amount) || 0);
  }
  return [...map.entries()]
    .map(([name, amount]) => ({ name, amount, share: total ? amount / total : 0 }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

export function recentLabels(entries, limit = 6) {
  const seen = new Set();
  const out = [];
  const sorted = entries.slice().sort((a, b) => new Date(b.ts) - new Date(a.ts));
  for (const e of sorted) {
    const label = (e.label || '').trim();
    if (!label || seen.has(label)) continue;
    seen.add(label);
    out.push(label);
    if (out.length >= limit) break;
  }
  return out;
}

/* Days elapsed in the current month, and days in it. */
export function monthProgress(now = new Date()) {
  const start = startOfMonth(now);
  const next = addMonths(start, 1);
  const daysInMonth = Math.round((next - start) / 86400000);
  const elapsed = Math.min(daysInMonth, Math.floor((startOfDay(now) - start) / 86400000) + 1);
  return { elapsed, daysInMonth };
}

/* How much can still be spent per remaining day of the month. */
export function safeToSpend(monthBudget, monthSpent, now = new Date()) {
  const budget = Math.round(Number(monthBudget) || 0);
  if (!budget) return null;
  const { elapsed, daysInMonth } = monthProgress(now);
  const left = Math.max(1, daysInMonth - elapsed + 1);
  const remaining = budget - Math.round(Number(monthSpent) || 0);
  return { perDay: Math.max(0, Math.round(remaining / left)), left, remaining };
}

/* Consecutive days with at least one entry, counting back from today (or yesterday). */
export function loggingStreak(entries, now = new Date()) {
  if (!entries.length) return 0;
  const days = new Set(entries.map((e) => dayKey(e.ts)));
  let streak = 0;
  let cursor = startOfDay(now);
  if (!days.has(dayKey(cursor))) cursor = addDays(cursor, -1);
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/* Current period against the one before it. */
export function comparePeriods(entries, period, now = new Date()) {
  const cur = summarize(entries, rangeFor(period, now));
  const prev = summarize(entries, previousRange(period, now));
  const delta = cur.out - prev.out;
  return {
    current: cur.out,
    previous: prev.out,
    delta,
    pct: prev.out > 0 ? Math.round((delta / prev.out) * 100) : null,
  };
}

export function monthProjection(entries, now = new Date()) {
  const range = rangeFor('month', now);
  const spent = summarize(entries, range).out;
  const { elapsed, daysInMonth } = monthProgress(now);
  const pace = elapsed ? Math.round(spent / elapsed) : 0;
  return { spent, pace, projected: Math.round(spent / elapsed * daysInMonth) || 0, elapsed, daysInMonth };
}

/* ---------- state ---------- */

export const STORAGE_MODES = ['persisted', 'best-effort', 'unknown'];

export const STATE_VERSION = 4;

export const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'أكل وشرب' },
  { id: 'transport', name: 'مواصلات' },
  { id: 'bills', name: 'فواتير' },
  { id: 'home', name: 'بيت' },
  { id: 'health', name: 'صحة' },
  { id: 'fun', name: 'ترفيه' },
  { id: 'study', name: 'تعليم' },
  { id: 'work', name: 'شغل' },
  { id: 'other', name: 'أخرى' },
];
export const DEFAULT_ACCOUNTS = [{ id: 'cash', name: 'كاش' }];

export function defaultState() {
  return {
    v: STATE_VERSION,
    entries: [],
    accounts: DEFAULT_ACCOUNTS.map((a) => ({ ...a })),
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    tags: [],
    recurring: [],
    reconciliations: [],
    closes: [],
    catBudgets: [],
    budgets: { day: 0, week: 0, month: 0 },
    prefs: { digits: 'ar', lang: 'ar', account: 'cash' },
  };
}

/* ---------- splits ---------- */
/* A split entry keeps one total and a set of parts. The parts must add up to the
   total exactly; anything that does not is dropped, never rounded. */
export const MAX_PARTS = 8;

export function partsTotal(parts) {
  if (!Array.isArray(parts)) return 0;
  return parts.reduce((sum, p) => sum + Math.round(Number(p && p.amount) || 0), 0);
}

export function sanitizeParts(raw, amount) {
  if (!Array.isArray(raw) || raw.length < 2 || raw.length > MAX_PARTS) return null;
  const total = Math.round(Number(amount));
  if (!Number.isFinite(total) || total <= 0) return null;
  const parts = [];
  for (const p of raw) {
    if (!p || typeof p !== 'object') return null;
    const value = Math.round(Number(p.amount));
    if (!Number.isFinite(value) || value <= 0) return null;
    parts.push({ cat: p.cat ? String(p.cat) : '', amount: value });
  }
  if (parts.length < 2) return null;
  if (partsTotal(parts) !== total) return null;
  return parts;
}

export function splitRemainder(amount, parts) {
  return Math.round(Number(amount) || 0) - partsTotal(parts);
}

export function isSplit(entry) {
  return !!(entry && Array.isArray(entry.parts) && entry.parts.length > 1);
}

/* ---------- tags ---------- */
export const MAX_TAGS = 40;
export const MAX_TAGS_PER_ENTRY = 6;
export const MAX_TAG_LEN = 18;

export function cleanTagName(raw) {
  return String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim().slice(0, MAX_TAG_LEN);
}

export function sanitizeTags(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const t of raw) {
    if (!t || typeof t !== 'object') continue;
    const name = cleanTagName(t.name);
    if (!name) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: String(t.id || key), name });
    if (out.length >= MAX_TAGS) break;
  }
  return out;
}

export function entryTagIds(raw, tagIds) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const id of raw) {
    const key = String(id == null ? '' : id);
    if (!key || out.includes(key)) continue;
    if (tagIds && !tagIds.has(key)) continue;
    out.push(key);
    if (out.length >= MAX_TAGS_PER_ENTRY) break;
  }
  return out;
}

export function tagNameOf(tags, id) {
  const found = (tags || []).find((t) => t.id === id);
  return found ? found.name : '';
}

export function sanitizeEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const amount = Math.round(Number(raw.amount));
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const ts = new Date(raw.ts).getTime();
  const type = raw.type === 'in' || raw.type === 'transfer' ? raw.type : 'out';
  const entry = {
    id: String(raw.id || ''),
    type,
    amount,
    label: cleanLabel(raw.label),
    ts: Number.isFinite(ts) ? ts : Date.now(),
  };
  if (type === 'transfer') {
    entry.from = String(raw.from || 'cash');
    entry.to = String(raw.to || 'cash');
    if (entry.from === entry.to) return null;
  } else {
    entry.account = String(raw.account || 'cash');
    if (raw.cat) entry.cat = String(raw.cat);
    const parts = sanitizeParts(raw.parts, amount);
    if (parts) entry.parts = parts;
  }
  if (raw.cleared === true) entry.cleared = true;
  if (Array.isArray(raw.tags) && raw.tags.length) entry.tags = raw.tags.map((x) => String(x));
  return entry;
}

/* v1 stored whole pounds. v2 stores integer piastres and adds accounts. */
export function migrateState(raw) {
  if (!raw || typeof raw !== 'object') return defaultState();
  const isV1 = !(Number(raw.v) >= 2);
  const entries = Array.isArray(raw.entries) ? raw.entries : [];
  const scaled = isV1
    ? entries.map((e) => ({ ...e, amount: Math.round((Number(e.amount) || 0) * 100) }))
    : entries;
  const b = raw.budgets && typeof raw.budgets === 'object' ? raw.budgets : {};
  const num = (v) => {
    const n = Math.round(Number(v) || 0);
    if (n <= 0) return 0;
    return isV1 ? Math.round(n * 100) : n;
  };
  const rawAccounts = Array.isArray(raw.accounts) ? raw.accounts : null;
  const accounts = rawAccounts && rawAccounts.length
    ? rawAccounts.map(sanitizeAccount).filter(Boolean)
    : DEFAULT_ACCOUNTS.map((a) => sanitizeAccount(a));
  if (!accounts.length) accounts.push(sanitizeAccount(DEFAULT_ACCOUNTS[0]));
  if (!accounts.some((a) => a.kind !== 'goal')) accounts.unshift(sanitizeAccount(DEFAULT_ACCOUNTS[0]));
  const rawCats = Array.isArray(raw.categories) ? raw.categories : null;
  const categories = rawCats && rawCats.length
    ? rawCats.filter((c) => c && c.id).map((c) => ({ id: String(c.id), name: String(c.name || c.id).slice(0, 24) }))
    : DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  if (!categories.length) categories.push({ ...DEFAULT_CATEGORIES[DEFAULT_CATEGORIES.length - 1] });
  const reconciliations = (Array.isArray(raw.reconciliations) ? raw.reconciliations : [])
    .map(sanitizeReconciliation)
    .filter(Boolean);
  const closes = (Array.isArray(raw.closes) ? raw.closes : []).map(sanitizeClose).filter(Boolean);
  const tags = sanitizeTags(raw.tags);
  const tagIds = new Set(tags.map((t) => t.id));
  const catIds = new Set(categories.map((c) => c.id));
  const recurring = (Array.isArray(raw.recurring) ? raw.recurring : [])
    .map(sanitizeRule)
    .filter(Boolean)
    .map((r) => {
      if (r.cat && !catIds.has(r.cat)) delete r.cat;
      if (!accounts.some((a) => a.id === r.account)) r.account = accounts[0].id;
      return r;
    });
  const prefs = raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {};
  const spendable = accounts.filter((a) => a.kind !== 'goal');
  const activeAccount = spendable.some((a) => a.id === prefs.account)
    ? prefs.account
    : (spendable[0] || accounts[0]).id;
  const cleanEntries = scaled
    .map(sanitizeEntry)
    .filter(Boolean)
    .map((e) => {
      if (e.cat && !catIds.has(e.cat)) delete e.cat;
      if (e.parts) e.parts = e.parts.map((p) => ({ cat: catIds.has(p.cat) ? p.cat : '', amount: p.amount }));
      const ids = entryTagIds(e.tags, tagIds);
      if (ids.length) e.tags = ids;
      else delete e.tags;
      return e;
    })
    .sort((x, y) => y.ts - x.ts);
  return {
    v: STATE_VERSION,
    entries: cleanEntries,
    tags,
    recurring,
    reconciliations,
    closes,
    accounts,
    categories,
    catBudgets: sanitizeCatBudgets(raw.catBudgets, catIds),
    budgets: { day: num(b.day), week: num(b.week), month: num(b.month) },
    prefs: {
      digits: prefs.digits === 'latin' ? 'latin' : 'ar',
      lang: prefs.lang === 'en' ? 'en' : 'ar',
      account: activeAccount,
      cat: categories.some((c) => c.id === prefs.cat) ? prefs.cat : '',
      storage: STORAGE_MODES.includes(prefs.storage) ? prefs.storage : '',
      storageCtx: prefs.storageCtx === 'standalone' || prefs.storageCtx === 'browser' ? prefs.storageCtx : '',
    },
  };
}

export function sanitizeState(raw) {
  return migrateState(raw);
}

/* ---------- backup file ---------- */

export const EXPORT_KIND = 'khazna-backup';

/* Self-describing envelope: the reader never has to guess which shape it is. */
export function buildBackup(state, now = Date.now()) {
  return {
    kind: EXPORT_KIND,
    version: STATE_VERSION,
    app: 'khazna',
    exportedAt: new Date(now).toISOString(),
    state,
  };
}

/* Read any backup or bare state and either return clean state or say why it failed. */
export function readBackup(raw) {
  if (raw == null) return { ok: false, reason: 'empty' };
  if (typeof raw === 'string') {
    try {
      raw = JSON.parse(raw);
    } catch (err) {
      return { ok: false, reason: 'not-json' };
    }
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, reason: 'not-object' };

  let payload = raw;
  if (raw.state && typeof raw.state === 'object') {
    if (raw.kind && raw.kind !== EXPORT_KIND) return { ok: false, reason: 'not-khazna' };
    payload = raw.state;
  }
  const declared = Number(payload.v != null ? payload.v : raw.version);
  if (Number.isFinite(declared) && declared > STATE_VERSION) return { ok: false, reason: 'newer-version' };
  if (!Array.isArray(payload.entries)) return { ok: false, reason: 'no-entries' };
  if (payload.accounts != null && !Array.isArray(payload.accounts)) return { ok: false, reason: 'bad-accounts' };

  const total = payload.entries.length;
  const state = migrateState(payload);
  const kept = state.entries.length;
  if (total > 0 && kept === 0) return { ok: false, reason: 'all-entries-invalid' };
  return { ok: true, state, dropped: total - kept, total, fromVersion: Number.isFinite(declared) ? declared : 1 };
}

/* ---------- recurring rules ---------- */
export const EVERY = ['day', 'week', 'month'];
export const DUE_SOON_DAYS = 7;

export function sanitizeRule(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const amount = Math.round(Number(raw.amount));
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const type = raw.type === 'in' ? 'in' : 'out';
  const every = EVERY.includes(raw.every) ? raw.every : 'month';
  const next = new Date(raw.nextDue).getTime();
  const name = cleanLabel(raw.name);
  const rule = {
    id: String(raw.id || ''),
    name: name || (type === 'in' ? 'دخل' : 'مصروف'),
    amount,
    type,
    every,
    account: String(raw.account || 'cash'),
    nextDue: Number.isFinite(next) ? next : Date.now(),
    anchor: Math.min(31, Math.max(1, Math.round(Number(raw.anchor) || new Date(Number.isFinite(next) ? next : Date.now()).getDate()))),
    active: raw.active !== false,
  };
  if (type === 'out' && raw.cat) rule.cat = String(raw.cat);
  return rule;
}

/* One period later. Monthly rules keep their anchor day (the 31st stays the 31st),
   clamped only for months that are shorter. */
export function addPeriod(ts, every, anchorDay) {
  const d = new Date(ts);
  if (every === 'day') return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, d.getHours(), d.getMinutes()).getTime();
  if (every === 'week') return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7, d.getHours(), d.getMinutes()).getTime();
  const anchor = Math.min(31, Math.max(1, Math.round(Number(anchorDay) || d.getDate())));
  const next = new Date(d.getFullYear(), d.getMonth() + 1, 1, d.getHours(), d.getMinutes());
  const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(anchor, lastDay));
  return next.getTime();
}

/* The next occurrence strictly after `now`. Advances from the rule's own due date,
   so a late posting never shifts the schedule. */
export function advanceDue(rule, now = Date.now()) {
  let due = Math.round(Number(rule && rule.nextDue) || 0);
  if (!due) return now;
  let guard = 0;
  while (due <= now && guard < 600) {
    due = addPeriod(due, rule.every, rule.anchor);
    guard += 1;
  }
  return due;
}

export function daysUntil(ts, now = Date.now()) {
  const a = startOfDay(new Date(ts)).getTime();
  const b = startOfDay(new Date(now)).getTime();
  return Math.round((a - b) / 86400000);
}

/* Rules already due plus the ones coming up inside the window, soonest first. */
export function dueWithin(rules, now = Date.now(), days = DUE_SOON_DAYS) {
  const end = now + days * 86400000;
  return (rules || [])
    .filter((r) => r && r.active !== false && Number(r.nextDue) <= end)
    .sort((a, b) => a.nextDue - b.nextDue)
    .map((r) => ({ ...r, overdue: Number(r.nextDue) <= now, inDays: daysUntil(r.nextDue, now) }));
}

export function monthlyLoad(rules) {
  return (rules || []).filter((r) => r && r.active !== false && r.type === 'out').reduce((sum, r) => {
    const per = r.every === 'day' ? 30 : r.every === 'week' ? 4.345 : 1;
    return sum + Math.round(r.amount * per);
  }, 0);
}

/* ---------- reconciliation ---------- */
/* Cleared means "the bank shows this too". A balance only counts cleared money. */
export function clearedBalance(account, entries) {
  const opening = Math.round(Number(account && account.opening) || 0);
  let balance = opening;
  for (const e of entries || []) {
    const amount = Math.round(Number(e.amount) || 0);
    if (!e.cleared) continue;
    if (e.type === 'in' && e.account === account.id) balance += amount;
    else if (e.type === 'out' && e.account === account.id) balance -= amount;
    else if (e.type === 'transfer') {
      if (e.to === account.id) balance += amount;
      if (e.from === account.id) balance -= amount;
    }
  }
  return balance;
}

export function unclearedEntries(accountId, entries) {
  return (entries || [])
    .filter((e) => {
      if (e.cleared) return false;
      if (e.type === 'transfer') return e.from === accountId || e.to === accountId;
      return e.account === accountId;
    })
    .sort((a, b) => b.ts - a.ts);
}

/* What a statement balance would leave unexplained. Positive = money missing. */
export function reconcileGap(account, entries, statementMinor) {
  const cleared = clearedBalance(account, entries);
  const statement = Math.round(Number(statementMinor) || 0);
  return { cleared, statement, gap: statement - cleared, open: unclearedEntries(account.id, entries).length };
}

export function sanitizeReconciliation(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const statement = Math.round(Number(raw.statement));
  const cleared = Math.round(Number(raw.cleared));
  if (!Number.isFinite(statement) || !Number.isFinite(cleared)) return null;
  const ts = new Date(raw.ts).getTime();
  return {
    id: String(raw.id || ''),
    account: String(raw.account || 'cash'),
    ts: Number.isFinite(ts) ? ts : Date.now(),
    statement,
    cleared,
    gap: statement - cleared,
  };
}

/* ---------- month close ---------- */
export function monthKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthTotals(entries, year, month) {
  let out = 0;
  let income = 0;
  let count = 0;
  for (const e of entries || []) {
    const d = new Date(e.ts);
    if (d.getFullYear() !== year || d.getMonth() !== month) continue;
    count += 1;
    if (e.type === 'out') out += Math.round(Number(e.amount) || 0);
    else if (e.type === 'in') income += Math.round(Number(e.amount) || 0);
  }
  return { out, in: income, net: income - out, count };
}

export function sanitizeClose(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const month = String(raw.month || '');
  if (!/^\d{4}-\d{2}$/.test(month)) return null;
  const at = new Date(raw.at).getTime();
  return {
    id: String(raw.id || ''),
    month,
    out: Math.max(0, Math.round(Number(raw.out) || 0)),
    in: Math.max(0, Math.round(Number(raw.in) || 0)),
    net: Math.round(Number(raw.net) || 0),
    at: Number.isFinite(at) ? at : Date.now(),
  };
}

/* Plain CSV a spreadsheet or a bank import can read. Amounts in pounds, two decimals. */
export function buildCsv(state) {
  const catName = new Map((state.categories || []).map((c) => [c.id, c.name]));
  const tagName = new Map((state.tags || []).map((t) => [t.id, t.name]));
  const acctName = new Map((state.accounts || []).map((a) => [a.id, a.name]));
  const rows = [['date', 'type', 'amount_egp', 'label', 'category', 'account', 'tags', 'cleared']];
  for (const e of (state.entries || []).slice().sort((a, b) => a.ts - b.ts)) {
    const date = new Date(e.ts).toISOString().slice(0, 10);
    const account = e.type === 'transfer'
      ? `${acctName.get(e.from) || e.from}>${acctName.get(e.to) || e.to}`
      : (acctName.get(e.account) || e.account || '');
    const tags = (e.tags || []).map((id) => tagName.get(id)).filter(Boolean).join(' ');
    rows.push([
      date,
      e.type,
      (Math.round(Number(e.amount) || 0) / 100).toFixed(2),
      e.label || '',
      e.cat ? (catName.get(e.cat) || e.cat) : '',
      account,
      tags,
      e.cleared ? 'yes' : 'no',
    ]);
  }
  return rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
}

/* ---------- accounts and savings goals ---------- */
/* A goal is an account you move money into. That keeps every balance honest:
   moving money into a goal is a transfer, never an expense, and the goal's
   balance is what you have actually put aside. */
export const MAX_GOALS = 20;

export function sanitizeAccount(raw) {
  if (!raw || typeof raw !== 'object' || !raw.id) return null;
  const id = String(raw.id);
  const name = String(raw.name || id).slice(0, 24).trim();
  if (!name) return null;
  const kind = raw.kind === 'goal' ? 'goal' : 'regular';
  const account = { id, name, opening: Math.round(Number(raw.opening) || 0), kind };
  if (kind === 'goal') {
    const target = Math.round(Number(raw.target) || 0);
    if (target <= 0) return null; /* a goal with no target is not a goal */
    account.target = target;
  }
  return account;
}

export function spendableAccounts(accounts) {
  return (accounts || []).filter((a) => a && a.kind !== 'goal');
}

export function goalAccounts(accounts) {
  return (accounts || []).filter((a) => a && a.kind === 'goal');
}

export function goalProgress(accounts, entries) {
  const balances = new Map(accountBalances(accounts, entries).map((a) => [a.id, a.balance]));
  return goalAccounts(accounts).map((a) => {
    const target = Math.round(Number(a.target) || 0);
    const saved = Math.round(balances.get(a.id) || 0);
    const pct = target > 0 ? Math.max(0, Math.min(100, Math.round((saved / target) * 100))) : 0;
    return {
      id: a.id,
      name: a.name,
      target,
      saved,
      pct,
      remaining: Math.max(0, target - saved),
      done: target > 0 && saved >= target,
    };
  });
}

/* ---------- category budgets with rollover ---------- */
export const MAX_CAT_BUDGETS = 40;

export function monthRangeOf(key) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(key || ''));
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  if (!(y >= 1970 && y <= 2200) || mo < 0 || mo > 11) return null;
  const start = new Date(y, mo, 1);
  return { start, end: addMonths(start, 1) };
}

export function sanitizeCatBudget(raw, catIds) {
  if (!raw || typeof raw !== 'object') return null;
  const cat = String(raw.cat || '');
  if (!cat) return null;
  if (catIds && !catIds.has(cat)) return null;
  const amount = Math.round(Number(raw.amount) || 0);
  if (amount <= 0) return null;
  const start = monthRangeOf(raw.start) ? String(raw.start) : monthKey(Date.now());
  return { cat, amount, start, roll: raw.roll !== false };
}

export function sanitizeCatBudgets(raw, catIds) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const item of raw) {
    const b = sanitizeCatBudget(item, catIds);
    if (!b || seen.has(b.cat)) continue;
    seen.add(b.cat);
    out.push(b);
    if (out.length >= MAX_CAT_BUDGETS) break;
  }
  return out;
}

/* Spend per category inside a range. Splits are counted part by part, so a
   split never counts twice and never lands on the wrong category. */
export function spendByCategory(entries, range) {
  const map = new Map();
  for (const e of entries || []) {
    if (!e || e.type !== 'out' || !inRange(e.ts, range)) continue;
    if (isSplit(e)) {
      for (const p of e.parts) {
        const key = p.cat || '';
        map.set(key, (map.get(key) || 0) + Math.round(Number(p.amount) || 0));
      }
      continue;
    }
    const key = e.cat || '';
    map.set(key, (map.get(key) || 0) + Math.round(Number(e.amount) || 0));
  }
  return map;
}

/* What is left over from the months before this one. Overspending carries as a
   negative, so a blown month has to be paid back before the next one is free. */
export function carryInto(budget, entries, monthStart) {
  if (!budget || budget.roll === false) return 0;
  const from = monthRangeOf(budget.start);
  if (!from) return 0;
  let carry = 0;
  let cursor = from.start;
  const target = startOfMonth(monthStart);
  let guard = 0;
  while (cursor.getTime() < target.getTime() && guard < 240) {
    const range = { start: new Date(cursor), end: addMonths(cursor, 1) };
    const spent = spendByCategory(entries, range).get(budget.cat) || 0;
    carry += budget.amount - spent;
    cursor = addMonths(cursor, 1);
    guard += 1;
  }
  return carry;
}

export function catBudgetStates(catBudgets, entries, categories, now = new Date()) {
  const range = rangeFor('month', now);
  const spentMap = spendByCategory(entries, range);
  const nameOf = new Map((categories || []).map((c) => [c.id, c.name]));
  return (catBudgets || []).map((b) => {
    const carry = carryInto(b, entries, range.start);
    const available = b.amount + carry;
    const spent = spentMap.get(b.cat) || 0;
    const remaining = available - spent;
    return {
      cat: b.cat,
      name: nameOf.get(b.cat) || b.cat,
      amount: b.amount,
      carry,
      available,
      spent,
      remaining,
      pct: available > 0 ? Math.max(0, Math.min(100, Math.round((spent / available) * 100))) : 0,
      over: remaining < 0 ? -remaining : 0,
      roll: b.roll !== false,
    };
  });
}

/* ---------- statement import ---------- */
/* Offline only: the file never leaves the device, nothing is uploaded. */
export function detectDelimiter(text) {
  const line = String(text || '').split(/\r?\n/).find((l) => l.trim()) || '';
  const counts = [',', ';', '\t'].map((d) => [d, line.split(d).length - 1]);
  counts.sort((a, b) => b[1] - a[1]);
  return counts[0][1] > 0 ? counts[0][0] : ',';
}

export function parseCsv(text, delimiter) {
  const src = String(text || '').replace(/^\uFEFF/, '');
  const d = delimiter || detectDelimiter(src);
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i += 1; } else quoted = false;
      } else field += ch;
      continue;
    }
    if (ch === '"') { quoted = true; continue; }
    if (ch === d) { row.push(field); field = ''; continue; }
    if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; continue; }
    if (ch === '\r') continue;
    field += ch;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.map((r) => r.map((c) => c.trim())).filter((r) => r.some((c) => c !== ''));
}

/* Day-first is the default because that is how Egyptian statements read.
   A day above 12 settles the ambiguity the other way. */
export function parseStatementDate(raw) {
  const s = normalizeDigits(raw).replace(/[.\-\s]/g, '/').trim();
  if (!s) return null;
  let y;
  let mo;
  let day;
  let m = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(s);
  if (m) {
    y = Number(m[1]); mo = Number(m[2]); day = Number(m[3]);
  } else {
    m = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/.exec(s);
    if (!m) return null;
    const a = Number(m[1]);
    const b = Number(m[2]);
    y = Number(m[3]);
    if (y < 100) y += 2000;
    if (a > 12 && b <= 12) { day = a; mo = b; }
    else if (b > 12 && a <= 12) { mo = a; day = b; }
    else { day = a; mo = b; }
  }
  if (!(y >= 1970 && y <= 2200) || !(mo >= 1 && mo <= 12) || !(day >= 1 && day <= 31)) return null;
  const d = new Date(y, mo - 1, day, 12, 0, 0, 0);
  if (d.getMonth() !== mo - 1 || d.getDate() !== day) return null;
  return d.getTime();
}

const HEAD = {
  date: /date|تاريخ|يوم|وقت/i,
  amount: /amount|مبلغ|قيمة|value|total/i,
  debit: /debit|مدين|سحب|خصم|withdraw|dr\b/i,
  credit: /credit|دائن|ايداع|إيداع|deposit|cr\b/i,
  label: /desc|detail|narrat|بيان|وصف|تفاصيل|ملاحظ|statement/i,
};

export function guessColumnMap(header) {
  const cells = Array.isArray(header) ? header : [];
  const map = { date: -1, amount: -1, debit: -1, credit: -1, label: -1 };
  cells.forEach((cell, i) => {
    for (const key of ['date', 'amount', 'debit', 'credit', 'label']) {
      if (map[key] === -1 && HEAD[key].test(String(cell || ''))) map[key] = i;
    }
  });
  return map;
}

/* Turn mapped rows into entries. Amounts stay positive; the sign decides the
   direction, and a debit/credit pair of columns wins over a single column. */
export function buildStatementItems({ rows, map, account, hasHeader = true, invert = false, defaultCat = '' }) {
  const items = [];
  let skipped = 0;
  let duplicates = 0;
  const seen = new Set();
  const data = hasHeader ? rows.slice(1) : rows;
  const cols = map || { date: -1, amount: -1, debit: -1, credit: -1, label: -1 };
  for (const row of data) {
    if (!row || !row.length) { skipped += 1; continue; }
    const ts = cols.date >= 0 ? parseStatementDate(row[cols.date]) : null;
    let minor = 0;
    let type = 'out';
    if (cols.amount >= 0) {
      const raw = String(row[cols.amount] || '');
      const paren = /^\(.*\)$/.test(raw.trim());
      const v = parseSignedAmount(raw.replace(/[()]/g, ''));
      if (v == null) { skipped += 1; continue; }
      let signed = paren ? -Math.abs(v) : v;
      if (invert) signed = -signed;
      minor = Math.abs(Math.round(signed * 100));
      type = signed < 0 ? 'out' : 'in';
    } else {
      const debit = cols.debit >= 0 ? parseSignedAmount(row[cols.debit]) : null;
      const credit = cols.credit >= 0 ? parseSignedAmount(row[cols.credit]) : null;
      if (debit) { minor = Math.abs(Math.round(debit * 100)); type = 'out'; }
      else if (credit) { minor = Math.abs(Math.round(credit * 100)); type = 'in'; }
    }
    const label = cols.label >= 0 ? cleanLabel(row[cols.label]) : '';
    if (!ts || !minor) { skipped += 1; continue; }
    const key = `${dayKey(ts)}|${type}|${minor}|${label.toLowerCase()}`;
    if (seen.has(key)) { duplicates += 1; continue; }
    seen.add(key);
    items.push({ ts, type, amount: minor, label, account, cat: defaultCat || '' });
  }
  return { items, skipped, duplicates };
}

export function importKey(entry) {
  return `${dayKey(entry.ts)}|${entry.type}|${Math.round(Number(entry.amount) || 0)}|${String(entry.label || '').toLowerCase()}`;
}

/* Anything already in the ledger is not imported a second time. */
export function importDuplicates(items, entries) {
  const keys = new Set((entries || []).map(importKey));
  const fresh = [];
  let dup = 0;
  for (const it of items) {
    const key = importKey(it);
    if (keys.has(key)) { dup += 1; continue; }
    keys.add(key);
    fresh.push(it);
  }
  return { fresh, dup };
}

/* ---------- PIN lock ---------- */
/* The lock guards the screen, not the file: the PIN is stored as a PBKDF2 hash
   in this browser's storage, never inside an exported backup, so restoring a
   backup can never hand someone a locked file they cannot open. */
export const PIN_MIN = 4;
export const PIN_MAX = 6;
export const PIN_ITERATIONS = 120000;

export function normalizePin(raw) {
  return normalizeDigits(raw).replace(/\D/g, '');
}

export function validPin(raw) {
  const pin = normalizePin(raw);
  if (pin.length < PIN_MIN || pin.length > PIN_MAX) return null;
  if (/^(\d)\1+$/.test(pin)) return null;
  return pin;
}

function hexOf(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function bytesOf(hex) {
  const out = new Uint8Array(Math.floor(String(hex).length / 2));
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(String(hex).slice(i * 2, i * 2 + 2), 16);
  return out;
}

export async function hashPin(pin, record) {
  const salt = record && record.salt ? bytesOf(record.salt) : globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iterations = (record && record.iterations) || PIN_ITERATIONS;
  const key = await globalThis.crypto.subtle.importKey('raw', new TextEncoder().encode(normalizePin(pin)), 'PBKDF2', false, ['deriveBits']);
  const bits = await globalThis.crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, key, 256);
  return { v: 1, salt: hexOf(salt), hash: hexOf(new Uint8Array(bits)), iterations };
}

export async function verifyPin(pin, record) {
  if (!record || !record.salt || !record.hash) return false;
  const next = await hashPin(pin, record);
  const a = next.hash;
  const b = String(record.hash);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function makeId() {
  return `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
