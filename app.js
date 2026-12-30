(() => {
  'use strict';

  const STORAGE_KEY = 'farz_app_state_v1';

  const SAMPLE_RAW_TEXT = `29/9/2026

خبز عيش 1
عصير YY 1
مقلية YY 1
مسحب ZZ 2
توت ZZ 1
نعناع 1


30/9/2026  

مسحب YY 2
مسحب Zz 2
توت ZZ 1
 بطاطس DD 2
بيض 12
خبز عيش 2
كيك YY 1


1/10/2026 

مقلية ريال  YY
عصير ريال YY
خبز عيش ريال
اندومي YY 1.5
بطاطس 2 ZZ
توتZZ 1
مقلية ريال  YY

2/10/2026

190 عالم التوفير
خبز عيش ريال
مسحب ZZ 2
توت ZZ 1
شملان 17 MM
اندومي 1.5YY
عصير YY 2
مسحب 2ZZ
توت ZZ1
مسحب DD 2

3/10/2026

مقلية YY2
مسحب  YY 2
190 عالم التوفير
مسحب YY 2
توت YY2
وقود 50

4/10/2026

حليب 5
عصير YY1
مقلية YY 1

5/10/2026

عصير جي ZZ* 2
مسحب YY 2
توت YY2

6/10/2026

فطيرة YY 2.5
عصير YY 2
زيت فرامل 10
بيض القريات ZZ 2
رز صومالي 5
مقلية YY1

7/10/2026

تونه 33
مناديل 9.5
صلصة 7
فطيرة YY 2.5
وقود 94 Kh Db
يغمش ZZ 4
رز صومالي YY 5ث
حليب 5

8/10/2026

فطيرة  YY  2.5
عصير YY 1
بيض 25
مسحب 4 ZZ 
توت 1 ZZ
مسحب 2 DD
مسحب ZZ 2
مسحب YY 2
توت YY 1`;

  const DEFAULT_ACCOUNTS = {
    YY: { code: 'YY', label: 'YY', color: '#0f766e', core: true },
    ZZ: { code: 'ZZ', label: 'ZZ', color: '#2563eb', core: true },
    DD: { code: 'DD', label: 'DD', color: '#d97706', core: true },
    MM: { code: 'MM', label: 'MM', color: '#7c3aed', core: false },
    KH: { code: 'KH', label: 'Kh', color: '#0891b2', core: false },
    DB: { code: 'DB', label: 'Db', color: '#db2777', core: false }
  };

  const SHARED_COLOR = '#64748b';
  const PALETTE = ['#0f766e', '#2563eb', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#16a34a', '#ea580c', '#4f46e5'];

  const CATEGORY_RULES = [
    { cat: 'صحة', keys: ['كلوفاست', 'فلوتاب', 'بنادول', 'دواء', 'صيدلية', 'علاج', 'مستشفى', 'فيتامين'] },
    { cat: 'فواتير', keys: ['الكهرباء', 'كهرباء', 'الاقامة', 'إقامة', 'ايجار', 'إيجار', 'فاتورة', 'انترنت', 'إنترنت', 'جوال'] },
    { cat: 'مواصلات', keys: ['وقود', 'بنزين', 'ديزل', 'زيت فرامل', 'زيت مكين', 'فرامل', 'غسيل سيار', 'بنشر', 'كفر', 'بواجي', 'بطارية', 'الريان', 'تاكسي', 'اوبر', 'كريم'] },
    { cat: 'تسوق', keys: ['عالم التوفير', 'هايبر', 'بنده', 'العثيم', 'كارفور', 'ساكو', 'ايكيا', 'تموينات', 'سوبرماركت', 'ماركت', 'تمارا', 'علي اكسبرس', 'اسواق', 'أسواق', 'لمبه', 'لمبة', 'مناديل'] },
    { cat: 'طعام', keys: ['عصير', 'مقلية', 'مسحب', 'توت', 'كيك', 'بطاطس', 'اندومي', 'فطيرة', 'يغمش', 'شيبس', 'بسكويت', 'شوكول', 'بيبسي', 'مشروب', 'ساندو', 'برجر', 'شاورما', 'فول', 'تميس', 'تميز', 'معصوب', 'مطبق', 'عريكة', 'فلافل', 'بروست', 'بوفيه', 'كبسة', 'مندي', 'بخاري', 'مظبي', 'مرقوق', 'جريش', 'طعمية', 'زبادي', 'كرواسون', 'حلاوة', 'خضار', 'خيار', 'بصل', 'رومي', 'ليمون', 'خبز', 'عيش', 'نعناع', 'بيض', 'حليب', 'تونه', 'تونة', 'صلصة', 'رز', 'سكر', 'ملح', 'دقيق', 'شاي', 'قهوة', 'شملان', 'ماء', 'مويه', 'دجاج', 'لحم', 'طماط'] }
  ];

  const EXPLICIT_CATEGORIES = new Map([
    ['طعام', 'طعام'],
    ['تسوق', 'تسوق'],
    ['مواصلات', 'مواصلات'],
    ['فواتير', 'فواتير'],
    ['صحة', 'صحة'],
    ['صحه', 'صحة'],
    ['أخرى', 'أخرى'],
    ['اخرى', 'أخرى'],
    ['سناكات وبقالة', 'سناكات وبقالة'],
    ['مقاضي البيت', 'مقاضي البيت'],
    ['السيارة والوقود', 'السيارة والوقود'],
    ['متاجر عامة', 'متاجر عامة']
  ]);

  const QTY_UNITS = new Set([
    'طبق', 'اطباق', 'أطباق', 'حبة', 'حبات', 'كيس', 'أكياس', 'اكياس',
    'علبة', 'علب', 'كرتون', 'كراتين', 'كيلو', 'لتر', 'ربطة', 'حزمة', 'باكت', 'شدة'
  ]);

  const SAR_TO_USD = 3.75;

  // Utility helpers
  const uid = () => 'id_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

  const stripBidi = (str) =>
    String(str || '')
      .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '')
      .replace(/\u00A0/g, ' ');

  const normalizeDigits = (str) =>
    stripBidi(str)
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
      .replace(/٬/g, '')
      .replace(/٫/g, '.');

  const fmtNum = (n) => {
    const val = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/0$/, '');
  };

  const fmtPrice = (n) => (Math.round((Number(n) || 0) * 100) / 100).toFixed(2);
  const fmtMoney = (n) => (Math.round((Number(n) || 0) * 100) / 100)
    .toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const itemCountAr = (n) => (n === 1 ? 'بند واحد' : n === 2 ? 'بندان' : n <= 10 ? `${n} بنود` : `${n} بندًا`);
  const dayCountAr = (n) => (n === 1 ? 'يوم واحد فيه بنود' : n === 2 ? 'يومان فيهما بنود' : `${n} أيام فيها بنود`);
  const fmtUsd = (n) => `USD ${((Number(n) || 0) / SAR_TO_USD).toFixed(2)}`;

  const escapeHtml = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const todayISO = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const formatDateAr = (iso) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return { dayName: '', short: iso || '', mini: iso || '' };
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const dayName = dt.toLocaleDateString('ar-SA', { weekday: 'long' });
    return { dayName, short: `${d}/${m}/${y}`, mini: `${d}/${m}` };
  };

  const detectCategory = (name) => {
    const lower = (name || '').toLowerCase();
    for (const rule of CATEGORY_RULES) {
      if (rule.keys.some((k) => lower.includes(k))) return rule.cat;
    }
    return 'أخرى';
  };

  const getCanonicalCode = (rawCode) => {
    const clean = String(rawCode || '').replace(/\*/g, '').trim().toUpperCase();
    if (!clean) return '';
    return clean;
  };

  const getAccountDisplay = (code) => {
    if (code === '__SHARED__') return { label: 'عام / مشترك', color: SHARED_COLOR, code: '__SHARED__' };
    const acc = state.accounts[code];
    if (acc) return acc;
    return { code, label: code, color: PALETTE[code.charCodeAt(0) % PALETTE.length] };
  };

  // The hero card is dark teal, so account colors (YY's #0f766e above all)
  // would read as empty track there. Map known colors to bright variants
  // of the same family for the stacked bar and its legend only; account
  // colors elsewhere — including any the user saved — stay untouched.
  const HERO_SEGMENT_COLORS = {
    '#0f766e': '#5eead4',
    '#2563eb': '#93c5fd',
    '#d97706': '#fcd34d',
    '#7c3aed': '#c4b5fd',
    '#0891b2': '#67e8f9',
    '#db2777': '#f9a8d4',
    '#16a34a': '#86efac',
    '#ea580c': '#fdba74',
    '#4f46e5': '#a5b4fc',
    '#0ea5e9': '#7dd3fc',
    '#64748b': '#cbd5e1',
    '#94a3b8': '#cbd5e1',
    '#99f6e4': '#99f6e4'
  };
  const heroSegmentColor = (color) => {
    const c = String(color || '').trim().toLowerCase();
    if (HERO_SEGMENT_COLORS[c]) return HERO_SEGMENT_COLORS[c];
    // Unknown/custom color: lighten it toward white so it stays visible
    // on the dark hero while keeping its hue.
    return /^#[0-9a-f]{6}$/.test(c)
      ? `color-mix(in srgb, ${c} 55%, #ffffff)`
      : '#e2e8f0';
  };

  // Smart Arabic Free-Text Parser — date handling.
  // Rule the user relies on: an item belongs to the last date WRITTEN in the
  // pasted text (section header or inline in its own line), never silently
  // to the entry day. Only items before any written date use the fallback.
  const MONTH_NAMES = new Map([
    ['يناير', 1], ['كانون الثاني', 1], ['january', 1], ['jan', 1],
    ['فبراير', 2], ['شباط', 2], ['february', 2], ['feb', 2],
    ['مارس', 3], ['آذار', 3], ['اذار', 3], ['march', 3], ['mar', 3],
    ['أبريل', 4], ['ابريل', 4], ['نيسان', 4], ['april', 4], ['apr', 4],
    ['مايو', 5], ['أيار', 5], ['ايار', 5], ['may', 5],
    ['يونيو', 6], ['حزيران', 6], ['june', 6], ['jun', 6],
    ['يوليو', 7], ['تموز', 7], ['july', 7], ['jul', 7],
    ['أغسطس', 8], ['اغسطس', 8], ['آب', 8], ['august', 8], ['aug', 8],
    ['سبتمبر', 9], ['أيلول', 9], ['ايلول', 9], ['september', 9], ['sep', 9],
    ['أكتوبر', 10], ['اكتوبر', 10], ['تشرين الأول', 10], ['تشرين الاول', 10], ['october', 10], ['oct', 10],
    ['نوفمبر', 11], ['تشرين الثاني', 11], ['november', 11], ['nov', 11],
    ['ديسمبر', 12], ['كانون الأول', 12], ['كانون الاول', 12], ['december', 12], ['dec', 12]
  ]);
  const MONTH_ALT = [...MONTH_NAMES.keys()]
    .sort((a, b) => b.length - a.length)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const WEEKDAY_WORDS = new Set([
    'السبت', 'الاحد', 'الأحد', 'الاثنين', 'الإثنين', 'الثلاثاء', 'الاربعاء', 'الأربعاء', 'الخميس', 'الجمعة',
    'سبت', 'احد', 'أحد', 'اثنين', 'إثنين', 'ثلاثاء', 'اربعاء', 'أربعاء', 'خميس', 'جمعة'
  ]);
  // Words that may decorate a date header without making it an expense.
  const HEADER_NOISE_WORDS = new Set([
    'مثال', 'نموذج', 'التاريخ', 'تاريخ', 'يوم', 'ليوم', 'بتاريخ', 'مصروفات', 'مصروف', 'مصاريف',
    'قائمة', 'دفتر', 'حساب', 'حسابات', 'إجمالي', 'اجمالي', 'المجموع', 'مجموع', 'مشتريات', 'مقاضي',
    'am', 'pm', 'ص', 'م', ...WEEKDAY_WORDS
  ]);
  const RELATIVE_DAYS = new Map([
    ['أول أمس', -2], ['اول امس', -2], ['أمس', -1], ['امس', -1],
    ['البارحة', -1], ['البارحه', -1], ['اليوم', 0]
  ]);

  const pad2 = (n) => String(n).padStart(2, '0');

  // Strict calendar validation: 31/02 is rejected, never rolled into March.
  function isoFromParts(year, month, day) {
    if (!(year >= 2000 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31)) return null;
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) return null;
    return `${year}-${pad2(month)}-${pad2(day)}`;
  }

  function addDaysISO(iso, delta) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + delta));
    return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
  }

  // Year inference for "26/12": the occurrence closest to the surrounding
  // context date. Pasting on 30/12/2026, "26/12" is 2026 and a following
  // "2/1" section rolls into 2027; pasting on 2/1/2027, "30/12" is 2026.
  function inferYearISO(month, day, contextISO) {
    const ctxYear = Number((contextISO || todayISO()).slice(0, 4));
    let best = null;
    for (const y of [ctxYear - 1, ctxYear, ctxYear + 1]) {
      const iso = isoFromParts(y, month, day);
      if (!iso) continue;
      const dist = Math.abs(Date.parse(iso + 'T00:00:00Z') - Date.parse(contextISO + 'T00:00:00Z'));
      if (!best || dist < best.dist) best = { iso, dist };
    }
    return best ? best.iso : null;
  }

  function toIsoDate(raw, contextISO) {
    const s = normalizeDigits(raw).trim();
    let m = s.match(/^(\d{4})(?:\s*[\/\-.]\s*|\s+)(\d{1,2})(?:\s*[\/\-.]\s*|\s+)(\d{1,2})$/);
    if (m) return isoFromParts(Number(m[1]), Number(m[2]), Number(m[3]));
    m = s.match(/^(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})$/);
    if (m) {
      let year = Number(m[3]);
      if (year < 100) year += 2000;
      return isoFromParts(year, Number(m[2]), Number(m[1]));
    }
    m = s.match(/^(\d{1,2})\s*[\/\-]\s*(\d{1,2})$/);
    if (m) return inferYearISO(Number(m[2]), Number(m[1]), contextISO || todayISO());
    return null;
  }

  function cleanDateRemainder(text) {
    const stripped = normalizeDigits(text)
      .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm|ص|م)?\b/gi, ' ')
      // Drop emoji, markdown and punctuation decorating headers/items.
      .replace(/[^\p{L}\p{N}\s.*]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!stripped) return '';
    const tokens = stripped.split(/\s+/).filter((t) => {
      const cleanTok = t.replace(/[:\-_.]/g, '').toLowerCase();
      if (!cleanTok) return false;
      if (HEADER_NOISE_WORDS.has(cleanTok) || MONTH_NAMES.has(cleanTok)) return false;
      if (RELATIVE_DAYS.has(cleanTok)) return false;
      return true;
    });
    return tokens.join(' ').trim();
  }

  // A remainder with no price and no account code is a section heading
  // ("مصروفات السبت", "قائمة مشتريات"), not a zero-price expense. A known
  // food/item word stays an item so a missing price is still flagged.
  function isHeaderRemainder(cleaned) {
    if (!cleaned) return true;
    const tokens = cleaned.split(/\s+/).filter(Boolean);
    const hasPrice = tokens.some((t) => /^\d+(?:\.\d+)?$/.test(t) || t === 'ريال' || t === 'ريالين' || t === 'ر.س');
    const hasTag = tokens.some((t) => /^[A-Za-z]{1,5}\*?$/.test(t));
    if (hasPrice || hasTag) return false;
    if (tokens.length <= 3 && detectCategory(cleaned) === 'أخرى') return true;
    return tokens.every((t) => HEADER_NOISE_WORDS.has(t.toLowerCase()));
  }

  // Find every written date in a line. Invalid calendar dates are returned
  // with iso=null so callers can flag them instead of silently mis-filing.
  function findDateMatches(line, contextISO, entryISO) {
    const s = normalizeDigits(line);
    const ctx = contextISO || entryISO || todayISO();
    const entry = entryISO || ctx;
    const candidates = [];
    const push = (index, length, raw, iso, kind, priority) =>
      candidates.push({ index, length, raw, iso, kind, priority });

    // Full numeric dates, year first: 2026/12/26, 2026-12-26, 2026 12 26
    for (const m of s.matchAll(/(?<!\d)(\d{4})(?:\s*[\/\-.]\s*|\s+)(\d{1,2})(?:\s*[\/\-.]\s*|\s+)(\d{1,2})(?!\d)/g)) {
      push(m.index, m[0].length, m[0], isoFromParts(Number(m[1]), Number(m[2]), Number(m[3])), 'full', 3);
    }
    // Full numeric dates, day first: 26/12/2026, 26-12-2026, 26.12.2026, 26/12/26
    for (const m of s.matchAll(/(?<!\d)(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})(?!\d)/g)) {
      let year = Number(m[3]);
      if (year < 100) year += 2000;
      push(m.index, m[0].length, m[0], isoFromParts(year, Number(m[2]), Number(m[1])), 'full', 3);
    }
    // Month names: 26 ديسمبر 2026 / 26 ديسمبر / ديسمبر 26، 2026
    const monthRe1 = new RegExp(`(?<!\\d)(\\d{1,2})\\s+(?:من\\s+)?(${MONTH_ALT})(?:\\s+(\\d{4}))?(?!\\d)`, 'gi');
    for (const m of s.matchAll(monthRe1)) {
      const month = MONTH_NAMES.get(m[2].toLowerCase());
      const iso = m[3]
        ? isoFromParts(Number(m[3]), month, Number(m[1]))
        : inferYearISO(month, Number(m[1]), ctx);
      push(m.index, m[0].length, m[0], iso, 'month', 3);
    }
    const monthRe2 = new RegExp(`(${MONTH_ALT})\\s+(\\d{1,2})(?:\\s*[,،]?\\s*(\\d{4}))?(?!\\d)`, 'gi');
    for (const m of s.matchAll(monthRe2)) {
      const month = MONTH_NAMES.get(m[1].toLowerCase());
      const iso = m[3]
        ? isoFromParts(Number(m[3]), month, Number(m[2]))
        : inferYearISO(month, Number(m[2]), ctx);
      push(m.index, m[0].length, m[0], iso, 'month', 3);
    }
    // Day/month without year: 26/12 or 26-12 (dot form is left alone so a
    // price like 26.12 is never swallowed as a date).
    for (const m of s.matchAll(/(?<![\d\/\-.])(\d{1,2})\s*[\/\-]\s*(\d{1,2})(?![\d\/\-.])/g)) {
      const day = Number(m[1]);
      const month = Number(m[2]);
      if (month < 1 || month > 12 || day < 1 || day > 31) continue;
      push(m.index, m[0].length, m[0], inferYearISO(month, day, ctx), 'short', 2);
    }

    // Resolve overlaps: earliest first, then strongest/longest match wins.
    candidates.sort((a, b) => a.index - b.index || b.priority - a.priority || b.length - a.length);
    const accepted = [];
    for (const c of candidates) {
      if (accepted.some((a) => c.index < a.index + a.length && a.index < c.index + c.length)) continue;
      accepted.push(c);
    }
    accepted.sort((a, b) => a.index - b.index);

    // Relative words only count when the line has no explicit date, so
    // "مصروفات اليوم 26/12/2026" keeps the written date.
    if (accepted.length === 0) {
      const relRe = /(أول أمس|اول امس|البارحة|البارحه|أمس|امس|اليوم)/g;
      for (const m of s.matchAll(relRe)) {
        const before = m.index > 0 ? s[m.index - 1] : ' ';
        const after = s[m.index + m[0].length] || ' ';
        if (/[\p{L}\p{N}]/u.test(before) || /[\p{L}\p{N}]/u.test(after)) continue;
        push(m.index, m[0].length, m[0], addDaysISO(entry, RELATIVE_DAYS.get(m[0])), 'relative', 1);
        break;
      }
      return candidates.filter((c) => c.kind === 'relative');
    }
    return accepted;
  }

  // WhatsApp export prefixes:
  //   [26/12/2026, 9:41 م] الاسم: خبز YY 5
  //   26/12/2026, 9:41 م - الاسم: خبز YY 5
  const WHATSAPP_PREFIX_RE = /^\s*\[?\s*(\d{4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}|\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4})\s*[,،]\s*\d{1,2}:\d{2}(?::\d{2})?\s*(?:ص|م|AM|PM)?\s*(?:\]|\-)\s*[^:\n]{1,40}:\s*(.*)$/i;

  function parseExpenseLine(rawLine, currentDate, forcedCategory) {
    const cleaned = normalizeDigits(rawLine)
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) return null;

    const flags = [];
    let working = cleaned;

    // Separate stuck Latin codes & numbers: e.g. "1.5YY", "2ZZ", "ZZ1", "YY2", "ZZ*"
    working = working.replace(/([A-Za-z]+\*?)(\d+(?:\.\d+)?)/g, '$1 $2');
    working = working.replace(/(\d+(?:\.\d+)?)([A-Za-z]+\*?)/g, '$1 $2');

    // Separate stuck Arabic code/item and Latin code: e.g. "توتZZ" -> "توت ZZ"
    working = working.replace(/([\u0600-\u06FF])([A-Za-z]+)/g, '$1 $2');
    working = working.replace(/([A-Za-z]+\*?)([\u0600-\u06FF])/g, '$1 $2');

    // Handle typo like "5ث" (number immediately followed by a single stray Arabic letter)
    working = working.replace(/(^|\s)(\d+(?:\.\d+)?)([\u0600-\u06FF])(?=\s|$)/g, (_, pre, num, ch) => {
      flags.push(`تم تفسير «${num}${ch}» كـ ${num}`);
      return `${pre}${num}`;
    });

    const rawTokens = working.split(/\s+/).filter(Boolean);
    let explicitCategory = forcedCategory || null;

    // Extract explicit trailing category word (e.g. طعام، تسوق، مواصلات، فواتير، صحة، أخرى)
    if (!explicitCategory && rawTokens.length > 1) {
      const lastTok = rawTokens[rawTokens.length - 1];
      if (EXPLICIT_CATEGORIES.has(lastTok)) {
        explicitCategory = EXPLICIT_CATEGORIES.get(lastTok);
        rawTokens.pop();
      }
    }

    // Identify all numeric candidate indices to handle leading quantities like "2 طبق بيض 22"
    const numericIndices = [];
    for (let i = 0; i < rawTokens.length; i++) {
      if (/^\d+(?:\.\d+)?$/.test(rawTokens[i])) numericIndices.push(i);
    }
    let priceIndex = -1;
    if (numericIndices.length === 1) {
      priceIndex = numericIndices[0];
    } else if (numericIndices.length > 1) {
      // Prefer the last numeric token that is NOT followed by a quantity unit word
      const nonQty = numericIndices.filter((idx) => !QTY_UNITS.has(rawTokens[idx + 1] || ''));
      priceIndex = nonQty.length > 0 ? nonQty[nonQty.length - 1] : numericIndices[numericIndices.length - 1];
    }

    const tags = [];
    const nameParts = [];
    let price = null;

    for (let i = 0; i < rawTokens.length; i++) {
      const tok = rawTokens[i];
      if (WEEKDAY_WORDS.has(tok)) continue;

      // Latin tag code (1 to 5 chars, optional *)
      if (/^[A-Za-z]{1,5}\*?$/.test(tok)) {
        const hadStar = tok.includes('*');
        const code = getCanonicalCode(tok);
        if (hadStar) {
          flags.push(`رمز غير معتاد «${tok}» — دُمج مع ${code}`);
        }
        if (!tags.includes(code)) tags.push(code);
        continue;
      }

      // Numeric price (chosen index only; other numbers like leading "2" in "2 طبق بيض" stay in name)
      if (i === priceIndex) {
        price = parseFloat(tok);
        continue;
      }

      // Arabic word price (only if no numeric price was chosen)
      if (price === null) {
        if (tok === 'ريالين') { price = 2; continue; }
        if ((tok === 'نص' || tok === 'نصف') && rawTokens[i + 1] === 'ريال') { price = 0.5; i++; continue; }
        if (tok === 'ربع' && rawTokens[i + 1] === 'ريال') { price = 0.25; i++; continue; }
        if (tok === 'ريال' || tok === 'ر.س') { price = 1; continue; }
      }

      // Skip standalone currency word after a number was found
      if ((tok === 'ريال' || tok === 'ر.س' || tok === 'رس') && price !== null) {
        continue;
      }

      nameParts.push(tok);
    }

    const name = nameParts.join(' ').trim();
    if (!name && price === null) return null;

    if (price === null) {
      price = 0;
      flags.push('سعر مفقود — يرجى التعديل');
    }

    return {
      id: uid(),
      date: currentDate || todayISO(),
      name: name || 'بند بدون اسم',
      price: Math.round(price * 100) / 100,
      tags,
      category: explicitCategory || detectCategory(name),
      note: '',
      raw: rawLine.trim(),
      flags,
      reviewed: false
    };
  }

  function detectDuplicates(items) {
    const highValueMap = new Map();

    // Remove same-day repeat warnings completely — repeating an item on the same day is valid!
    const cleanItems = items.map((it) => ({
      ...it,
      flags: (it.flags || []).filter((f) => !f.startsWith('احتمال تكرار') && !f.startsWith('تكرر بنفس اليوم'))
    }));

    for (const it of cleanItems) {
      const normName = it.name.trim().replace(/\s+/g, ' ');
      if (it.price >= 20) {
        const hKey = `${normName}|${it.price}`;
        if (!highValueMap.has(hKey)) highValueMap.set(hKey, []);
        highValueMap.get(hKey).push(it);
      }
    }

    for (const it of cleanItems) {
      if (it.reviewed) continue;
      if (it.price >= 20) {
        const normName = it.name.trim().replace(/\s+/g, ' ');
        const hKey = `${normName}|${it.price}`;
        const matches = highValueMap.get(hKey) || [];
        const dt = new Date(it.date + 'T00:00:00');
        const otherClose = matches.find((o) => {
          if (o.id === it.id || o.date === it.date) return false;
          const odt = new Date(o.date + 'T00:00:00');
          const diffDays = Math.abs(dt - odt) / 86400000;
          return diffDays <= 3;
        });
        if (otherClose) {
          const otherFmt = formatDateAr(otherClose.date).mini;
          it.flags.push(`احتمال تكرار مع يوم ${otherFmt}`);
        }
      }
    }

    return cleanItems;
  }

  function parseBulkText(text, fallbackDate) {
    const entryDate = fallbackDate || todayISO();
    let currentDate = entryDate;
    const parsed = [];
    let pendingFlags = [];

    const addItem = (itemText, date, forcedCategory) => {
      const item = parseExpenseLine(itemText, date, forcedCategory);
      if (!item) return null;
      if (pendingFlags.length) {
        item.flags = [...pendingFlags, ...(item.flags || [])];
        pendingFlags = [];
      }
      parsed.push(item);
      return item;
    };

    const processLine = (rawLine) => {
      const trimmed = normalizeDigits(rawLine).trim();
      if (!trimmed) return;

      // WhatsApp timestamp prefix: its date governs this message and the
      // dateless lines that follow it; the sender name is not an item.
      const wa = trimmed.match(WHATSAPP_PREFIX_RE);
      if (wa) {
        const iso = toIsoDate(wa[1], currentDate);
        if (iso) {
          currentDate = iso;
          const rest = (wa[2] || '').trim();
          if (rest) processLine(rest);
          return;
        }
        pendingFlags.push(`تاريخ غير صالح «${wa[1]}» — لم يُعتمد`);
        const rest = (wa[2] || '').trim();
        if (rest) processLine(rest);
        return;
      }

      const matches = findDateMatches(trimmed, currentDate, entryDate);
      if (matches.length === 0) {
        addItem(trimmed, currentDate);
        return;
      }

      if (matches.length === 1) {
        const m = matches[0];
        const before = cleanDateRemainder(trimmed.slice(0, m.index));
        const after = cleanDateRemainder(trimmed.slice(m.index + m.length));

        if (!m.iso) {
          // Invalid written date (e.g. 31/02/2026): never file it under a
          // rolled-over month. Keep the current section date and flag it.
          const combined = `${before} ${after}`.trim();
          if (isHeaderRemainder(combined)) {
            pendingFlags.push(`تاريخ غير صالح «${m.raw}» — لم يُعتمد، والبنود التالية في تاريخ القسم الحالي`);
          } else {
            pendingFlags.push(`تاريخ غير صالح «${m.raw}» — وُضع البند في تاريخ القسم الحالي`);
            addItem(combined, currentDate);
          }
          return;
        }

        // A trailing explicit category after the date belongs to the item.
        let forcedCategory = null;
        let combined = before;
        if (after) {
          const afterToks = after.split(/\s+/).filter(Boolean);
          if (before && afterToks.length === 1 && EXPLICIT_CATEGORIES.has(afterToks[0])) {
            forcedCategory = EXPLICIT_CATEGORIES.get(afterToks[0]);
          } else {
            combined = `${before} ${after}`.trim();
          }
        }

        // The written date governs this line AND every following dateless
        // line, whether it was a section header or inline in an item.
        currentDate = m.iso;
        if (isHeaderRemainder(combined)) return;
        addItem(combined, m.iso, forcedCategory);
        return;
      }

      // Several dates flattened onto one line: each date opens its segment.
      const beforeFirst = cleanDateRemainder(trimmed.slice(0, matches[0].index));
      if (beforeFirst && !isHeaderRemainder(beforeFirst)) {
        addItem(beforeFirst, currentDate);
      }
      for (let i = 0; i < matches.length; i++) {
        const cur = matches[i];
        const nextStart = i + 1 < matches.length ? matches[i + 1].index : trimmed.length;
        const seg = cleanDateRemainder(trimmed.slice(cur.index + cur.length, nextStart));
        if (!cur.iso) {
          pendingFlags.push(`تاريخ غير صالح «${cur.raw}» — لم يُعتمد`);
          if (seg && !isHeaderRemainder(seg)) addItem(seg, currentDate);
          continue;
        }
        currentDate = cur.iso;
        if (!seg || isHeaderRemainder(seg)) continue;
        addItem(seg, currentDate);
      }
    };

    for (const rawLine of stripBidi(text).split(/\r?\n/)) processLine(rawLine);
    return detectDuplicates(parsed);
  }

  // State Management
  function createInitialState() {
    const sampleItems = parseBulkText(SAMPLE_RAW_TEXT, '2026-09-29');
    return {
      items: sampleItems,
      accounts: structuredClone(DEFAULT_ACCOUNTS),
      settings: {
        theme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
        splitCompound: true,
        untaggedMode: 'shared_bucket', // or 'split_core'
        budgetCap: 0,
        showUsd: true
      }
    };
  }

  // ---- Data sanitization (localStorage / backup restore) ----
  // Older backups or partially-written data must never break rendering or
  // silently wipe the ledger: every external state passes through here.
  const isValidISODate = (iso) => {
    if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  };

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    const price = Number(raw.price);
    if (!name && !(Number.isFinite(price) && price > 0)) return null;
    const tags = Array.isArray(raw.tags)
      ? [...new Set(raw.tags.map(getCanonicalCode).filter(Boolean))]
      : [];
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
      name: name || 'بند بدون اسم',
      price: Number.isFinite(price) && price > 0 ? Math.round(price * 100) / 100 : 0,
      date: isValidISODate(raw.date) ? raw.date : todayISO(),
      tags,
      category: typeof raw.category === 'string' && raw.category.trim() ? raw.category.trim() : detectCategory(name),
      note: typeof raw.note === 'string' ? raw.note : '',
      flags: Array.isArray(raw.flags)
        ? raw.flags.filter((f) => typeof f === 'string' && !f.startsWith('تكرر بنفس اليوم'))
        : [],
      reviewed: raw.reviewed === true
    };
  }

  function sanitizeAccounts(raw) {
    const out = {};
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (const [key, acc] of Object.entries(raw)) {
        if (!acc || typeof acc !== 'object') continue;
        const code = getCanonicalCode(acc.code || key);
        if (!code) continue;
        out[code] = {
          code,
          label: typeof acc.label === 'string' && acc.label.trim() ? acc.label.trim() : code,
          color: /^#[0-9a-fA-F]{6}$/.test(acc.color || '')
            ? acc.color
            : PALETTE[Object.keys(out).length % PALETTE.length],
          core: acc.core === true
        };
      }
    }
    return Object.keys(out).length ? out : structuredClone(DEFAULT_ACCOUNTS);
  }

  function sanitizeSettings(raw, base = {}) {
    const s = raw && typeof raw === 'object' ? raw : {};
    return {
      theme: s.theme === 'dark' || s.theme === 'light' ? s.theme : (base.theme || 'light'),
      splitCompound: s.splitCompound !== false,
      untaggedMode: s.untaggedMode === 'split_core' ? 'split_core' : 'shared_bucket',
      budgetCap: Math.max(0, Number(s.budgetCap) || 0),
      showUsd: s.showUsd !== false
    };
  }

  // Returns a safe state, or null when the payload is not a ledger at all.
  function normalizeState(parsed, baseSettings) {
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.items)) return null;
    const seenIds = new Set();
    const items = [];
    for (const raw of parsed.items) {
      const it = sanitizeItem(raw);
      if (!it) continue;
      if (seenIds.has(it.id)) it.id = uid();
      seenIds.add(it.id);
      items.push(it);
    }
    return {
      items,
      accounts: sanitizeAccounts(parsed.accounts),
      settings: sanitizeSettings(parsed.settings, baseSettings)
    };
  }

  function loadState() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const normalized = normalizeState(JSON.parse(raw));
      if (normalized) return normalized;
      throw new Error('invalid stored state');
    } catch {
      // Preserve the unreadable payload instead of overwriting it with the
      // sample data, so nothing is lost if it can be recovered manually.
      if (raw) {
        try { localStorage.setItem(STORAGE_KEY + '_corrupt_backup', raw); } catch { /* ignore */ }
      }
      return createInitialState();
    }
  }

  let saveWarned = false;
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveWarned = false;
    } catch (e) {
      console.warn('Could not save state', e);
      if (!saveWarned) {
        saveWarned = true;
        showToast('تنبيه: تعذّر الحفظ على الجهاز — خذ نسخة احتياطية من الإعدادات');
      }
    }
  }

  // Drop legacy cloud-sync config from older versions; ledger data is untouched.
  try {
    localStorage.removeItem('farz_firebase_sync_v1');
    localStorage.removeItem('farz_client_id_v1');
  } catch { /* ignore */ }

  let state = loadState();
  let activeTagFilter = 'ALL'; // 'ALL', '__SHARED__', '__FLAGGED__', or code
  let activePeriod = 'ALL'; // 'ALL', '7D', 'YYYY-MM'
  let searchQuery = '';
  let pendingParsed = [];
  let deferredInstallPrompt = null;

  // Ensure every tag appearing in items exists in accounts
  function syncAccountsFromItems(items) {
    let added = 0;
    for (const it of items) {
      for (const code of it.tags || []) {
        if (!state.accounts[code]) {
          state.accounts[code] = {
            code,
            label: code,
            color: PALETTE[Object.keys(state.accounts).length % PALETTE.length],
            core: false
          };
          added++;
        }
      }
    }
    return added;
  }

  // Aggregation helper respecting settings
  function computeBreakdown(items) {
    const byTag = new Map();
    const byCategory = new Map();
    const byDay = new Map();
    const byItem = new Map();
    let grandTotal = 0;

    const coreCodes = Object.values(state.accounts)
      .filter((a) => a.core)
      .map((a) => a.code);

    const addTag = (k, val) => byTag.set(k, (byTag.get(k) || 0) + val);

    for (const it of items) {
      const p = Number(it.price) || 0;
      grandTotal += p;

      byDay.set(it.date, (byDay.get(it.date) || 0) + p);
      const cat = it.category || 'أخرى';
      byCategory.set(cat, (byCategory.get(cat) || 0) + p);
      const nm = it.name.trim();
      byItem.set(nm, (byItem.get(nm) || 0) + p);

      const tags = it.tags || [];
      if (tags.length === 0) {
        if (state.settings.untaggedMode === 'split_core' && coreCodes.length > 0) {
          const share = p / coreCodes.length;
          coreCodes.forEach((c) => addTag(c, share));
        } else {
          addTag('__SHARED__', p);
        }
      } else if (tags.length === 1) {
        addTag(tags[0], p);
      } else {
        if (state.settings.splitCompound) {
          const share = p / tags.length;
          tags.forEach((c) => addTag(c, share));
        } else {
          addTag(tags.join(' '), p);
        }
      }
    }

    return { grandTotal, byTag, byCategory, byDay, byItem };
  }

  // Toast helper
  let toastTimer = null;
  // Optional action (e.g. «تراجع» after a delete) shown inside the toast.
  function showToast(msg, actionLabel, onAction) {
    const el = document.getElementById('toast');
    const textEl = document.getElementById('toastText');
    const btn = document.getElementById('toastAction');
    if (textEl) textEl.textContent = msg;
    else el.textContent = msg;
    if (btn) {
      if (actionLabel && typeof onAction === 'function') {
        btn.textContent = actionLabel;
        btn.classList.remove('hidden');
        btn.onclick = () => {
          clearTimeout(toastTimer);
          el.classList.add('hidden');
          onAction();
        };
      } else {
        btn.classList.add('hidden');
        btn.onclick = null;
      }
    }
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), actionLabel ? 6000 : 2400);
  }

  // Snapshot-based undo for destructive actions (delete / clear / replace).
  function toastWithUndo(msg, snapshotItems) {
    showToast(msg, 'تراجع', () => {
      state.items = snapshotItems;
      syncAccountsFromItems(state.items);
      saveState();
      renderAll();
      showToast('تم التراجع ✓');
    });
  }

  // Theme
  function applyTheme() {
    const t = state.settings.theme;
    document.documentElement.setAttribute('data-theme', t);
    document.getElementById('themeIconMoon').classList.toggle('hidden', t === 'dark');
    document.getElementById('themeIconSun').classList.toggle('hidden', t !== 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#0c1413' : '#0f766e');
  }

  // Filtering helpers
  // Arabic-friendly search: unify hamza/taa-marbuta/alef-maqsura, strip
  // diacritics and tatweel, and accept Arabic-Indic digits (٢٥ = 25).
  const normalizeSearchText = (str) =>
    normalizeDigits(str)
      .toLowerCase()
      .replace(/[ً-ٰٟ]/g, '')
      .replace(/ـ/g, '')
      .replace(/[إأآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي');

  function getFilteredItems() {
    const q = normalizeSearchText(searchQuery.trim());
    return state.items.filter((it) => {
      const tags = it.tags || [];
      if (activeTagFilter === '__SHARED__' && tags.length > 0) return false;
      if (activeTagFilter === '__FLAGGED__' && (it.reviewed || !it.flags?.length)) return false;
      if (activeTagFilter !== 'ALL' && activeTagFilter !== '__SHARED__' && activeTagFilter !== '__FLAGGED__') {
        if (!tags.includes(activeTagFilter)) return false;
      }
      if (q) {
        const labels = tags.map((c) => getAccountDisplay(c).label).join(' ');
        const hay = normalizeSearchText(
          `${it.name} ${it.date} ${it.category || ''} ${tags.join(' ')} ${labels} ${it.note || ''} ${fmtNum(it.price)}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getPeriodItems() {
    if (activePeriod === 'ALL') return state.items;
    if (activePeriod === '7D') {
      const dates = [...new Set(state.items.map((i) => i.date))].sort();
      const latest = dates[dates.length - 1];
      if (!latest) return [];
      const cutoff = new Date(latest + 'T00:00:00');
      cutoff.setDate(cutoff.getDate() - 6);
      return state.items.filter((i) => new Date(i.date + 'T00:00:00') >= cutoff);
    }
    return state.items.filter((i) => i.date.startsWith(activePeriod));
  }

  // Rendering: Ledger View
  function renderLedger() {
    const allBreakdown = computeBreakdown(state.items);
    const daysSet = new Set(state.items.map((i) => i.date));

    document.getElementById('heroTotal').textContent = fmtPrice(allBreakdown.grandTotal);
    const heroUsdEl = document.getElementById('heroUsd');
    if (heroUsdEl) {
      if (state.settings.showUsd) {
        heroUsdEl.textContent = fmtUsd(allBreakdown.grandTotal);
        heroUsdEl.classList.remove('hidden');
      } else {
        heroUsdEl.classList.add('hidden');
      }
    }
    document.getElementById('heroCount').textContent = state.items.length;
    document.getElementById('heroDays').textContent = daysSet.size;
    const avgEl = document.getElementById('heroAvg');
    if (avgEl) avgEl.textContent = daysSet.size ? fmtNum(allBreakdown.grandTotal / daysSet.size) : '0';
    document.getElementById('headerSub').textContent = `${state.items.length} بند • ${daysSet.size} أيام`;

    // Budget cap progress bar
    const cap = Number(state.settings.budgetCap) || 0;
    const budgetWrap = document.getElementById('heroBudgetWrap');
    if (budgetWrap) {
      if (cap > 0) {
        const pctRaw = (allBreakdown.grandTotal / cap) * 100;
        const pctDisplay = Math.round(pctRaw);
        const pctWidth = Math.min(100, Math.max(2, pctRaw));
        const remaining = cap - allBreakdown.grandTotal;
        const tone = pctRaw >= 95 ? 'over' : pctRaw >= 75 ? 'warn' : 'ok';
        budgetWrap.classList.remove('hidden');
        budgetWrap.className = `hero-budget ${tone}`;
        document.getElementById('heroBudgetText').textContent = remaining >= 0
          ? `سقف المصروف: ${fmtNum(cap)} ر.س • المتبقي: ${fmtNum(remaining)} ر.س`
          : `تجاوزت السقف (${fmtNum(cap)} ر.س) بمقدار ${fmtNum(Math.abs(remaining))} ر.س`;
        document.getElementById('heroBudgetPill').textContent = `${pctDisplay}%`;
        document.getElementById('heroBudgetFill').style.width = `${pctWidth}%`;
      } else {
        budgetWrap.classList.add('hidden');
      }
    }

    // Stacked bar & legend
    const entries = [...allBreakdown.byTag.entries()].sort((a, b) => b[1] - a[1]);
    const barEl = document.getElementById('heroBreakdownBar');
    const legEl = document.getElementById('heroLegend');
    barEl.innerHTML = '';
    legEl.innerHTML = '';

    if (allBreakdown.grandTotal > 0) {
      // Segments must be exactly proportional to value. flex-grow = value
      // with flex-basis 0 distributes the bar (minus the 2px gaps) by share;
      // the old width% with a 2% floor inflated tiny accounts, overflowed
      // 100%, and flex then squeezed the big segments, flattening the real
      // differences. Anything past the top 6 is grouped as «أخرى» so the
      // segments still sum to the grand total.
      const visible = entries.slice(0, 6);
      const restTotal = entries.slice(6).reduce((sum, [, v]) => sum + v, 0);
      if (restTotal > 0) visible.push(['__OTHER__', restTotal]);

      for (const [k, val] of visible) {
        if (!(val > 0)) continue;
        const pct = (val / allBreakdown.grandTotal) * 100;
        const pctLabel = `${pct < 1 ? pct.toFixed(2) : pct.toFixed(1)}%`;
        const info = k === '__OTHER__'
          ? { label: 'أخرى', color: '#94a3b8' }
          : k.includes(' ')
            ? { label: k, color: '#0ea5e9' }
            : getAccountDisplay(k);
        const color = heroSegmentColor(k === '__SHARED__' ? '#99f6e4' : info.color);
        const segLabel = `${info.label}: ${fmtMoney(val)} ر.س (${pctLabel})`;

        const seg = document.createElement('div');
        seg.className = 'stacked-seg';
        seg.style.flex = `${val} 1 0px`;
        seg.style.background = color;
        seg.title = segLabel;
        seg.setAttribute('role', 'img');
        seg.setAttribute('aria-label', segLabel);
        barEl.appendChild(seg);

        const li = document.createElement('span');
        li.className = 'mini-legend-item';
        li.innerHTML = `<span class="legend-dot" style="background:${color}"></span>${escapeHtml(info.label)}: ${fmtMoney(val)} · ${pctLabel}`;
        legEl.appendChild(li);
      }
    }

    // Review banner
    const flaggedItems = state.items.filter((i) => !i.reviewed && i.flags?.length);
    const banner = document.getElementById('reviewBanner');
    if (flaggedItems.length > 0 && activeTagFilter !== '__FLAGGED__') {
      banner.classList.remove('hidden');
      document.getElementById('reviewTitle').textContent = `${flaggedItems.length} بنود تحتاج مراجعة سريعة`;
      const preview = [...new Set(flaggedItems.map((f) => f.flags[0]))].slice(0, 2).join(' • ');
      document.getElementById('reviewDesc').textContent = preview;
    } else {
      banner.classList.add('hidden');
    }

    // Filter chips
    const strip = document.getElementById('tagFilterStrip');
    const usedCodes = [...new Set(state.items.flatMap((i) => i.tags))].sort();
    let chipsHtml = `<button type="button" class="chip ${activeTagFilter === 'ALL' ? 'active' : ''}" data-filter="ALL" aria-pressed="${activeTagFilter === 'ALL'}">الكل (${state.items.length})</button>`;
    if (flaggedItems.length > 0) {
      chipsHtml += `<button type="button" class="chip chip-warn ${activeTagFilter === '__FLAGGED__' ? 'active' : ''}" data-filter="__FLAGGED__" aria-pressed="${activeTagFilter === '__FLAGGED__'}">للمراجعة (${flaggedItems.length})</button>`;
    }
    const sharedCount = state.items.filter((i) => i.tags.length === 0).length;
    if (sharedCount > 0) {
      chipsHtml += `<button type="button" class="chip ${activeTagFilter === '__SHARED__' ? 'active' : ''}" data-filter="__SHARED__" aria-pressed="${activeTagFilter === '__SHARED__'}"><span class="chip-dot" style="background:${SHARED_COLOR}"></span>عام / مشترك</button>`;
    }
    for (const c of usedCodes) {
      const acc = getAccountDisplay(c);
      chipsHtml += `<button type="button" class="chip ${activeTagFilter === c ? 'active' : ''}" data-filter="${escapeHtml(c)}" aria-pressed="${activeTagFilter === c}"><span class="chip-dot" style="background:${acc.color}"></span>${escapeHtml(acc.label)}</button>`;
    }
    strip.innerHTML = chipsHtml;
    strip.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTagFilter = btn.dataset.filter;
        renderLedger();
      });
    });

    // Grouped days
    const filtered = getFilteredItems();
    const listEl = document.getElementById('ledgerList');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><strong>لا توجد بنود مطابقة</strong></div>`;
      return;
    }

    const groups = new Map();
    for (const it of filtered) {
      if (!groups.has(it.date)) groups.set(it.date, []);
      groups.get(it.date).push(it);
    }

    const sortedDates = [...groups.keys()].sort((a, b) => b.localeCompare(a));
    listEl.innerHTML = sortedDates.map((date) => {
      const dayItems = groups.get(date);
      const dayTotal = dayItems.reduce((s, x) => s + (Number(x.price) || 0), 0);
      const dInfo = formatDateAr(date);

      const rowsHtml = dayItems.map((it) => {
        const hasFlag = !it.reviewed && it.flags?.length;
        const tagsHtml = it.tags.length === 0
          ? `<span class="tag-pill" style="background:${SHARED_COLOR}">مشترك</span>`
          : it.tags.map((c) => {
              const acc = getAccountDisplay(c);
              return `<span class="tag-pill" style="background:${acc.color}">${escapeHtml(acc.label)}</span>`;
            }).join('');
        const flagHtml = hasFlag
          ? `<span class="flag-pill">⚠ ${escapeHtml(it.flags[0])}</span>`
          : '';
        const usdHtml = state.settings.showUsd
          ? `<span class="item-usd">${fmtUsd(it.price)}</span>`
          : '';

        return `
          <div class="item-row ${hasFlag ? 'has-flag' : ''}" data-id="${escapeHtml(it.id)}" tabindex="0" role="button" aria-label="تعديل ${escapeHtml(it.name)}">
            <div class="item-main">
              <div class="item-title-line">
                <span class="item-name">${escapeHtml(it.name)}</span>
                ${tagsHtml}
              </div>
              <div class="item-meta">
                <span>${escapeHtml(it.category || 'أخرى')}</span>
                ${it.note ? `<span>• ${escapeHtml(it.note)}</span>` : ''}
                ${flagHtml}
              </div>
            </div>
            <div class="item-price-col">
              <div class="item-price">${fmtPrice(it.price)} <small>ر.س</small></div>
              ${usdHtml}
            </div>
            <div class="item-quick-actions">
              <button type="button" class="row-action-btn row-edit-btn" data-edit="${escapeHtml(it.id)}" title="تعديل" aria-label="تعديل البند">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              </button>
              <button type="button" class="row-action-btn row-del-btn" data-del="${escapeHtml(it.id)}" title="حذف سريع" aria-label="حذف البند">×</button>
            </div>
          </div>`;
      }).join('');

      return `
        <article class="day-card">
          <div class="day-head">
            <div class="day-head-title">
              <span>${escapeHtml(dInfo.dayName)}</span>
              <span class="day-head-date">${escapeHtml(dInfo.short)}</span>
            </div>
            <span class="day-total">${fmtPrice(dayTotal)} ر.س</span>
          </div>
          ${rowsHtml}
        </article>`;
    }).join('');

    listEl.querySelectorAll('.item-row').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.row-action-btn')) return;
        openEditModal(row.dataset.id);
      });
      row.addEventListener('keydown', (e) => {
        if (e.target !== row) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEditModal(row.dataset.id);
        }
      });
    });
    listEl.querySelectorAll('.row-edit-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openEditModal(btn.dataset.edit);
      });
    });
    listEl.querySelectorAll('.row-del-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.del;
        const target = state.items.find((x) => x.id === id);
        if (!target) return;
        const snapshot = structuredClone(state.items);
        state.items = detectDuplicates(state.items.filter((x) => x.id !== id));
        saveState();
        renderAll();
        toastWithUndo(`تم حذف: ${target.name}`, snapshot);
      });
    });
  }

  // Rendering: Reports View
  function renderReports() {
    const months = [...new Set(state.items.map((i) => i.date.slice(0, 7)))].sort().reverse();
    const pStrip = document.getElementById('periodStrip');
    let pHtml = `<button type="button" class="chip ${activePeriod === 'ALL' ? 'active' : ''}" data-period="ALL" aria-pressed="${activePeriod === 'ALL'}">الكل</button>`;
    pHtml += `<button type="button" class="chip ${activePeriod === '7D' ? 'active' : ''}" data-period="7D" aria-pressed="${activePeriod === '7D'}">آخر 7 أيام</button>`;
    for (const m of months) {
      pHtml += `<button type="button" class="chip ${activePeriod === m ? 'active' : ''}" data-period="${m}" aria-pressed="${activePeriod === m}">${m}</button>`;
    }
    pStrip.innerHTML = pHtml;
    pStrip.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePeriod = btn.dataset.period;
        renderReports();
      });
    });

    document.getElementById('splitCompoundToggle').checked = state.settings.splitCompound;

    const items = getPeriodItems();
    const bd = computeBreakdown(items);
    document.getElementById('reportGrandTotal').textContent = `${fmtMoney(bd.grandTotal)} ر.س`;

    // By tag
    const tagEl = document.getElementById('reportByTag');
    const tagEntries = [...bd.byTag.entries()].sort((a, b) => b[1] - a[1]);
    if (tagEntries.length === 0) {
      tagEl.innerHTML = `<p class="muted small">لا توجد بيانات في هذه الفترة.</p>`;
    } else {
      const maxVal = tagEntries[0][1] || 1;
      tagEl.innerHTML = tagEntries.map(([k, v]) => {
        const info = k.includes(' ') ? { label: k, color: '#0ea5e9' } : getAccountDisplay(k);
        const pct = bd.grandTotal > 0 ? Math.round((v / bd.grandTotal) * 100) : 0;
        const barW = Math.max(3, (v / maxVal) * 100);
        return `
          <div class="bar-row">
            <div class="bar-meta">
              <span class="bar-label"><span class="legend-dot" style="background:${info.color}"></span>${escapeHtml(info.label)}</span>
              <span class="bar-val">${fmtNum(v)} ر.س <small>(${pct}%)</small></span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${barW}%;background:${info.color}"></div></div>
          </div>`;
      }).join('');
    }

    // Daily Chart
    const dayEntries = [...bd.byDay.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const chartEl = document.getElementById('dailyChart');
    if (dayEntries.length === 0) {
      chartEl.innerHTML = `<p class="muted small">لا توجد أيام مسجلة.</p>`;
      document.getElementById('reportDailyAvg').textContent = '';
    } else {
      const maxDay = Math.max(...dayEntries.map((d) => d[1]), 1);
      const avg = bd.grandTotal / dayEntries.length;
      const maxBarPx = window.innerWidth >= 1024 ? 175 : 112;
      document.getElementById('reportDailyAvg').textContent = `المتوسط اليومي: ${fmtNum(avg)} ر.س`;
      chartEl.innerHTML = `<div class="chart-bars">${dayEntries.map(([date, val]) => {
        const h = Math.max(6, Math.round((val / maxDay) * maxBarPx));
        return `
          <div class="chart-col">
            <span class="chart-col-val">${fmtNum(val)}</span>
            <div class="chart-col-bar" style="height:${h}px"></div>
            <span class="chart-col-date">${formatDateAr(date).mini}</span>
          </div>`;
      }).join('')}</div>`;
    }

    // Categories
    const catEl = document.getElementById('reportByCategory');
    const catEntries = [...bd.byCategory.entries()].sort((a, b) => b[1] - a[1]);
    const catColors = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#64748b'];
    catEl.innerHTML = catEntries.length === 0
      ? `<p class="muted small">لا توجد تصنيفات.</p>`
      : catEntries.map(([c, v], idx) => {
          const pct = bd.grandTotal > 0 ? Math.round((v / bd.grandTotal) * 100) : 0;
          const color = catColors[idx % catColors.length];
          return `
            <div class="bar-row">
              <div class="bar-meta">
                <span class="bar-label">${escapeHtml(c)}</span>
                <span class="bar-val">${fmtNum(v)} <small>(${pct}%)</small></span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, pct)}%;background:${color}"></div></div>
            </div>`;
        }).join('');

    // Top Items
    const topEl = document.getElementById('reportTopItems');
    const topEntries = [...bd.byItem.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7);
    topEl.innerHTML = topEntries.length === 0
      ? `<p class="muted small">لا توجد أصناف.</p>`
      : topEntries.map(([nm, v], idx) => `
          <div class="rank-row">
            <span><span class="rank-num">${idx + 1}</span>${escapeHtml(nm)}</span>
            <strong>${fmtNum(v)} ر.س</strong>
          </div>`).join('');

    // WhatsApp settlement text
    const waText = buildWhatsappSummary(items, bd);
    document.getElementById('whatsappPreview').textContent = waText;
    const badge = document.getElementById('sharePeriodBadge');
    if (badge) {
      const dates = [...new Set(items.map((i) => i.date))].sort();
      badge.textContent = dates.length === 0 ? ''
        : dates.length === 1 ? formatDateAr(dates[0]).short
        : `${formatDateAr(dates[0]).mini} ← ${formatDateAr(dates[dates.length - 1]).mini}`;
    }
  }

  function buildWhatsappSummary(items, bd) {
    if (items.length === 0) return 'لا توجد بنود في هذه الفترة.';
    const dates = [...new Set(items.map((i) => i.date))].sort();
    const from = formatDateAr(dates[0]).short;
    const to = formatDateAr(dates[dates.length - 1]).short;
    const period = dates.length === 1 ? from : `${from} ← ${to}`;
    const lines = [
      `📊 *ملخص مصروفات SARF*`,
      `${period} • ${dayCountAr(dates.length)} • ${itemCountAr(items.length)}`,
      ''
    ];

    const tagEntries = [...bd.byTag.entries()].sort((a, b) => b[1] - a[1]);
    for (const [k, v] of tagEntries) {
      const label = k.includes(' ') ? k : getAccountDisplay(k).label;
      lines.push(`• ${label}: *${fmtMoney(v)} ر.س*`);
    }

    lines.push('');
    lines.push(`💰 *الإجمالي: ${fmtMoney(bd.grandTotal)} ر.س*`);

    const flagged = items.filter((i) => !i.reviewed && i.flags?.length);
    if (flagged.length > 0) {
      lines.push('');
      lines.push(`⚠️ *للمراجعة (${flagged.length}):*`);
      flagged.slice(0, 5).forEach((f) => {
        lines.push(`- ${formatDateAr(f.date).mini} | ${f.name} (${fmtMoney(f.price)}): ${f.flags[0]}`);
      });
    }

    return lines.join('\n');
  }

  // Rendering: Settings View
  function renderSettings() {
    const editor = document.getElementById('accountsEditor');
    const codes = Object.keys(state.accounts).sort();
    editor.innerHTML = codes.map((c) => {
      const acc = state.accounts[c];
      return `
        <div class="acc-row" data-code="${escapeHtml(c)}">
          <input type="color" class="acc-color" value="${escapeHtml(acc.color)}" aria-label="لون ${escapeHtml(c)}" />
          <div class="acc-code-badge">${escapeHtml(c)}</div>
          <input type="text" class="acc-label-input" value="${escapeHtml(acc.label)}" placeholder="الاسم" />
          <button type="button" class="icon-btn acc-del-btn" title="حذف الرمز">×</button>
        </div>`;
    }).join('');

    editor.querySelectorAll('.acc-row').forEach((row) => {
      const code = row.dataset.code;
      row.querySelector('.acc-color').addEventListener('input', (e) => {
        state.accounts[code].color = e.target.value;
        saveState();
        renderAll();
      });
      row.querySelector('.acc-label-input').addEventListener('change', (e) => {
        state.accounts[code].label = e.target.value.trim() || code;
        saveState();
        renderLedger();
        renderReports();
        showToast('تم تحديث اسم الحساب');
      });
      row.querySelector('.acc-del-btn').addEventListener('click', () => {
        delete state.accounts[code];
        saveState();
        renderAll();
      });
    });

    // Budget cap & USD display settings
    const capInput = document.getElementById('budgetCapInput');
    const usdToggle = document.getElementById('showUsdToggle');
    const bStatus = document.getElementById('budgetStatusCard');
    const cap = Number(state.settings.budgetCap) || 0;
    if (capInput && document.activeElement !== capInput) capInput.value = cap > 0 ? cap : '';
    if (usdToggle) usdToggle.checked = !!state.settings.showUsd;
    if (bStatus) {
      if (cap > 0) {
        const total = state.items.reduce((s, x) => s + (Number(x.price) || 0), 0);
        const pct = Math.round((total / cap) * 100);
        const rem = cap - total;
        bStatus.classList.remove('hidden');
        bStatus.innerHTML = rem >= 0
          ? `المصروف الحالي: <strong>${fmtPrice(total)} ر.س</strong> (${pct}%) — المتبقي <strong>${fmtPrice(rem)} ر.س</strong>`
          : `تجاوزت السقف بمقدار <strong>${fmtPrice(Math.abs(rem))} ر.س</strong> (${pct}%)`;
      } else {
        bStatus.classList.add('hidden');
      }
    }
  }

  function renderAll() {
    applyTheme();
    renderLedger();
    renderReports();
    renderSettings();
  }

  // Edit Modal
  let lastFocusedEl = null;
  function openEditModal(id) {
    const it = state.items.find((x) => x.id === id);
    if (!it) return;
    document.getElementById('editItemId').value = it.id;
    document.getElementById('editItemName').value = it.name;
    document.getElementById('editItemPrice').value = it.price;
    document.getElementById('editItemDate').value = it.date;
    document.getElementById('editItemTags').value = (it.tags || []).join(' ');
    document.getElementById('editItemCategory').value = it.category || 'أخرى';
    document.getElementById('editItemNote').value = it.note || '';

    const flagBox = document.getElementById('editFlagBox');
    if (!it.reviewed && it.flags?.length) {
      flagBox.classList.remove('hidden');
      document.getElementById('editFlagText').textContent = it.flags.join(' • ');
    } else {
      flagBox.classList.add('hidden');
    }

    lastFocusedEl = document.activeElement;
    document.getElementById('editModal').classList.remove('hidden');
    document.getElementById('editItemName').focus();
    document.getElementById('editItemName').select?.();
  }

  function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    if (lastFocusedEl && document.contains(lastFocusedEl)) lastFocusedEl.focus?.();
    lastFocusedEl = null;
  }

  // Navigation
  function switchView(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const isActive = b.dataset.view === viewName;
      b.classList.toggle('active', isActive);
      if (isActive) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    if (viewName === 'reports') renderReports();
    if (viewName === 'settings') renderSettings();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Preview rendering for Smart Paste
  function renderParsePreview() {
    const card = document.getElementById('parsePreviewCard');
    if (pendingParsed.length === 0) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');
    const total = pendingParsed.reduce((s, i) => s + i.price, 0);
    const datesCount = new Set(pendingParsed.map((i) => i.date)).size;
    const flagged = pendingParsed.filter((i) => i.flags?.length);

    document.getElementById('previewSummaryTitle').textContent = `تم استخراج ${itemCountAr(pendingParsed.length)}`;
    const distEl = document.getElementById('previewDateDist');
    if (distEl) {
      const counts = new Map();
      for (const it of pendingParsed) counts.set(it.date, (counts.get(it.date) || 0) + 1);
      distEl.innerHTML = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]))
        .map(([d, c]) => `<span class="dist-chip">${formatDateAr(d).mini} · ${c}</span>`).join('');
    }
    document.getElementById('previewSummarySub').textContent = `${dayCountAr(datesCount)} • الإجمالي: ${fmtMoney(total)} ر.س`;

    const warnEl = document.getElementById('parseWarnings');
    if (flagged.length > 0) {
      warnEl.classList.remove('hidden');
      warnEl.innerHTML = flagged.slice(0, 6).map((f) =>
        `<div class="warn-item"><strong>${formatDateAr(f.date).mini} — ${escapeHtml(f.name)}:</strong> ${escapeHtml(f.flags.join(' • '))}</div>`
      ).join('');
    } else {
      warnEl.classList.add('hidden');
    }

    const byDate = new Map();
    for (const it of pendingParsed) {
      if (!byDate.has(it.date)) byDate.set(it.date, []);
      byDate.get(it.date).push(it);
    }
    const orderedDates = [...byDate.keys()].sort((a, b) => a.localeCompare(b));
    document.getElementById('parsePreviewList').innerHTML = orderedDates.map((date) => {
      const group = byDate.get(date);
      const daySum = group.reduce((s, x) => s + x.price, 0);
      const dInfo = formatDateAr(date);
      const rows = group.map((it) => {
        const tagsHtml = it.tags.length === 0
          ? `<span class="tag-pill" style="background:${SHARED_COLOR}">مشترك</span>`
          : it.tags.map((c) => `<span class="tag-pill" style="background:${getAccountDisplay(c).color}">${escapeHtml(c)}</span>`).join('');
        return `
          <div class="preview-row ${it.flags?.length ? 'flagged' : ''}">
            <span class="preview-name">${escapeHtml(it.name)} ${it.flags?.length ? '⚠️' : ''}</span>
            <span>${tagsHtml}</span>
            <span class="preview-price">${fmtMoney(it.price)} ر.س</span>
          </div>`;
      }).join('');
      return `
        <div class="preview-day-group">
          <div class="preview-day-head">
            <span>${escapeHtml(dInfo.dayName)} • ${escapeHtml(dInfo.short)} <small>(${group.length} بنود)</small></span>
            <strong>${fmtMoney(daySum)} ر.س</strong>
          </div>
          ${rows}
        </div>`;
    }).join('');
  }

  // Export CSV (Excel friendly with UTF-8 BOM)
  function exportCSV() {
    const items = [...getPeriodItems()].sort((a, b) => a.date.localeCompare(b.date));
    const header = ['التاريخ', 'الصنف', 'السعر', 'الرموز', 'التصنيف', 'ملاحظات', 'تنبيه'];
    const rows = items.map((i) => [
      i.date,
      i.name,
      fmtNum(i.price),
      (i.tags || []).length ? i.tags.join(' ') : 'مشترك',
      i.category || '',
      i.note || '',
      (!i.reviewed && i.flags?.length) ? i.flags.join(' | ') : ''
    ]);
    // Neutralize spreadsheet formula injection (=, +, -, @ at cell start).
    const cell = (v) => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const csv = '\uFEFF' + [header, ...rows]
      .map((r) => r.map(cell).join(','))
      .join('\r\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sarf-expenses-${todayISO()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('تم تصدير ملف Excel (CSV)');
  }

  // Wire up events
  function bindEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Theme toggle
    document.getElementById('themeBtn').addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    // Review banner filter button
    document.getElementById('reviewFilterBtn').addEventListener('click', () => {
      activeTagFilter = '__FLAGGED__';
      renderLedger();
    });

    // Quick add — intercept multi-line / dated paste so it never lumps days together!
    const quickInputEl = document.getElementById('quickAddInput');
    quickInputEl.addEventListener('paste', (e) => {
      const text = e.clipboardData?.getData('text') || '';
      if (!text) return;
      const hasNewline = /\r?\n/.test(text.trim());
      const hasDate = findDateMatches(text, todayISO(), todayISO()).length > 0;
      if (hasNewline || hasDate) {
        e.preventDefault();
        quickInputEl.value = '';
        const pasteEl = document.getElementById('pasteInput');
        pasteEl.value = text;
        switchView('paste');
        pendingParsed = parseBulkText(text, todayISO());
        if (pendingParsed.length > 0) {
          const daysCount = new Set(pendingParsed.map((x) => x.date)).size;
          renderParsePreview();
          showToast(`تم فصل القائمة تلقائيًا: ${dayCountAr(daysCount)} ✓`);
        }
      }
    });

    document.getElementById('quickAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('quickAddInput');
      const val = input.value.trim();
      if (!val) return;
      const parsedList = parseBulkText(val, todayISO());
      if (!parsedList.length) {
        showToast('تعذّر قراءة البند — جرّب مثل: مسحب YY 2');
        return;
      }
      state.items.push(...parsedList);
      syncAccountsFromItems(parsedList);
      state.items = detectDuplicates(state.items);
      saveState();
      input.value = '';
      renderAll();
      if (parsedList.length === 1) {
        const it = parsedList[0];
        showToast(`تمت إضافة: ${it.name} (${fmtPrice(it.price)} ر.س)`);
      } else {
        showToast(`تمت إضافة ${parsedList.length} بنود ✓`);
      }
    });

    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderLedger();
    });

    // Smart paste — auto-analyze on paste
    document.getElementById('pasteInput').addEventListener('paste', () => {
      setTimeout(() => {
        const txt = document.getElementById('pasteInput').value.trim();
        if (!txt) return;
        pendingParsed = parseBulkText(txt, todayISO());
        if (pendingParsed.length > 0) {
          renderParsePreview();
          const daysCount = new Set(pendingParsed.map((x) => x.date)).size;
          showToast(`تم تحليل ${itemCountAr(pendingParsed.length)} في ${dayCountAr(daysCount)}`);
        }
      }, 30);
    });

    // Smart paste
    document.getElementById('parseBtn').addEventListener('click', () => {
      const txt = document.getElementById('pasteInput').value.trim();
      if (!txt) { showToast('الصق نصًا أولًا للتحليل'); return; }
      pendingParsed = parseBulkText(txt, todayISO());
      if (pendingParsed.length === 0) {
        showToast('لم يتم العثور على بنود قابلة للتحليل');
        return;
      }
      renderParsePreview();
      document.getElementById('parsePreviewCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('loadSampleTextBtn').addEventListener('click', () => {
      document.getElementById('pasteInput').value = SAMPLE_RAW_TEXT;
      pendingParsed = parseBulkText(SAMPLE_RAW_TEXT, '2026-09-29');
      renderParsePreview();
      showToast('تم تحميل المثال وتحليله');
    });

    document.getElementById('clearPasteBtn').addEventListener('click', () => {
      document.getElementById('pasteInput').value = '';
      pendingParsed = [];
      renderParsePreview();
    });

    document.getElementById('commitParsedBtn').addEventListener('click', () => {
      if (!pendingParsed.length) return;
      const replace = document.getElementById('replaceModeToggle').checked;
      if (replace && state.items.length &&
          !confirm(`سيتم استبدال السجل الحالي (${state.items.length} بندًا) بالبنود الجديدة. متابعة؟`)) return;
      const snapshot = structuredClone(state.items);
      state.items = replace ? [...pendingParsed] : [...state.items, ...pendingParsed];
      syncAccountsFromItems(pendingParsed);
      state.items = detectDuplicates(state.items);
      saveState();
      const count = pendingParsed.length;
      pendingParsed = [];
      document.getElementById('pasteInput').value = '';
      document.getElementById('replaceModeToggle').checked = false;
      renderParsePreview();
      renderAll();
      switchView('ledger');
      toastWithUndo(`تم اعتماد ${count} بندًا بنجاح ✓`, snapshot);
    });

    // Reports controls
    document.getElementById('splitCompoundToggle').addEventListener('change', (e) => {
      state.settings.splitCompound = e.target.checked;
      saveState();
      renderLedger();
      renderReports();
    });

    document.getElementById('copyWhatsappBtn').addEventListener('click', async () => {
      const txt = document.getElementById('whatsappPreview').textContent;
      try {
        await navigator.clipboard.writeText(txt);
        showToast('تم نسخ ملخص الواتساب ✓');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('تم نسخ الملخص ✓');
      }
    });

    document.getElementById('shareWhatsappBtn').addEventListener('click', async () => {
      const txt = document.getElementById('whatsappPreview').textContent;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'ملخص مصروفات SARF', text: txt });
        } catch { /* cancelled */ }
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
      }
    });

    document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);

    // Settings: add account
    document.getElementById('addAccountForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = getCanonicalCode(document.getElementById('newAccCode').value);
      const label = document.getElementById('newAccName').value.trim();
      if (!code || !label) return;
      state.accounts[code] = {
        code,
        label,
        color: PALETTE[Object.keys(state.accounts).length % PALETTE.length],
        core: true
      };
      document.getElementById('newAccCode').value = '';
      document.getElementById('newAccName').value = '';
      saveState();
      renderAll();
      showToast(`تم إضافة الحساب: ${label}`);
    });

    // Budget cap & USD display listeners
    document.getElementById('budgetCapInput')?.addEventListener('input', (e) => {
      const val = Math.max(0, parseFloat(e.target.value) || 0);
      state.settings.budgetCap = val;
      saveState();
      renderLedger();
      renderSettings();
    });

    document.getElementById('showUsdToggle')?.addEventListener('change', (e) => {
      state.settings.showUsd = e.target.checked;
      saveState();
      renderLedger();
      showToast(e.target.checked ? 'تم تفعيل عرض USD' : 'تم إخفاء عرض USD');
    });

    // Backup / restore / reset
    document.getElementById('backupJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sarf-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('تم حفظ النسخة الاحتياطية');
    });

    document.getElementById('restoreJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const normalized = normalizeState(JSON.parse(reader.result), state.settings);
          if (!normalized) throw new Error('invalid');
          if (!confirm(`استعادة ${normalized.items.length} بندًا من النسخة الاحتياطية بدل السجل الحالي (${state.items.length} بندًا)؟`)) return;
          const previous = structuredClone(state);
          state = normalized;
          syncAccountsFromItems(state.items);
          activeTagFilter = 'ALL';
          saveState();
          renderAll();
          showToast('تمت استعادة البيانات بنجاح ✓', 'تراجع', () => {
            state = previous;
            saveState();
            renderAll();
            showToast('تم التراجع عن الاستعادة ✓');
          });
        } catch {
          showToast('ملف النسخة الاحتياطية غير صالح');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('resetDemoBtn').addEventListener('click', () => {
      state = createInitialState();
      activeTagFilter = 'ALL';
      saveState();
      renderAll();
      showToast('تم استرجاع بيانات المثال');
    });

    document.getElementById('clearAllBtn').addEventListener('click', () => {
      if (!state.items.length) { showToast('السجل فارغ أصلًا'); return; }
      if (!confirm(`هل تريد مسح جميع البنود المسجلة (${state.items.length} بندًا)؟`)) return;
      const snapshot = structuredClone(state.items);
      state.items = [];
      activeTagFilter = 'ALL';
      saveState();
      renderAll();
      toastWithUndo('تم مسح السجل', snapshot);
    });

    // Edit Modal
    document.getElementById('editBackdrop').addEventListener('click', closeEditModal);
    document.getElementById('closeEditBtn').addEventListener('click', closeEditModal);
    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('editModal');
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') { closeEditModal(); return; }
      if (e.key !== 'Tab') return;
      // Keep keyboard focus inside the dialog while it is open.
      const focusables = [...modal.querySelectorAll('button, input, select, textarea, [tabindex]')]
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    document.getElementById('resolveFlagBtn').addEventListener('click', () => {
      const id = document.getElementById('editItemId').value;
      const it = state.items.find((x) => x.id === id);
      if (it) {
        it.reviewed = true;
        it.flags = [];
        saveState();
        document.getElementById('editFlagBox').classList.add('hidden');
        renderAll();
        showToast('تم اعتماد المراجعة ✓');
      }
    });

    document.getElementById('editItemForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('editItemId').value;
      const it = state.items.find((x) => x.id === id);
      if (!it) return;
      it.name = document.getElementById('editItemName').value.trim();
      it.price = parseFloat(document.getElementById('editItemPrice').value) || 0;
      it.date = document.getElementById('editItemDate').value;
      it.tags = document.getElementById('editItemTags').value
        .split(/[\s,]+/)
        .map(getCanonicalCode)
        .filter(Boolean);
      it.category = document.getElementById('editItemCategory').value;
      it.note = document.getElementById('editItemNote').value.trim();
      syncAccountsFromItems([it]);
      state.items = detectDuplicates(state.items);
      saveState();
      closeEditModal();
      renderAll();
      showToast('تم حفظ التعديلات');
    });

    document.getElementById('duplicateItemBtn').addEventListener('click', () => {
      const id = document.getElementById('editItemId').value;
      const it = state.items.find((x) => x.id === id);
      if (!it) return;
      state.items.push({ ...structuredClone(it), id: uid(), reviewed: true, flags: [] });
      saveState();
      closeEditModal();
      renderAll();
      showToast('تم تكرار البند');
    });

    document.getElementById('deleteItemBtn').addEventListener('click', () => {
      const id = document.getElementById('editItemId').value;
      const target = state.items.find((x) => x.id === id);
      const snapshot = structuredClone(state.items);
      state.items = detectDuplicates(state.items.filter((x) => x.id !== id));
      saveState();
      closeEditModal();
      renderAll();
      toastWithUndo(target ? `تم حذف: ${target.name}` : 'تم حذف البند', snapshot);
    });

    // PWA Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('installBtn').classList.remove('hidden');
    });

    const handleInstall = async () => {
      if (!deferredInstallPrompt) {
        showToast('من قائمة المتصفح: «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»');
        return;
      }
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        document.getElementById('installBtn').classList.add('hidden');
        showToast('تم تثبيت SARF على جهازك ✓');
      }
      deferredInstallPrompt = null;
    };

    document.getElementById('installBtn').addEventListener('click', handleInstall);
    // Help sheet: instructions on demand, searchable
    let helpReturnFocus = null;
    const helpModal = document.getElementById('helpModal');
    const closeHelp = () => {
      helpModal.classList.add('hidden');
      if (helpReturnFocus) helpReturnFocus.focus();
    };
    document.getElementById('helpBtn').addEventListener('click', (e) => {
      helpReturnFocus = document.getElementById('helpBtn');
      helpModal.classList.remove('hidden');
      document.getElementById('helpSearch').focus();
    });
    document.getElementById('closeHelpBtn').addEventListener('click', closeHelp);
    document.getElementById('helpBackdrop').addEventListener('click', closeHelp);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !helpModal.classList.contains('hidden')) closeHelp();
    });
    document.getElementById('helpSearch').addEventListener('input', (e) => {
      const q = normalizeSearchText(e.target.value.trim());
      let visible = 0;
      document.querySelectorAll('.help-topic').forEach((topic) => {
        const hay = normalizeSearchText(topic.textContent + ' ' + (topic.dataset.keywords || ''));
        const show = !q || hay.includes(q);
        topic.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      document.getElementById('helpEmpty').classList.toggle('hidden', visible > 0);
    });

    document.getElementById('installBtnSettings').addEventListener('click', handleInstall);

  }

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        // Installed PWAs can stay open for days; check for a new version
        // whenever the app returns to the foreground.
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
      }).catch(() => {});
    });
  }

  // Init
  bindEvents();
  renderAll();
})();
