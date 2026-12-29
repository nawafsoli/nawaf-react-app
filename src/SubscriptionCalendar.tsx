import { useEffect, useMemo, useState, type FormEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Languages, Pencil, Plus, Sparkles, Trash2, X } from "lucide-react";

type Cycle = "monthly" | "yearly";
type Lang = "en" | "ar";

interface Subscription {
  id: string;
  name: string;
  amount: number;
  currency: string;
  day: number; // renewal day of month 1-31
  month: number; // renewal month 1-12 (yearly)
  cycle: Cycle;
  variable: boolean;
  website?: string;
  demo?: boolean;
}

const STORAGE_KEY = "nawafsol-subscriptions-v1";
const LANG_KEY = "nawafsol-subscriptions-lang";

// Known brands -> domain, for fetching a real icon from the web.
const BRAND_DOMAINS: Record<string, string> = {
  netflix: "netflix.com", spotify: "spotify.com", notion: "notion.so",
  figma: "figma.com", dropbox: "dropbox.com", "google one": "one.google.com",
  google: "google.com", youtube: "youtube.com", "youtube premium": "youtube.com",
  chatgpt: "chatgpt.com", openai: "openai.com", icloud: "icloud.com",
  apple: "apple.com", "apple tv": "tv.apple.com", "apple music": "music.apple.com",
  amazon: "amazon.com", "amazon prime": "primevideo.com", prime: "primevideo.com",
  disney: "disneyplus.com", "disney+": "disneyplus.com", hulu: "hulu.com",
  hbo: "max.com", max: "max.com", shahid: "shahid.mbc.net", "شاهد": "shahid.mbc.net",
  stc: "stc.com.sa", mobily: "mobily.com.sa", "موبايلي": "mobily.com.sa",
  zain: "sa.zain.com", "زين": "sa.zain.com", github: "github.com",
  microsoft: "microsoft.com", office: "microsoft.com", adobe: "adobe.com",
  canva: "canva.com", slack: "slack.com", zoom: "zoom.us",
  datacamp: "datacamp.com", coursera: "coursera.org", udemy: "udemy.com",
  linkedin: "linkedin.com", x: "x.com", twitter: "x.com",
  instagram: "instagram.com", whatsapp: "whatsapp.com", telegram: "telegram.org",
  digitalocean: "digitalocean.com", aws: "aws.amazon.com", vercel: "vercel.com",
  hostinger: "hostinger.com", godaddy: "godaddy.com", cloudflare: "cloudflare.com",
  playstation: "playstation.com", xbox: "xbox.com", nintendo: "nintendo.com",
  steam: "store.steampowered.com", epic: "store.epicgames.com",
  "epic games": "store.epicgames.com", anghami: "anghami.com", "أنغامي": "anghami.com",
  osn: "osnplus.com", tod: "tod.tv", starzplay: "starzplay.com",
  gymnation: "gymnation.com", fitness: "fitnessfirst.com",
};

