/**
 * LocaleBench 纯浏览器核心计算：多语言翻译预算与回本测算、5,000 行本地化与 hreflang CSV 审核、
 * 安全 CSV 导出、低于 2 KB 零脚本语言切换卡片、JSON 导出、LC01–LC10 检查与三年插件费用矩阵。
 */
import { PRESETS } from './presets.js';

const NUM_RE = /^-?\d+(?:\.\d+)?$/;
const BCP47_RE = /^(?:x-default|[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|\d{3}))?)$/;
const PLACEHOLDER_RE = /\{\{[^{}]+\}\}|\{\d+\}|\[\[[A-Za-z0-9_]+\]\]|%[sd]/g;
const HTML_TAG_RE = /<\/?([a-z][a-z0-9]*)\b[^>]*\/?>/gi;
const VOID_TAGS = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
const SECRET_OR_PII_RE = /(?:sk_live_[A-Za-z0-9]{10,}|pk_live_[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{16,}|Bearer\s+[A-Za-z0-9._-]{16,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/;

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function csvCell(v) {
  const s = String(v ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function safeCsvValue(v) {
  const s = String(v ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

export function evaluateLocalizationBudget(rawSpec) {
  const spec = rawSpec || PRESETS[0];
  const skus = Math.max(10, Math.min(25000, Math.round(num(spec.skus, 380))));
  const wordsPerSku = Math.max(20, Math.min(2000, Math.round(num(spec.wordsPerSku, 260))));
  const staticSiteWords = Math.max(500, Math.min(200000, Math.round(num(spec.staticSiteWords, 6500))));
  const targetLocales = Math.max(1, Math.min(12, Math.round(num(spec.targetLocales, 3))));
  const humanRateUsd = Math.max(0.03, Math.min(0.45, num(spec.humanRateUsd, 0.11)));
  const hybridRateUsd = Math.max(0.005, Math.min(0.25, num(spec.hybridRateUsd, 0.035)));
  const aovUsd = Math.max(15, Math.min(5000, num(spec.aovUsd, 68)));
  const grossMarginPct = Math.max(5, Math.min(90, num(spec.grossMarginPct, 48)));
  const monthlyBaseOrders = Math.max(10, Math.min(500000, Math.round(num(spec.monthlyBaseOrders, 1400))));

  const sourceWords = skus * wordsPerSku + staticSiteWords;
  const totalTargetWords = sourceWords * targetLocales;
  const humanCostUsd = Math.round(totalTargetWords * humanRateUsd);
  const hybridCostUsd = Math.round(totalTargetWords * hybridRateUsd);
  const savingsUsd = Math.max(0, humanCostUsd - hybridCostUsd);
  const savingsPct = humanCostUsd > 0 ? Math.round((savingsUsd / humanCostUsd) * 100) : 0;
  const profitPerOrder = Math.max(1, aovUsd * (grossMarginPct / 100));
  const breakEvenOrdersTotal = Math.ceil(hybridCostUsd / profitPerOrder);
  const breakEvenOrdersPerLocale = Math.ceil(breakEvenOrdersTotal / targetLocales);
  const monthlyBreakEvenLiftPct = +((breakEvenOrdersTotal / Math.max(1, monthlyBaseOrders * 12)) * 100).toFixed(2);
  const costPerLocaleAvg = Math.round(hybridCostUsd / targetLocales);

  const presetMarkets = Array.isArray(spec.markets) && spec.markets.length >= 4
    ? spec.markets
    : PRESETS[0].markets;

  const marketTiles = presetMarkets.slice(0, 4).map((m, idx) => {
    const active = idx < targetLocales;
    const expandedWords = Math.round(sourceWords * num(m.expansion, 1.15));
    const humanM = Math.round(sourceWords * humanRateUsd);
    const hybridM = Math.round(sourceWords * hybridRateUsd);
    const beOrders = Math.ceil(hybridM / profitPerOrder);
    return {
      code: m.code,
      labelEn: m.labelEn,
      labelZh: m.labelZh,
      expansionPct: Math.round((num(m.expansion, 1.15) - 1) * 100),
      expandedWords,
      humanCostUsd: humanM,
      hybridCostUsd: hybridM,
      breakEvenOrders: beOrders,
      active,
    };
  });

  return {
    planName: String(spec.planName || 'Store Localization Plan').slice(0, 80),
    skus,
    wordsPerSku,
    staticSiteWords,
    targetLocales,
    humanRateUsd,
    hybridRateUsd,
    aovUsd,
    grossMarginPct,
    monthlyBaseOrders,
    sourceWords,
    totalTargetWords,
    humanCostUsd,
    hybridCostUsd,
    savingsUsd,
    savingsPct,
    profitPerOrder: +profitPerOrder.toFixed(2),
    breakEvenOrdersTotal,
    breakEvenOrdersPerLocale,
    monthlyBreakEvenLiftPct,
    costPerLocaleAvg,
    hasXDefault: Boolean(spec.hasXDefault),
    attachNotice: Boolean(spec.attachNotice),
    marketTiles,
  };
}

export function parseCsv(text) {
  const s = String(text ?? '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\r' || c === '\n') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  row.push(field);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

function multiset(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  return m;
}
function mapsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) if (b.get(k) !== v) return false;
  return true;
}
function extractPlaceholders(str) {
  return String(str || '').match(PLACEHOLDER_RE) || [];
}
function hasBalancedTags(src, dst) {
  const getSeq = (text) => {
    const tags = [];
    HTML_TAG_RE.lastIndex = 0;
    let m;
    while ((m = HTML_TAG_RE.exec(String(text || ''))) !== null) {
      const full = m[0];
      const name = m[1].toLowerCase();
      if (VOID_TAGS.has(name) || full.endsWith('/>')) continue;
      tags.push(full.startsWith('</') ? `/${name}` : name);
    }
    return tags;
  };
  const checkStack = (seq) => {
    const st = [];
    for (const t of seq) {
      if (t.startsWith('/')) {
        if (st.pop() !== t.slice(1)) return false;
      } else st.push(t);
    }
    return st.length === 0;
  };
  const sSeq = getSeq(src);
  const dSeq = getSeq(dst);
  if (!checkStack(dSeq)) return false;
  return mapsEqual(multiset(sSeq), multiset(dSeq));
}

export function auditTranslationCsv(csvText, maxRows = 5000) {
  const raw = parseCsv(csvText);
  if (raw.length < 2) {
    return { totalRows: 0, auditedRows: 0, truncated: false, issueRows: 0, cleanPct: 100, formulaCount: 0, duplicateCount: 0, invalidLocaleCount: 0, placeholderCount: 0, htmlTagCount: 0, missingCount: 0, secretLeakCount: 0, hasXDefaultRow: false, rows: [], headers: [] };
  }
  const headers = raw[0].map((h) => h.trim().toLowerCase());
  const idx = (name) => headers.indexOf(name);
  const dataRows = raw.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);
  const seen = new Set();

  let issueRows = 0;
  let formulaCount = 0;
  let duplicateCount = 0;
  let invalidLocaleCount = 0;
  let placeholderCount = 0;
  let htmlTagCount = 0;
  let missingCount = 0;
  let secretLeakCount = 0;
  let hasXDefaultRow = false;

  const outRows = slice.map((cols, i) => {
    const get = (name) => {
      const k = idx(name);
      return k >= 0 ? String(cols[k] ?? '').trim() : '';
    };
    const keyId = get('key_id');
    const locale = get('locale');
    const sourceText = get('source_text');
    const translatedText = get('translated_text');
    const urlPath = get('url_path');
    const hreflangTag = get('hreflang_tag') || locale;
    const notes = get('notes');

    const flags = [];
    const rowFormula = cols.some((c) => /^[=+\-@\t\r]/.test(String(c ?? '')));
    if (rowFormula) { flags.push('FORMULA_RISK'); formulaCount++; }

    if (!keyId || !locale || !sourceText || !translatedText) {
      flags.push('MISSING_FIELD'); missingCount++;
    }
    const pair = `${keyId.toLowerCase()}::${locale.toLowerCase()}`;
    if (keyId && locale) {
      if (seen.has(pair)) { flags.push('DUPLICATE_KEY_LOCALE'); duplicateCount++; }
      else seen.add(pair);
    }
    const localeOk = BCP47_RE.test(locale) && (hreflangTag ? BCP47_RE.test(hreflangTag) : true);
    if (!localeOk) { flags.push('INVALID_BCP47_LOCALE'); invalidLocaleCount++; }
    if (hreflangTag.toLowerCase() === 'x-default') hasXDefaultRow = true;

    if (sourceText && translatedText) {
      const srcPh = multiset(extractPlaceholders(sourceText));
      const dstPh = multiset(extractPlaceholders(translatedText));
      if (!mapsEqual(srcPh, dstPh)) { flags.push('PLACEHOLDER_MISMATCH'); placeholderCount++; }
      if (!hasBalancedTags(sourceText, translatedText)) { flags.push('HTML_TAG_IMBALANCE'); htmlTagCount++; }
    }
    if (SECRET_OR_PII_RE.test(`${sourceText} ${translatedText} ${notes}`)) {
      flags.push('SENSITIVE_TOKEN_OR_PII_LEAK'); secretLeakCount++;
    }

    if (flags.length > 0) issueRows++;
    return {
      rowNum: i + 1,
      key_id: keyId,
      locale,
      source_text: sourceText,
      translated_text: translatedText,
      url_path: urlPath,
      hreflang_tag: hreflangTag,
      notes,
      flags,
    };
  });

  const cleanPct = outRows.length > 0 ? Math.round(((outRows.length - issueRows) / outRows.length) * 100) : 100;
  return {
    totalRows: dataRows.length,
    auditedRows: outRows.length,
    truncated,
    issueRows,
    cleanPct,
    formulaCount,
    duplicateCount,
    invalidLocaleCount,
    placeholderCount,
    htmlTagCount,
    missingCount,
    secretLeakCount,
    hasXDefaultRow,
    rows: outRows,
    headers: ['key_id', 'locale', 'source_text', 'translated_text', 'url_path', 'hreflang_tag', 'notes', 'audit_flags'],
  };
}

export function exportSafeCsv(audit) {
  const cols = ['key_id', 'locale', 'source_text', 'translated_text', 'url_path', 'hreflang_tag', 'notes', 'audit_flags'];
  const lines = [cols.join(',')];
  for (const r of audit.rows) {
    lines.push([
      safeCsvValue(r.key_id),
      safeCsvValue(r.locale),
      safeCsvValue(r.source_text),
      safeCsvValue(r.translated_text),
      safeCsvValue(r.url_path),
      safeCsvValue(r.hreflang_tag),
      safeCsvValue(r.notes),
      safeCsvValue(r.flags.join('|') || 'OK'),
    ].map(csvCell).join(','));
  }
  return '\uFEFF' + lines.join('\r\n');
}

export function buildSwitcherCardHtml(spec, evalRes, audit) {
  const title = escapeHtml(evalRes.planName.slice(0, 42));
  const active = evalRes.marketTiles.filter((m) => m.active).slice(0, 4);
  const links = active.map((m) => {
    const slug = m.code.toLowerCase();
    return `<a href="/${escapeHtml(slug)}/" hreflang="${escapeHtml(m.code)}">${escapeHtml(m.code)}</a>`;
  }).join('');
  const note = 'Planning aid only; no certified translation or SEO ranking guarantee.';
  return `<section class="lbc"><style>.lbc{font:12px/1.4 -apple-system,Segoe UI,sans-serif;color:#142235;max-width:340px;padding:14px;border:1px solid #d9d2c7;background:#fff;border-radius:10px}.lbc .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.lbc strong{font-size:14px;color:#1e3a5f}.lbc .g{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.lbc a{padding:4px 8px;border-radius:6px;background:#f3efe8;color:#1e3a5f;text-decoration:none;font-weight:600}.lbc p{margin:0;font-size:10px;color:#5a6573}</style><div class="h"><strong>${title}</strong><span>${audit.cleanPct}% clean</span></div><div class="g"><a href="/" hreflang="x-default">x-default</a>${links}</div><p>${note}</p></section>`;
}

export function buildJsonSpec(spec, evalRes, audit) {
  const cardHtml = buildSwitcherCardHtml(spec, evalRes, audit);
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'LocaleBench',
    planName: evalRes.planName,
    skus: evalRes.skus,
    targetLocales: evalRes.targetLocales,
    totalTargetWords: evalRes.totalTargetWords,
    humanCostUsd: evalRes.humanCostUsd,
    hybridCostUsd: evalRes.hybridCostUsd,
    breakEvenOrdersPerLocale: evalRes.breakEvenOrdersPerLocale,
    activeHreflangCodes: ['x-default', ...evalRes.marketTiles.filter((m) => m.active).map((m) => m.code)],
    csvSummary: {
      auditedRows: audit.auditedRows,
      issueRows: audit.issueRows,
      cleanPct: audit.cleanPct,
    },
    cardBytes: new TextEncoder().encode(cardHtml).length,
    boundary: 'Internal store localization planning and CSV syntax audit workbench only; never provides certified legal, medical, or sworn translations, never runs automated live machine translation, and never guarantees international SEO rankings or conversion lift.',
  }, null, 2);
}

export function runLcChecks(spec, evalRes, audit, cardBytes) {
  return [
    { id: 'LC01', labelEn: 'x-default fallback locale enabled', labelZh: '已开启 x-default 默认回退语言', pass: evalRes.hasXDefault || audit.hasXDefaultRow },
    { id: 'LC02', labelEn: 'Zero invalid BCP-47 locale tags', labelZh: '语言代码全部符合 BCP-47 格式', pass: audit.invalidLocaleCount === 0 },
    { id: 'LC03', labelEn: 'Zero placeholder variable mismatches', labelZh: '动态占位符变量完全一致', pass: audit.placeholderCount === 0 },
    { id: 'LC04', labelEn: 'Zero unbalanced HTML tags in copy', labelZh: '译文 HTML 标签配对完整', pass: audit.htmlTagCount === 0 },
    { id: 'LC05', labelEn: 'Zero duplicate key + locale rows', labelZh: '表格零重复键名与语言组合', pass: audit.duplicateCount === 0 },
    { id: 'LC06', labelEn: 'Zero missing source or target cells', labelZh: '零缺失源文或译文单元格', pass: audit.missingCount === 0 },
    { id: 'LC07', labelEn: 'Zero spreadsheet formula prefixes', labelZh: '零电子表格危险公式前缀', pass: audit.formulaCount === 0 },
    { id: 'LC08', labelEn: 'Zero leaked API keys or raw emails', labelZh: '备注与文案零密钥或邮箱残留', pass: audit.secretLeakCount === 0 },
    { id: 'LC09', labelEn: `Zero-JS switcher card under 2 KB (${cardBytes} B)`, labelZh: `零脚本语言切换卡低于 2 KB（${cardBytes} B）`, pass: cardBytes > 0 && cardBytes <= 2048 },
    { id: 'LC10', labelEn: 'Non-certified & no-guarantee notice on', labelZh: '已开启非认证翻译与非排名承诺声明', pass: evalRes.attachNotice },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'langify - translate your store', billing: '$17.50 / store / mo', stores1: 630, stores3: 1890, stores5: 3150, stores10: 6300 },
    { name: 'Weglot: AI Translation & SEO', billing: '$17 / store / mo', stores1: 612, stores3: 1836, stores5: 3060, stores10: 6120 },
    { name: 'MultilingualPress', billing: '$149 / store / yr', stores1: 447, stores3: 1341, stores5: 2235, stores10: 4470 },
    { name: 'TIV Globus', billing: '$99 / store / yr', stores1: 297, stores3: 891, stores5: 1485, stores10: 2970 },
    { name: 'LocaleBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}
