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
    stripBidi(str).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g, '.');

  const fmtNum = (n) => {
    const val = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(val) ? String(val) : val.toFixed(2).replace(/0$/, '');
  };

  const fmtPrice = (n) => (Math.round((Number(n) || 0) * 100) / 100).toFixed(2);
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

  // Smart Arabic Free-Text Parser
  // Supports: 29/9/2026, 29-9-2026, 29.9.2026, 2026-12-01, 2026/12/01, and space-separated 2026 12 01
  const DATE_TOKEN_RE = /(\d{4}(?:\s*[\/\-\.]\s*|\s+)[01]?\d(?:\s*[\/\-\.]\s*|\s+)[0-3]?\d|\d{1,2}\s*[\/\-\.]\s*\d{1,2}\s*[\/\-\.]\s*\d{2,4})/g;
  const HEADER_NOISE_WORDS = new Set([
    'مثال', 'نموذج', 'التاريخ', 'تاريخ', 'يوم', 'ليوم', 'بتاريخ',
    'السبت', 'الاحد', 'الأحد', 'الاثنين', 'الإثنين', 'الثلاثاء', 'الاربعاء', 'الأربعاء', 'الخميس', 'الجمعة',
    'سبت', 'احد', 'أحد', 'اثنين', 'إثنين', 'ثلاثاء', 'اربعاء', 'أربعاء', 'خميس', 'جمعة',
    'am', 'pm', 'ص', 'م'
  ]);

  function toIsoDate(raw) {
    const s = normalizeDigits(raw).trim();
    // YYYY MM DD / YYYY-MM-DD / YYYY/MM/DD / YYYY.MM.DD
    let m = s.match(/^(\d{4})(?:\s*[\/\-\.]\s*|\s+)(\d{1,2})(?:\s*[\/\-\.]\s*|\s+)(\d{1,2})$/);
    if (m) {
      const year = Number(m[1]);
      const month = Number(m[2]);
      const day = Number(m[3]);
      if (year >= 2000 && year <= 2100 && day >= 1 && day <= 31 && month >= 1 && month <= 12) {
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      }
    }
    // DD/MM/YYYY / DD-MM-YYYY / DD.MM.YYYY
    m = s.match(/^(\d{1,2})\s*[\/\-\.]\s*(\d{1,2})\s*[\/\-\.]\s*(\d{2,4})$/);
    if (m) {
      const day = Number(m[1]);
      const month = Number(m[2]);
      let year = Number(m[3]);
      if (year < 100) year += 2000;
      if (year >= 2000 && year <= 2100 && day >= 1 && day <= 31 && month >= 1 && month <= 12) {
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      }
    }
    return null;
  }

  function cleanDateRemainder(text) {
    const stripped = normalizeDigits(text)
      .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm|ص|م)?\b/gi, ' ')
      .replace(/[\[\]\(\):،,;؛|—–]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!stripped) return '';
    const tokens = stripped.split(/\s+/).filter((t) => {
      const cleanTok = t.replace(/[:\-_.]/g, '').toLowerCase();
      if (!cleanTok) return false;
      return !HEADER_NOISE_WORDS.has(cleanTok);
    });
    return tokens.join(' ').trim();
  }

  function parseDateLine(line) {
    const s = normalizeDigits(line).trim();
    const matches = [...s.matchAll(DATE_TOKEN_RE)];
    if (matches.length !== 1) return null;
    const iso = toIsoDate(matches[0][0]);
    if (!iso) return null;
    const before = s.slice(0, matches[0].index);
    const after = s.slice(matches[0].index + matches[0][0].length);
    const rem = cleanDateRemainder(`${before} ${after}`);
    if (!rem) return iso;
    return null;
  }

  function findDateMatches(line) {
    const s = normalizeDigits(line);
    const valid = [];
    for (const m of s.matchAll(DATE_TOKEN_RE)) {
      const iso = toIsoDate(m[0]);
      if (!iso) continue;
      const prevChar = m.index > 0 ? s[m.index - 1] : ' ';
      const nextIdx = m.index + m[0].length;
      const nextChar = nextIdx < s.length ? s[nextIdx] : ' ';
      if (/\d/.test(prevChar) || /\d/.test(nextChar)) continue;
      valid.push({ iso, index: m.index, length: m[0].length, raw: m[0] });
    }
    return valid;
  }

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
    const normalized = stripBidi(text);
    const lines = normalized.split(/\r?\n/);
    let currentDate = fallbackDate || todayISO();
    const parsed = [];

    for (const rawLine of lines) {
      const trimmed = normalizeDigits(rawLine).trim();
      if (!trimmed) continue;

      const matches = findDateMatches(trimmed);
      if (matches.length === 0) {
        const item = parseExpenseLine(trimmed, currentDate);
        if (item) parsed.push(item);
        continue;
      }

      if (matches.length === 1) {
        const m = matches[0];
        const before = cleanDateRemainder(trimmed.slice(0, m.index));
        const after = cleanDateRemainder(trimmed.slice(m.index + m.length));

        // Pure date header line (e.g. "29/9/2026" or "مثال 29/9/2026")
        if (!before && !after) {
          currentDate = m.iso;
          continue;
        }

        // Line STARTS with a date (e.g. "29/9/2026 خبز عيش 1" or "[1/11/2026, 3:55 PM] معصوبYY 4")
        // Route this item to m.iso and update currentDate for subsequent dateless lines
        if (!before && after) {
          currentDate = m.iso;
          const item = parseExpenseLine(after, m.iso);
          if (item) parsed.push(item);
          continue;
        }

        // Inline date inside an item line (e.g. "مسحب YY 2 2026 12 05 طعام")
        // Route ONLY THIS item to m.iso without hijacking currentDate for following dateless lines!
        let forcedCategory = null;
        let combined = before;
        if (after) {
          const afterToks = after.split(/\s+/).filter(Boolean);
          if (afterToks.length === 1 && EXPLICIT_CATEGORIES.has(afterToks[0])) {
            forcedCategory = EXPLICIT_CATEGORIES.get(afterToks[0]);
          } else {
            combined = `${before} ${after}`.trim();
          }
        }
        const item = parseExpenseLine(combined, m.iso, forcedCategory);
        if (item) parsed.push(item);
        continue;
      }

      // Multiple dates on a single line (flattened copy-paste)
      const beforeFirst = cleanDateRemainder(trimmed.slice(0, matches[0].index));
      if (beforeFirst) {
        const preItem = parseExpenseLine(beforeFirst, currentDate);
        if (preItem) parsed.push(preItem);
      }
      for (let i = 0; i < matches.length; i++) {
        const cur = matches[i];
        currentDate = cur.iso;
        const nextStart = i + 1 < matches.length ? matches[i + 1].index : trimmed.length;
        const seg = cleanDateRemainder(trimmed.slice(cur.index + cur.length, nextStart));
        if (!seg) continue;
        const item = parseExpenseLine(seg, currentDate);
        if (item) parsed.push(item);
      }
    }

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

  // ---- Data sanitization (localStorage / backup restore / cloud) ----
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
  function saveState(skipCloud = false) {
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
    if (!skipCloud && typeof scheduleCloudPush === 'function') {
      scheduleCloudPush();
    }
  }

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
      for (const [k, val] of entries.slice(0, 6)) {
        const pct = Math.max(2, (val / allBreakdown.grandTotal) * 100);
        const info = k.includes(' ')
          ? { label: k, color: '#0ea5e9' }
          : getAccountDisplay(k);
        const color = k === '__SHARED__' ? '#99f6e4' : info.color;

        const seg = document.createElement('div');
        seg.className = 'stacked-seg';
        seg.style.width = `${pct}%`;
        seg.style.background = color;
        barEl.appendChild(seg);

        const li = document.createElement('span');
        li.className = 'mini-legend-item';
        li.innerHTML = `<span class="legend-dot" style="background:${color}"></span>${escapeHtml(info.label)}: ${fmtNum(val)}`;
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
      listEl.innerHTML = `<div class="empty-state"><strong>لا توجد بنود مطابقة</strong><p class="small">أضف بندًا سريعًا بالأعلى أو استخدم تبويب «لصق ذكي» لإضافة قائمة كاملة.</p></div>`;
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
    document.getElementById('reportGrandTotal').textContent = `${fmtNum(bd.grandTotal)} ر.س`;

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
  }

  function buildWhatsappSummary(items, bd) {
    if (items.length === 0) return 'لا توجد بنود في هذه الفترة.';
    const dates = [...new Set(items.map((i) => i.date))].sort();
    const from = formatDateAr(dates[0]).short;
    const to = formatDateAr(dates[dates.length - 1]).short;
    const lines = [
      `📊 *ملخص مصروفات فَرْز*`,
      `الفترة: ${from} ← ${to} (${dates.length} أيام • ${items.length} بند)`,
      `━━━━━━━━━━━━━━━━`
    ];

    const tagEntries = [...bd.byTag.entries()].sort((a, b) => b[1] - a[1]);
    for (const [k, v] of tagEntries) {
      const label = k.includes(' ') ? k : getAccountDisplay(k).label;
      lines.push(`• ${label}: *${fmtNum(v)} ر.س*`);
    }

    lines.push(`━━━━━━━━━━━━━━━━`);
    lines.push(`💰 *الإجمالي الكلي: ${fmtNum(bd.grandTotal)} ر.س*`);

    const flagged = items.filter((i) => !i.reviewed && i.flags?.length);
    if (flagged.length > 0) {
      lines.push('');
      lines.push(`⚠️ *ملاحظات للمراجعة (${flagged.length}):*`);
      flagged.slice(0, 5).forEach((f) => {
        lines.push(`- ${formatDateAr(f.date).mini} | ${f.name} (${fmtNum(f.price)}): ${f.flags[0]}`);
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

    // Untagged radio
    document.querySelectorAll('input[name="untaggedMode"]').forEach((r) => {
      r.checked = r.value === state.settings.untaggedMode;
    });

    const pWrap = document.getElementById('sharedParticipantsWrap');
    pWrap.classList.toggle('hidden', state.settings.untaggedMode !== 'split_core');
    pWrap.innerHTML = codes.map((c) => {
      const acc = state.accounts[c];
      return `<button type="button" class="chip ${acc.core ? 'active' : ''}" data-core="${escapeHtml(c)}" aria-pressed="${!!acc.core}">${escapeHtml(acc.label)}</button>`;
    }).join('');
    pWrap.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = btn.dataset.core;
        state.accounts[c].core = !state.accounts[c].core;
        saveState();
        renderSettings();
        renderReports();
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

    document.getElementById('previewSummaryTitle').textContent = `تم استخراج ${pendingParsed.length} بندًا (${datesCount} أيام)`;
    document.getElementById('previewSummarySub').textContent = `الإجمالي: ${fmtNum(total)} ر.س`;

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
            <span class="preview-price">${fmtPrice(it.price)} ر.س</span>
          </div>`;
      }).join('');
      return `
        <div class="preview-day-group">
          <div class="preview-day-head">
            <span>${escapeHtml(dInfo.dayName)} • ${escapeHtml(dInfo.short)} <small>(${group.length} بنود)</small></span>
            <strong>${fmtPrice(daySum)} ر.س</strong>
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
    a.download = `farz-expenses-${todayISO()}.csv`;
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
      const hasDate = findDateMatches(text).length > 0;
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
          showToast(`تم فصل القائمة تلقائيًا إلى ${daysCount} أيام ✓`);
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
          showToast(`تم تحليل ${pendingParsed.length} بندًا في ${daysCount} أيام`);
        }
      }, 30);
    });

    // Smart paste
    document.getElementById('parseBtn').addEventListener('click', () => {
      const txt = document.getElementById('pasteInput').value.trim();
      if (!txt) { showToast('الصق نصًا أولًا للتحليل'); return; }
      pendingParsed = parseBulkText(txt, todayISO());
      if (pendingParsed.length === 0) {
        showToast('لم يتم العثور على بنود قابلة للفرز');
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
          await navigator.share({ title: 'ملخص مصروفات فَرْز', text: txt });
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

    document.querySelectorAll('input[name="untaggedMode"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        state.settings.untaggedMode = e.target.value;
        saveState();
        renderSettings();
        renderReports();
        renderLedger();
      });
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
      a.download = `farz-backup-${todayISO()}.json`;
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
      document.getElementById('installBtnSettings').classList.remove('hidden');
    });

    const handleInstall = async () => {
      if (!deferredInstallPrompt) {
        switchView('settings');
        return;
      }
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        document.getElementById('installBtn').classList.add('hidden');
        document.getElementById('installBtnSettings').classList.add('hidden');
        showToast('تم تثبيت «فَرْز» على جهازك ✓');
      }
      deferredInstallPrompt = null;
    };

    document.getElementById('installBtn').addEventListener('click', handleInstall);
    document.getElementById('installBtnSettings').addEventListener('click', handleInstall);

    // Sync badge jumps to cloud sync card in Settings
    document.getElementById('syncBadge').addEventListener('click', () => {
      switchView('settings');
      setTimeout(() => {
        document.getElementById('cloudSyncCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    });

    // Firebase Cloud Sync buttons
    document.getElementById('fbGenCodeBtn').addEventListener('click', () => {
      const rand = 'farz-' + Math.random().toString(36).slice(2, 7) + '-' + Math.random().toString(36).slice(2, 7);
      document.getElementById('fbLedgerId').value = rand;
      showToast('تم توليد رمز دفتر عشوائي');
    });

    document.getElementById('fbConnectBtn').addEventListener('click', async () => {
      const ledgerId = sanitizeLedgerId(document.getElementById('fbLedgerId').value);
      const rawCfg = document.getElementById('fbConfigInput').value.trim();
      if (!ledgerId || ledgerId.length < 4) {
        showToast('اكتب رمز دفتر من 4 أحرف إنجليزية/أرقام على الأقل');
        return;
      }
      const config = parseFirebaseConfig(rawCfg);
      if (!config) {
        showToast('تأكد من لصق كود firebaseConfig كاملًا (يحتوي apiKey و projectId)');
        return;
      }
      saveCloudConfig({ ledgerId, config });
      await connectFirebase({ ledgerId, config, interactive: true });
    });

    document.getElementById('fbSyncNowBtn').addEventListener('click', async () => {
      if (!cloudRuntime.docRef) {
        showToast('المزامنة غير مفعّلة');
        return;
      }
      await pushStateToCloud(true);
    });

    document.getElementById('fbCopySetupBtn').addEventListener('click', async () => {
      const saved = loadCloudConfig();
      if (!saved) return;
      const payload = JSON.stringify({ ledgerId: saved.ledgerId, ...saved.config }, null, 2);
      try {
        await navigator.clipboard.writeText(payload);
        showToast('تم نسخ الإعداد + الرمز — الصقه في جهازك الثاني');
      } catch {
        showToast('تعذّر النسخ التلقائي');
      }
    });

    document.getElementById('fbDisconnectBtn').addEventListener('click', () => {
      disconnectFirebase(true);
      showToast('تم فصل المزامنة — بياناتك محفوظة محليًا');
    });
  }

  // ===========================
  // Firebase Firestore Cloud Sync
  // ===========================
  const CLOUD_CFG_KEY = 'farz_firebase_sync_v1';
  const CLIENT_ID_KEY = 'farz_client_id_v1';
  const FB_SDK_VER = '11.1.0';

  function getClientId() {
    try {
      let cid = localStorage.getItem(CLIENT_ID_KEY);
      if (!cid) {
        cid = 'c_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
        localStorage.setItem(CLIENT_ID_KEY, cid);
      }
      return cid;
    } catch {
      return 'c_' + Math.random().toString(36).slice(2, 10);
    }
  }

  const clientId = getClientId();
  const cloudRuntime = {
    status: 'local', // 'local' | 'syncing' | 'connected' | 'error'
    app: null,
    db: null,
    docRef: null,
    firestoreMod: null,
    unsubscribe: null,
    pushTimer: null,
    isApplyingRemote: false,
    ledgerId: '',
    lastSyncedAt: null
  };

  function loadCloudConfig() {
    try {
      const raw = localStorage.getItem(CLOUD_CFG_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed?.ledgerId && parsed?.config?.apiKey && parsed?.config?.projectId) return parsed;
      return null;
    } catch {
      return null;
    }
  }

  function saveCloudConfig(cfg) {
    try {
      localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cfg));
    } catch {}
  }

  function clearCloudConfig() {
    try {
      localStorage.removeItem(CLOUD_CFG_KEY);
    } catch {}
  }

  function sanitizeLedgerId(val) {
    return String(val || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  }

  function parseFirebaseConfig(raw) {
    if (!raw) return null;
    const text = String(raw).trim();
    const allowedKeys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'measurementId', 'databaseURL'];

    // Try pure JSON first (also supports pasted setup bundle containing ledgerId)
    try {
      const obj = JSON.parse(text);
      if (obj && typeof obj === 'object') {
        const out = {};
        for (const k of allowedKeys) {
          if (typeof obj[k] === 'string' && obj[k].trim()) out[k] = obj[k].trim();
        }
        if (typeof obj.ledgerId === 'string' && obj.ledgerId.trim() && !document.getElementById('fbLedgerId').value.trim()) {
          document.getElementById('fbLedgerId').value = sanitizeLedgerId(obj.ledgerId);
        }
        if (out.apiKey && out.projectId) return out;
      }
    } catch {}

    // Safe regex parser for JS snippet: const firebaseConfig = { apiKey: "...", ... };
    const out = {};
    for (const k of allowedKeys) {
      const re = new RegExp(`["']?${k}["']?\\s*:\\s*["']([^"']+)["']`);
      const m = text.match(re);
      if (m && m[1]) out[k] = m[1].trim();
    }
    if (out.apiKey && out.projectId) return out;
    return null;
  }

  function setCloudUI(status, message) {
    cloudRuntime.status = status;
    const badge = document.getElementById('syncBadge');
    const badgeText = document.getElementById('syncBadgeText');
    const pill = document.getElementById('fbStatePill');
    const statusEl = document.getElementById('fbStatusText');
    const syncBtn = document.getElementById('fbSyncNowBtn');
    const copyBtn = document.getElementById('fbCopySetupBtn');
    const discBtn = document.getElementById('fbDisconnectBtn');
    const connBtn = document.getElementById('fbConnectBtn');

    badge.className = 'sync-badge';
    if (status === 'connected') {
      badge.classList.add('connected');
      badgeText.textContent = 'متزامن';
      pill.textContent = 'متصل ✓';
      syncBtn.classList.remove('hidden');
      copyBtn.classList.remove('hidden');
      discBtn.classList.remove('hidden');
      connBtn.textContent = 'تحديث الإعداد';
    } else if (status === 'syncing') {
      badge.classList.add('syncing');
      badgeText.textContent = 'مزامنة...';
      pill.textContent = 'جاري الاتصال...';
    } else if (status === 'error') {
      badge.classList.add('error');
      badgeText.textContent = 'خطأ مزامنة';
      pill.textContent = 'غير متصل';
      syncBtn.classList.remove('hidden');
      copyBtn.classList.remove('hidden');
      discBtn.classList.remove('hidden');
    } else {
      badgeText.textContent = 'محلي';
      pill.textContent = 'غير مفعّل';
      syncBtn.classList.add('hidden');
      copyBtn.classList.add('hidden');
      discBtn.classList.add('hidden');
      connBtn.textContent = 'تفعيل المزامنة';
    }

    if (statusEl && message) statusEl.textContent = message;
  }

  function buildCloudPayload() {
    return {
      items: state.items,
      accounts: state.accounts,
      settings: {
        splitCompound: state.settings.splitCompound,
        untaggedMode: state.settings.untaggedMode,
        budgetCap: Number(state.settings.budgetCap) || 0,
        showUsd: state.settings.showUsd !== false
      },
      updatedAt: Date.now(),
      updatedBy: clientId
    };
  }

  function applyRemoteData(data) {
    const normalized = normalizeState(data, state.settings);
    if (!normalized) return;
    cloudRuntime.isApplyingRemote = true;
    try {
      // Theme stays a per-device preference; everything else follows cloud.
      normalized.settings.theme = state.settings.theme;
      state = normalized;
      syncAccountsFromItems(state.items);
      saveState(true);
      renderAll();
    } finally {
      cloudRuntime.isApplyingRemote = false;
    }
  }

  function scheduleCloudPush() {
    if (!cloudRuntime.docRef || cloudRuntime.isApplyingRemote) return;
    if (cloudRuntime.status === 'local') return;
    clearTimeout(cloudRuntime.pushTimer);
    setCloudUI('syncing', 'جاري حفظ التعديلات على السحابة...');
    cloudRuntime.pushTimer = setTimeout(() => {
      pushStateToCloud(false);
    }, 650);
  }

  async function pushStateToCloud(showMessage) {
    if (!cloudRuntime.docRef || !cloudRuntime.firestoreMod) return;
    try {
      setCloudUI('syncing', 'جاري الرفع إلى Firebase...');
      await cloudRuntime.firestoreMod.setDoc(cloudRuntime.docRef, buildCloudPayload());
      cloudRuntime.lastSyncedAt = new Date();
      const tStr = cloudRuntime.lastSyncedAt.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      setCloudUI('connected', `متزامن مع الدفتر «${cloudRuntime.ledgerId}» • آخر تحديث: ${tStr}`);
      if (showMessage) showToast('تمت المزامنة مع السحابة ✓');
    } catch (err) {
      console.error('Firebase push error:', err);
      setCloudUI('error', `تعذّر الحفظ في Firebase: ${err?.message || 'تحقق من قواعد Firestore والإنترنت'}`);
      if (showMessage) showToast('فشلت المزامنة — تحقق من الإعدادات');
    }
  }

  function disconnectFirebase(removeSaved) {
    clearTimeout(cloudRuntime.pushTimer);
    if (cloudRuntime.unsubscribe) {
      try { cloudRuntime.unsubscribe(); } catch {}
      cloudRuntime.unsubscribe = null;
    }
    cloudRuntime.docRef = null;
    cloudRuntime.ledgerId = '';
    if (removeSaved) clearCloudConfig();
    setCloudUI('local', 'الحالة: حفظ محلي فقط داخل هذا الجهاز.');
  }

  async function connectFirebase({ ledgerId, config, interactive }) {
    disconnectFirebase(false);
    cloudRuntime.ledgerId = ledgerId;
    setCloudUI('syncing', `جاري الاتصال بـ Firebase (${config.projectId})...`);

    try {
      const appMod = await import(`https://www.gstatic.com/firebasejs/${FB_SDK_VER}/firebase-app.js`);
      const fsMod = await import(`https://www.gstatic.com/firebasejs/${FB_SDK_VER}/firebase-firestore.js`);
      cloudRuntime.firestoreMod = fsMod;

      const appName = `farz-${config.projectId}`;
      const existing = appMod.getApps().find((a) => a.name === appName);
      cloudRuntime.app = existing || appMod.initializeApp(config, appName);
      cloudRuntime.db = fsMod.getFirestore(cloudRuntime.app);
      cloudRuntime.docRef = fsMod.doc(cloudRuntime.db, 'farz_ledgers', ledgerId);

      // Initial check
      const snap = await fsMod.getDoc(cloudRuntime.docRef);
      if (!snap.exists()) {
        await fsMod.setDoc(cloudRuntime.docRef, buildCloudPayload());
        if (interactive) showToast('تم إنشاء الدفتر السحابي ورفع بياناتك ✓');
      } else {
        const remote = snap.data();
        if (interactive) {
          const rCount = Array.isArray(remote?.items) ? remote.items.length : 0;
          const useCloud = confirm(`تم العثور على بيانات محفوظة في السحابة (${rCount} بندًا).\n\nموافق = جلب بيانات السحابة إلى هذا الجهاز\nإلغاء = رفع بيانات هذا الجهاز واستبدال السحابة`);
          if (useCloud) {
            applyRemoteData(remote);
            showToast('تم جلب بيانات السحابة ✓');
          } else {
            await fsMod.setDoc(cloudRuntime.docRef, buildCloudPayload());
            showToast('تم رفع بيانات هذا الجهاز إلى السحابة ✓');
          }
        } else if (remote?.updatedBy !== clientId) {
          applyRemoteData(remote);
        }
      }

      // Real-time listener
      cloudRuntime.unsubscribe = fsMod.onSnapshot(
        cloudRuntime.docRef,
        (docSnap) => {
          if (!docSnap.exists()) return;
          const data = docSnap.data();
          if (data?.updatedBy && data.updatedBy !== clientId) {
            applyRemoteData(data);
            showToast('تم تحديث البيانات من جهاز آخر ↻');
          }
          cloudRuntime.lastSyncedAt = new Date();
          const tStr = cloudRuntime.lastSyncedAt.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
          setCloudUI('connected', `متزامن مع الدفتر «${ledgerId}» • آخر تحديث: ${tStr}`);
        },
        (err) => {
          console.error('Firebase snapshot error:', err);
          setCloudUI('error', `انقطع الاتصال بـ Firebase: ${err?.message || 'تحقق من الإنترنت وقواعد Firestore'}`);
        }
      );

      cloudRuntime.lastSyncedAt = new Date();
      const tStr = cloudRuntime.lastSyncedAt.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      setCloudUI('connected', `متزامن مع الدفتر «${ledgerId}» • آخر تحديث: ${tStr}`);
    } catch (err) {
      console.error('Firebase connect error:', err);
      setCloudUI('error', `تعذّر الاتصال بـ Firebase: ${err?.message || 'تأكد من صحة الإعدادات وتفعيل Firestore'}`);
      if (interactive) showToast('تعذّر الاتصال — راجع الإعدادات');
    }
  }

  function initCloudSyncOnLoad() {
    const saved = loadCloudConfig();
    if (!saved) {
      setCloudUI('local', 'الحالة: حفظ محلي فقط داخل هذا الجهاز.');
      return;
    }
    const idEl = document.getElementById('fbLedgerId');
    const cfgEl = document.getElementById('fbConfigInput');
    if (idEl) idEl.value = saved.ledgerId;
    if (cfgEl) cfgEl.value = JSON.stringify(saved.config, null, 2);
    if (navigator.onLine) {
      connectFirebase({ ledgerId: saved.ledgerId, config: saved.config, interactive: false });
    } else {
      setCloudUI('error', 'أنت غير متصل بالإنترنت حاليًا — سيتم التزامن تلقائيًا عند عودة الشبكة.');
    }
    window.addEventListener('online', () => {
      const cur = loadCloudConfig();
      if (cur && cloudRuntime.status !== 'connected') {
        connectFirebase({ ledgerId: cur.ledgerId, config: cur.config, interactive: false });
      }
    });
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
  initCloudSyncOnLoad();
})();