function domainFromWebsite(website?: string): string | null {
  if (!website) return null;
  const cleaned = website.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
  const host = cleaned.split(/[/?#]/)[0];
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host : null;
}

function iconUrlFor(sub: Pick<Subscription, "name" | "website">): string | null {
  const domain =
    domainFromWebsite(sub.website) ||
    BRAND_DOMAINS[sub.name.trim().toLowerCase()] ||
    domainFromWebsite(sub.name.trim().toLowerCase());
  if (!domain) return null;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

const DEMO: Subscription[] = [
  { id: "demo-netflix", name: "Netflix", amount: 56.99, currency: "SAR", day: 28, month: 1, cycle: "monthly", variable: false, demo: true },
  { id: "demo-spotify", name: "Spotify", amount: 21.99, currency: "SAR", day: 18, month: 1, cycle: "monthly", variable: false, demo: true },
  { id: "demo-notion", name: "Notion", amount: 45, currency: "SAR", day: 2, month: 1, cycle: "monthly", variable: false, demo: true },
];

const STRINGS = {
  en: {
    title: "Subscription Calendar",
    subtitle: "See every renewal on one calendar. Your data stays in your browser — no account, nothing is sent anywhere.",
    remaining: "Remaining this month",
    dueIn: (m: string) => `Due in ${m}`,
    upcoming: "Upcoming",
    add: "Add subscription",
    edit: "Edit subscription",
    empty: "No subscriptions yet. Add your first one, or load demo examples to see how it looks.",
    loadDemo: "Load demo examples",
    clearDemo: "Clear demo examples",
    demoNote: "Demo examples — clear them anytime.",
    variableNote: (n: number) => `+ ${n} variable-amount ${n === 1 ? "subscription" : "subscriptions"} not counted`,
    name: "Name", amount: "Amount", currency: "Currency", day: "Renewal day",
    month: "Renewal month", cycle: "Cycle", monthly: "Monthly", yearly: "Yearly",
    variable: "Variable amount (excluded from totals)",
    website: "Website (optional, for the icon)",
    save: "Save", cancel: "Cancel", delete: "Delete",
    variableShort: "variable",
    today: "Today",
    back: "← Back to portfolio",
  },
  ar: {
    title: "تقويم الاشتراكات",
    subtitle: "شوف كل تجديداتك في تقويم واحد. بياناتك تبقى في متصفحك — بدون حساب، ولا يُرسل أي شيء لأي مكان.",
    remaining: "المتبقي هذا الشهر",
    dueIn: (m: string) => `المستحق في ${m}`,
    upcoming: "القادمة",
    add: "إضافة اشتراك",
    edit: "تعديل الاشتراك",
    empty: "ما فيه اشتراكات بعد. أضف أول اشتراك، أو حمّل أمثلة تجريبية تشوف الشكل.",
    loadDemo: "تحميل أمثلة تجريبية",
    clearDemo: "مسح الأمثلة التجريبية",
    demoNote: "أمثلة تجريبية — امسحها أي وقت.",
    variableNote: (n: number) => `+ ${n} اشتراك بمبلغ متغير غير محسوب`,
    name: "الاسم", amount: "المبلغ", currency: "العملة", day: "يوم التجديد",
    month: "شهر التجديد", cycle: "الدورة", monthly: "شهري", yearly: "سنوي",
    variable: "مبلغ متغير (خارج الإجمالي)",
    website: "الموقع (اختياري، للأيقونة)",
    save: "حفظ", cancel: "إلغاء", delete: "حذف",
    variableShort: "متغير",
    today: "اليوم",
    back: "→ العودة للموقع",
  },
} as const;

function loadSubscriptions(): Subscription[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function dueInMonth(sub: Subscription, year: number, monthIdx: number): Date | null {
  if (sub.cycle === "yearly" && sub.month !== monthIdx + 1) return null;
  const lastDay = new Date(year, monthIdx + 1, 0).getDate();
  return new Date(year, monthIdx, Math.min(sub.day, lastDay));
}

function nextOccurrence(sub: Subscription, from: Date): Date {
  for (let i = 0; i < 14; i++) {
    const d = new Date(from.getFullYear(), from.getMonth() + i, 1);
    const due = dueInMonth(sub, d.getFullYear(), d.getMonth());
    if (due && due >= new Date(from.getFullYear(), from.getMonth(), from.getDate())) return due;
  }
  return from;
}

function Avatar({ sub, size = "w-8 h-8" }: { sub: Subscription; size?: string }) {
  const [failed, setFailed] = useState(false);
  const url = iconUrlFor(sub);
  if (url && !failed) {
    return (
      <img
        src={url}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${size} rounded-lg object-contain bg-white p-0.5 shadow-sm shrink-0`}
      />
    );
  }
  return (
    <span className={`${size} rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0`} aria-hidden="true">
      {sub.name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

const emptyForm = {
  name: "", amount: "", currency: "SAR", day: "1", month: "1",
  cycle: "monthly" as Cycle, variable: false, website: "",
};

export default function SubscriptionCalendar({ isDark }: { isDark: boolean }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en"));
  const [subs, setSubs] = useState<Subscription[]>(loadSubscriptions);
  const [view, setView] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [flipDir, setFlipDir] = useState(1);
  const [editing, setEditing] = useState<Subscription | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const t = STRINGS[lang];
  const locale = lang === "ar" ? "ar-SA" : "en-US";
  const today = new Date();
  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
  }, [subs]);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  const monthName = new Date(view.year, view.month, 1).toLocaleDateString(locale, { month: "long" });
  const monthTitle = new Date(view.year, view.month, 1).toLocaleDateString(locale, { month: "long", year: "numeric" });

  const dueThisView = useMemo(
    () =>
      subs
        .map((sub) => ({ sub, date: dueInMonth(sub, view.year, view.month) }))
        .filter((x): x is { sub: Subscription; date: Date } => x.date !== null),
    [subs, view]
  );

  const headline = useMemo(() => {
    const relevant = isCurrentMonth
      ? dueThisView.filter(({ date }) => date.getDate() >= today.getDate())
      : dueThisView;
    const fixed = relevant.filter(({ sub }) => !sub.variable);
    const variableCount = relevant.length - fixed.length;
    // Total in the most common currency; other currencies listed separately.
    const byCurrency = new Map<string, number>();
    fixed.forEach(({ sub }) => byCurrency.set(sub.currency, (byCurrency.get(sub.currency) ?? 0) + sub.amount));
    const sorted = [...byCurrency.entries()].sort((a, b) => b[1] - a[1]);
    return { sorted, variableCount };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dueThisView, isCurrentMonth]);

  const upcoming = useMemo(
    () =>
      subs
        .map((sub) => ({ sub, date: nextOccurrence(sub, today) }))
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .slice(0, 10),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subs]
  );

  const firstWeekday = new Date(view.year, view.month, 1).getDay(); // 0 Sun
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const weekdayNames = Array.from({ length: 7 }, (_, i) =>
    new Date(2026, 11, 20 + i).toLocaleDateString(locale, { weekday: "short" }) // 20 Dec 2026 is a Sunday
  );
  const byDay = useMemo(() => {
    const map = new Map<number, Subscription[]>();
    dueThisView.forEach(({ sub, date }) => {
      const list = map.get(date.getDate()) ?? [];
      list.push(sub);
      map.set(date.getDate(), list);
    });
    return map;
  }, [dueThisView]);

  function moveMonth(delta: number) {
    setFlipDir(delta);
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(sub: Subscription) {
    setEditing(sub);
    setForm({
      name: sub.name, amount: String(sub.amount), currency: sub.currency,
      day: String(sub.day), month: String(sub.month), cycle: sub.cycle,
      variable: sub.variable, website: sub.website ?? "",
    });
    setShowForm(true);
  }

  function saveForm(e: FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return;
    const data: Omit<Subscription, "id"> = {
      name,
      amount: Math.max(0, parseFloat(form.amount) || 0),
      currency: form.currency.trim().toUpperCase() || "SAR",
      day: Math.min(31, Math.max(1, parseInt(form.day) || 1)),
      month: Math.min(12, Math.max(1, parseInt(form.month) || 1)),
      cycle: form.cycle,
      variable: form.variable,
      website: form.website.trim() || undefined,
    };
    if (editing) {
      setSubs((prev) => prev.map((s) => (s.id === editing.id ? { ...s, ...data, demo: false } : s)));
    } else {
      setSubs((prev) => [...prev, { ...data, id: `sub-${Date.now()}` }]);
    }
    setShowForm(false);
    setEditing(null);
  }

  const money = (amount: number, currency: string) =>
    `${amount.toLocaleString(locale, { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 })} ${currency}`;

  const inputCls = `w-full px-3 py-2 rounded-xl border text-sm outline-none focus:border-indigo-500 ${isDark ? "bg-zinc-950 border-zinc-800 text-white" : "bg-white border-zinc-200 text-zinc-900"}`;
  const labelCls = `block text-xs font-medium mb-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`;

  return (
    <section dir={lang === "ar" ? "rtl" : "ltr"} className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-2">
        <a href="#top" className="text-sm text-indigo-500 hover:underline">{t.back}</a>
        <button
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className={`flex items-center gap-2 px-3 py-2 rounded-full border text-sm ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-white border-zinc-200 text-zinc-700"}`}
          aria-label="Switch language / تبديل اللغة"
        >
          <Languages className="w-4 h-4" />
          {lang === "ar" ? "English" : "العربية"}
        </button>
      </div>

      <h1 className={`text-4xl md:text-5xl font-bold tracking-tight mb-3 ${isDark ? "text-white" : "text-zinc-900"}`}>
        {t.title}
      </h1>
      <p className={`mb-10 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>{t.subtitle}</p>

      {/* Headline total */}
      <div className="text-center mb-6">
        <div className={`text-5xl md:text-6xl font-bold tracking-tight ${isDark ? "text-white" : "text-zinc-900"}`}>
          {headline.sorted.length
            ? money(headline.sorted[0][1], headline.sorted[0][0])
            : money(0, "SAR")}
        </div>
        <div className={`mt-1 text-sm ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
          {isCurrentMonth ? t.remaining : t.dueIn(monthName)}
          {headline.sorted.slice(1).map(([cur, amt]) => (
            <span key={cur}> · + {money(amt, cur)}</span>
          ))}
        </div>
        {headline.variableCount > 0 && (
          <div className="text-xs text-indigo-500 mt-1">{t.variableNote(headline.variableCount)}</div>
        )}
      </div>

      {/* Spiral calendar */}
      <div className={`relative rounded-3xl border shadow-xl pt-8 pb-5 px-4 sm:px-6 ${isDark ? "bg-zinc-900 border-zinc-800 shadow-black/40" : "bg-white border-zinc-200 shadow-zinc-200/60"}`}>
        {/* Metal rings */}
        <div className="absolute -top-3 inset-x-8 flex justify-between pointer-events-none" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className={`w-3.5 h-7 rounded-full border-[3px] ${isDark ? "border-zinc-500 bg-zinc-950" : "border-zinc-400 bg-zinc-50"}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <button onClick={() => moveMonth(-1)} aria-label="Previous month" className={`p-2 rounded-full ${isDark ? "hover:bg-zinc-800 text-zinc-300" : "hover:bg-zinc-100 text-zinc-700"}`}>
            {lang === "ar" ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <div className={`font-semibold text-lg ${isDark ? "text-white" : "text-zinc-900"}`}>{monthTitle}</div>
          <button onClick={() => moveMonth(1)} aria-label="Next month" className={`p-2 rounded-full ${isDark ? "hover:bg-zinc-800 text-zinc-300" : "hover:bg-zinc-100 text-zinc-700"}`}>
            {lang === "ar" ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

        <div key={`${view.year}-${view.month}`} className={flipDir >= 0 ? "calendar-flip-next" : "calendar-flip-prev"}>
          <div className="grid grid-cols-7 gap-1 mb-1">
            {weekdayNames.map((d) => (
              <div key={d} className={`text-center text-[11px] font-medium py-1 ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`blank-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const daySubs = byDay.get(day) ?? [];
              const isToday = isCurrentMonth && day === today.getDate();
              return (
                <div
                  key={day}
                  title={isToday ? t.today : undefined}
                  className={`min-h-14 sm:min-h-16 rounded-xl p-1 flex flex-col items-center gap-0.5 ${
                    isToday
                      ? "bg-indigo-600/15 ring-2 ring-indigo-500"
                      : isDark ? "bg-zinc-950/60" : "bg-zinc-50"
                  }`}
                >
                  <span className={`text-[11px] leading-none ${isToday ? "font-bold text-indigo-500" : isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                    {day}
                  </span>
                  <div className="flex flex-wrap justify-center gap-0.5">
                    {daySubs.slice(0, 3).map((sub) => (
                      <button key={sub.id} onClick={() => openEdit(sub)} title={`${sub.name} — ${sub.variable ? t.variableShort : money(sub.amount, sub.currency)}`} aria-label={sub.name}>
                        <Avatar sub={sub} size="w-7 h-7 sm:w-8 sm:h-8" />
                      </button>
                    ))}
                    {daySubs.length > 3 && (
                      <span className={`text-[10px] self-center ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>+{daySubs.length - 3}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mt-6">
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 rounded-full bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition-colors">
          <Plus className="w-4 h-4" /> {t.add}
        </button>
        {subs.some((s) => s.demo) ? (
          <button
            onClick={() => setSubs((prev) => prev.filter((s) => !s.demo))}
            className={`flex items-center gap-2 px-5 py-3 rounded-full border font-medium ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-white border-zinc-200 text-zinc-700"}`}
          >
            <Trash2 className="w-4 h-4" /> {t.clearDemo}
          </button>
        ) : subs.length === 0 ? (
          <button
            onClick={() => setSubs(DEMO)}
            className={`flex items-center gap-2 px-5 py-3 rounded-full border font-medium ${isDark ? "bg-zinc-900 border-zinc-800 text-zinc-300" : "bg-white border-zinc-200 text-zinc-700"}`}
          >
            <Sparkles className="w-4 h-4" /> {t.loadDemo}
          </button>
        ) : null}
      </div>
      {subs.some((s) => s.demo) && (
        <p className="text-xs text-indigo-500 mt-2">{t.demoNote}</p>
      )}

      {/* Upcoming */}
      <h2 className={`flex items-center gap-2 text-xl font-semibold mt-10 mb-4 ${isDark ? "text-white" : "text-zinc-900"}`}>
        <CalendarDays className="w-5 h-5 text-indigo-500" /> {t.upcoming}
      </h2>
      {upcoming.length === 0 ? (
        <p className={`text-sm ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>{t.empty}</p>
      ) : (
        <ul className={`divide-y rounded-3xl border ${isDark ? "bg-zinc-900/50 border-zinc-800 divide-zinc-800" : "bg-white border-zinc-200 divide-zinc-100"}`}>
          {upcoming.map(({ sub, date }) => (
            <li key={sub.id} className="flex items-center gap-3 px-4 py-3">
              <Avatar sub={sub} />
              <div className="flex-1 min-w-0">
                <div className={`font-medium truncate ${isDark ? "text-white" : "text-zinc-900"}`}>{sub.name}</div>
                <div className={`text-xs ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  {date.toLocaleDateString(locale, { weekday: "long", month: "short", day: "numeric" })}
                  {" · "}{sub.cycle === "yearly" ? t.yearly : t.monthly}
                </div>
              </div>
              <div className={`font-semibold ${isDark ? "text-zinc-200" : "text-zinc-800"}`}>
                {sub.variable ? t.variableShort : money(sub.amount, sub.currency)}
              </div>
              <button onClick={() => openEdit(sub)} aria-label={`${t.edit}: ${sub.name}`} className={`p-2 rounded-full ${isDark ? "hover:bg-zinc-800 text-zinc-400" : "hover:bg-zinc-100 text-zinc-500"}`}>
                <Pencil className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Add / edit form */}
      {showForm && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={saveForm}
            className={`w-full max-w-md rounded-3xl border p-6 max-h-[90vh] overflow-y-auto ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className={`text-lg font-semibold ${isDark ? "text-white" : "text-zinc-900"}`}>
                {editing ? t.edit : t.add}
              </h3>
              <button type="button" onClick={() => setShowForm(false)} aria-label={t.cancel} className={`p-2 rounded-full ${isDark ? "hover:bg-zinc-800 text-zinc-400" : "hover:bg-zinc-100 text-zinc-500"}`}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className={labelCls} htmlFor="sub-name">{t.name}</label>
                <input id="sub-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Netflix" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls} htmlFor="sub-amount">{t.amount}</label>
                  <input id="sub-amount" type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={inputCls} placeholder="56.99" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="sub-currency">{t.currency}</label>
                  <input id="sub-currency" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className={inputCls} placeholder="SAR" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls} htmlFor="sub-day">{t.day}</label>
                  <input id="sub-day" type="number" min="1" max="31" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="sub-cycle">{t.cycle}</label>
                  <select id="sub-cycle" value={form.cycle} onChange={(e) => setForm({ ...form, cycle: e.target.value as Cycle })} className={inputCls}>
                    <option value="monthly">{t.monthly}</option>
                    <option value="yearly">{t.yearly}</option>
                  </select>
                </div>
              </div>
              {form.cycle === "yearly" && (
                <div>
                  <label className={labelCls} htmlFor="sub-month">{t.month}</label>
                  <select id="sub-month" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} className={inputCls}>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {new Date(2026, i, 1).toLocaleDateString(locale, { month: "long" })}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className={labelCls} htmlFor="sub-website">{t.website}</label>
                <input id="sub-website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className={inputCls} placeholder="example.com" dir="ltr" />
              </div>
              <label className={`flex items-center gap-2 text-sm cursor-pointer ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                <input type="checkbox" checked={form.variable} onChange={(e) => setForm({ ...form, variable: e.target.checked })} className="accent-indigo-600 w-4 h-4" />
                {t.variable}
              </label>
            </div>

            <div className="flex gap-3 mt-6">
              <button type="submit" className="flex-1 px-5 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors">
                {t.save}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className={`px-5 py-3 rounded-full border font-medium ${isDark ? "border-zinc-800 text-zinc-300" : "border-zinc-200 text-zinc-700"}`}>
                {t.cancel}
              </button>
              {editing && (
                <button
                  type="button"
                  onClick={() => {
                    setSubs((prev) => prev.filter((s) => s.id !== editing.id));
                    setShowForm(false);
                    setEditing(null);
                  }}
                  className="px-5 py-3 rounded-full border border-red-300 text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  {t.delete}
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
