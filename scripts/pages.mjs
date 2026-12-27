/**
 * LocaleBench 双语静态页面渲染器：地中海陶土与海事石板蓝配色（#FBF8F3 / #1E3A5F / #B4432C / #3F6212）。
 * 严禁紫色、严禁左侧彩条、严禁卡片嵌套卡片。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

const CSS = `
:root {
  --bg: #fbf8f3;
  --surface: #ffffff;
  --ink: #142235;
  --muted: #526071;
  --line: #e4ddd2;
  --soft: #f3eee6;
  --primary: #1e3a5f;
  --primary-dark: #142842;
  --accent: #b4432c;
  --accent-bg: #fceee9;
  --pass: #3f6212;
  --pass-bg: #ecf4df;
  --warn-bg: #f9f0df;
  --warn: #8a5308;
}
* { box-sizing: border-box; }
html { overflow-x: clip; scroll-behavior: auto; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  line-height: 1.55;
  overflow-x: clip;
  font-size: 15px;
}
a { color: var(--primary); text-decoration: none; }
a:hover { text-decoration: underline; }
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
header.nav {
  background: rgba(251, 248, 243, 0.96);
  border-bottom: 1px solid var(--line);
  position: sticky;
  top: 0;
  z-index: 20;
}
.nav-in {
  max-width: 1120px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 18px;
}
.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: var(--ink); font-size: 16px; }
.brand img { width: 28px; height: 28px; border-radius: 6px; display: block; }
.nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 14px; color: var(--muted); }
.nav-links a { color: var(--muted); font-weight: 500; }
.nav-links a:hover { color: var(--ink); text-decoration: none; }
.nav-act { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  cursor: pointer; text-decoration: none; white-space: nowrap;
}
.btn:hover { background: var(--soft); text-decoration: none; }
.btn-pri { background: var(--primary); border-color: var(--primary); color: #fff; }
.btn-pri:hover { background: var(--primary-dark); }
.btn-acc { background: var(--accent); border-color: var(--accent); color: #fff; }
.btn-acc:hover { background: #963622; }
.btn-dark { background: var(--ink); border-color: var(--ink); color: #fff; }
.btn-dark:hover { background: #0d1726; }
.hero { padding: 42px 0 36px; }
.eyebrow {
  display: inline-block; padding: 4px 12px; border-radius: 999px;
  background: var(--soft); color: var(--primary); font-size: 12px; font-weight: 600;
  margin-bottom: 14px;
}
.hero h1 { font-size: clamp(28px, 4.4vw, 44px); line-height: 1.12; margin: 0 0 14px; letter-spacing: -0.02em; max-width: 780px; }
.hero p.lead { color: var(--muted); font-size: 16px; max-width: 680px; margin: 0 0 20px; }
.presets { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.chip {
  padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line);
  background: var(--surface); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer;
}
.chip.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 26px; }
.lb-card {
  background: var(--surface); border: 1px solid var(--line);
  border-radius: 14px; padding: 22px; margin-bottom: 22px;
}
.lb-card-flush { padding: 0; border: none; background: transparent; margin-bottom: 22px; }
.lb-card-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
.lb-card-head h2, .lb-card-head h3 { margin: 0; font-size: 17px; }
.lb-badge {
  display: inline-block; padding: 4px 10px; border-radius: 999px;
  font-size: 12px; font-weight: 700; background: var(--accent-bg); color: var(--accent);
}
.lb-badge-ok { background: var(--pass-bg); color: var(--pass); }
.lb-badge-warn { background: var(--warn-bg); color: var(--warn); }
.lb-market-grid {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 18px;
}
.lb-tile {
  background: var(--soft); border-radius: 10px; padding: 14px;
}
.lb-tile.is-dim { opacity: 0.48; }
.lb-tile-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; }
.lb-tile-top strong { font-size: 15px; color: var(--primary); }
.lb-tile-tag { font-size: 11px; font-weight: 700; color: var(--pass); background: var(--pass-bg); padding: 2px 7px; border-radius: 999px; }
.lb-tile.is-dim .lb-tile-tag { color: var(--muted); background: #e7e1d7; }
.lb-tile-name { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.lb-tile-cost { font-size: 20px; font-weight: 800; color: var(--ink); letter-spacing: -0.02em; }
.lb-tile-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
.lb-sliders { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.lb-ctrl { background: var(--bg); border-radius: 10px; padding: 12px; }
.lb-ctrl label { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 6px; }
.lb-ctrl input[type="range"] { width: 100%; accent-color: var(--primary); }
.lb-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.lb-kpi { background: var(--soft); border-radius: 10px; padding: 14px; }
.lb-kpi-l { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.lb-kpi-v { font-size: 24px; font-weight: 800; color: var(--ink); margin: 4px 0 2px; }
.lb-kpi-v.is-acc { color: var(--accent); }
.lb-kpi-s { font-size: 12px; color: var(--muted); }
.lb-href-box {
  background: var(--ink); color: #eef3f8; border-radius: 10px; padding: 12px 14px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px;
  white-space: pre-wrap; word-break: break-all; margin: 0;
}
.sec { padding: 32px 0; }
.sec h2 { font-size: 24px; margin: 0 0 10px; letter-spacing: -0.015em; }
.sec p.sub { color: var(--muted); margin: 0 0 18px; max-width: 720px; }
.feat-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.feat { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.feat h3 { margin: 0 0 6px; font-size: 16px; color: var(--primary); }
.feat p { margin: 0; color: var(--muted); font-size: 14px; }
.table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); }
.lb-card .table-wrap, .article-wrap .table-wrap { border: none; border-radius: 0; background: transparent; }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.03em; color: var(--muted); background: var(--soft); }
tr:last-child td { border-bottom: none; }
tr.is-us td { background: var(--pass-bg); color: var(--ink); }
.studio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin: 28px 0 16px; }
.studio-top h1 { margin: 0; font-size: clamp(24px, 3.2vw, 32px); letter-spacing: -0.02em; }
.tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.tab-btn {
  padding: 8px 14px; border-radius: 8px; border: 1px solid var(--line);
  background: var(--soft); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer;
}
.tab-btn.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.panel { display: none; }
.panel.is-active { display: block; }
.studio-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.field label { display: block; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
.field input[type="text"], .field input[type="number"], textarea {
  width: 100%; padding: 9px 11px; border: 1px solid var(--line); border-radius: 8px;
  background: var(--surface); color: var(--ink); font-size: 13.5px; font-family: inherit;
}
textarea { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.5; }
.kpi-2x2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.lb-check-row {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 12px; background: var(--soft); border-radius: 8px; margin-bottom: 8px; font-size: 13.5px;
}
.lb-code { font-family: ui-monospace, monospace; font-weight: 700; color: var(--primary); font-size: 12px; min-width: 44px; }
.lb-check-label { flex: 1; }
.lb-pill-sm { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; background: var(--pass-bg); color: var(--pass); }
.lb-check-row.is-fail .lb-pill-sm, .lb-flag-err { background: var(--accent-bg); color: var(--accent); padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
.lb-preview-well {
  background: var(--soft); border-radius: 12px; padding: 18px; margin-bottom: 14px;
}
.lb-export-surface {
  background: var(--surface); border-radius: 14px; padding: 20px;
}
.kpi-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }
.article-wrap { max-width: 780px; margin: 28px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px 32px; }
.article-wrap h1 { font-size: clamp(24px, 3.6vw, 34px); margin: 0 0 12px; line-height: 1.2; }
.article-wrap h2 { font-size: 20px; margin: 26px 0 8px; color: var(--primary); }
.article-wrap p { margin: 0 0 12px; color: var(--ink); }
.article-wrap ul { margin: 0 0 14px; padding-left: 20px; }
.article-wrap details { background: var(--soft); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; }
.article-wrap summary { cursor: pointer; font-weight: 600; }
.guide-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.guide-card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.guide-card h3 { margin: 0 0 6px; font-size: 16px; }
.guide-card p { margin: 0 0 10px; color: var(--muted); font-size: 13.5px; }
.price-card { max-width: 520px; margin: 30px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px; }
.price-val { font-size: 42px; font-weight: 800; color: var(--primary); margin: 6px 0; }
footer.ft { border-top: 1px solid var(--line); padding: 24px 0 36px; color: var(--muted); font-size: 12.5px; margin-top: 32px; }
.ft-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 8px; }
@media (max-width: 820px) {
  .lb-market-grid, .lb-sliders, .kpi-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lb-kpis, .feat-grid, .studio-grid, .guide-grid, .form-grid { grid-template-columns: 1fr; }
  .article-wrap { padding: 20px 18px; }
}
@media (max-width: 480px) {
  .lb-market-grid, .lb-sliders, .kpi-4, .kpi-2x2 { grid-template-columns: 1fr; }
  .wrap { padding: 0 14px; }
  .lb-card { padding: 16px; }
}
`;

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function shell({ lang, title, desc, canonical, body, scripts = [], jsonLd = null }) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const swap = isZh ? canonical.replace(/^\/zh(?=\/|$)/, '') || '/' : `/zh${canonical === '/' ? '' : canonical}`;
  const disclaimer = isZh
    ? '© 2026 LocaleBench · 独立内部电商多语言预算测算与翻译表格语法审查工具；不提供经认证的法律、医疗或公证翻译，不调用实时机器翻译，也不保证海外搜索排名或转化提升。'
    : '© 2026 LocaleBench · Internal store localization budget estimator and translation CSV syntax audit workbench; never provides certified legal, medical, or sworn translations, never runs live machine translation, and never guarantees SEO rankings or conversion lift.';
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${canonical}">
<link rel="icon" href="/assets/favicon-64.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
<header class="nav"><div class="nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="LocaleBench" width="28" height="28">LocaleBench</a>
  <nav class="nav-links">
    <a href="${base}/app">${isZh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${isZh ? '价格 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-act">
    <a class="btn" href="${swap}">${isZh ? 'EN' : '中文'}</a>
    <button class="btn" id="top-login" type="button" data-auth-login>${isZh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${isZh ? '进入工具' : 'Open App'}</a>
  </div>
</div></header>
<main>${body}</main>
<footer class="ft"><div class="wrap">
  <div>${disclaimer}</div>
  <div class="ft-row">
    <div><a href="${base}/privacy">${isZh ? '隐私说明' : 'Privacy'}</a> · <a href="${base}/terms">${isZh ? '使用条款' : 'Terms'}</a> · ${SITE.email}</div>
    <div>WindSeed</div>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');
  const guideCards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '阅读完整指南 →' : 'Read full guide →'}</a>
  </article>`).join('');

  const body = `<div class="wrap">
  <section class="hero">
    <span class="eyebrow">${isZh ? '纯浏览器运行 · 非认证翻译工具 · $19 一次买断' : 'Browser RAM only · Non-certified planner · $19 once'}</span>
    <h1>${isZh ? '上线多语言商城前，先算清字数预算与 hreflang 表' : 'Budget multi-market translation and audit hreflang CSVs before launch'}</h1>
    <p class="lead">${isZh
      ? '面向出海独立站、多语言品牌与电商代运营团队。按商品数与语种测算翻译成本和回本单量，生成标准回退标签，并在本地审查最多 5,000 行翻译表格。'
      : 'Built for DTC brands, wholesale stores, and ecommerce agencies expanding abroad. Estimate translation costs, check break-even orders per market, and audit 5,000 translation rows offline.'}</p>
    <div class="presets">${presetBtns}</div>
    <div class="cta-row">
      <a class="btn btn-pri" href="${base}/app">${isZh ? '免费打开工作台 →' : 'Open Free Workbench →'}</a>
      <a class="btn" href="${base}/pricing">${isZh ? '查看买断价 ($19)' : 'Pricing ($19)'}</a>
    </div>

    <div class="lb-card" id="lb-hero-sim">
      <div class="lb-card-head">
        <h2>${isZh ? '多市场语言扩张矩阵与回本测算器' : 'Multi-Market Locale Expansion Matrix & Word Budget'}</h2>
        <span class="lb-badge" id="lb-hero-badge">3 active locales</span>
      </div>
      <div class="lb-market-grid" id="lb-market-grid"></div>
      <div class="lb-sliders">
        <div class="lb-ctrl"><label><span>${isZh ? '商品 SKU 数' : 'Catalog SKUs'}</span><span id="lb-out-skus">380</span></label><input id="lb-in-skus" type="range" min="50" max="2000" step="10" value="380"></div>
        <div class="lb-ctrl"><label><span>${isZh ? '单品平均词数' : 'Words / SKU'}</span><span id="lb-out-wps">260</span></label><input id="lb-in-wps" type="range" min="60" max="600" step="10" value="260"></div>
        <div class="lb-ctrl"><label><span>${isZh ? '启用目标语种' : 'Target Locales'}</span><span id="lb-out-locs">3</span></label><input id="lb-in-locs" type="range" min="1" max="4" step="1" value="3"></div>
        <div class="lb-ctrl"><label><span>${isZh ? '混合审校单价' : 'Hybrid $/word'}</span><span id="lb-out-rate">$0.035</span></label><input id="lb-in-rate" type="range" min="0.015" max="0.14" step="0.005" value="0.035"></div>
      </div>
      <div class="lb-kpis">
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '目标总译词量' : 'TOTAL TARGET WORDS'}</div><div class="lb-kpi-v" id="lb-kpi-words">315,900</div><div class="lb-kpi-s">${isZh ? '含全站固定文案与商品页' : 'Catalog + static storefront copy'}</div></div>
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '混合审校总预算' : 'HYBRID QA BUDGET'}</div><div class="lb-kpi-v is-acc" id="lb-kpi-cost">$11,057</div><div class="lb-kpi-s" id="lb-kpi-save">Saves vs human</div></div>
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '单市场回本订单数' : 'BREAK-EVEN / LOCALE'}</div><div class="lb-kpi-v" id="lb-kpi-be">113</div><div class="lb-kpi-s" id="lb-kpi-lift">Annual lift floor</div></div>
      </div>
      <pre class="lb-href-box" id="lb-href-preview"></pre>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '专为多语言上线排查设计的四项能力' : 'Four focused checks for multi-market store launches'}</h2>
    <p class="sub">${isZh ? '所有表格计算与错误筛查均在浏览器本地完成，不上传商品库文案或密钥。' : 'All budget math and CSV syntax checks run in local browser memory with zero catalog uploads.'}</p>
    <div class="feat-grid">
      <div class="feat"><h3>${isZh ? '十项上线核查' : 'LC01–LC10 QA Gate'}</h3><p>${isZh ? '覆盖 x-default 回退语言、BCP-47 标签、占位符配对、HTML 闭合与敏感信息检测。' : 'Verifies x-default fallback, BCP-47 tags, variable placeholders, HTML balance, and leaked tokens.'}</p></div>
      <div class="feat"><h3>${isZh ? '5,000 行本地表审查' : '5,000-Row CSV Audit'}</h3><p>${isZh ? '识别七类常见翻译与导出缺陷，并生成防公式注入的 UTF-8 BOM 安全表格。' : 'Flags 7 translation CSV defects locally and exports formula-safe UTF-8 BOM sheets.'}</p></div>
      <div class="feat"><h3>${isZh ? '不足 2 KB 语言切换卡' : 'Zero-JS Switcher Card'}</h3><p>${isZh ? '一键输出无外部脚本的静态切换链接片段、JSON 配置与 90 天可撤回只读简报。' : 'Outputs lightweight hreflang switcher HTML under 2 KB, RFC 8259 JSON, and 90-day redacted briefs.'}</p></div>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '深度实操指南' : 'Localization & hreflang guides'}</h2>
    <div class="guide-grid">${guideCards}</div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? 'LocaleBench — 电商多语言翻译预算与 hreflang 表格审核工作台' : 'LocaleBench — Store Translation Budget & Hreflang CSV Workbench',
    desc: isZh ? '测算多语言商品字数成本与回本订单数，在本地审查 5,000 行翻译与 hreflang 表格，导出低于 2 KB 零脚本切换卡。' : 'Estimate multi-market translation budgets, audit 5,000 translation and hreflang CSV rows in RAM, and export zero-JS switcher cards under 2 KB.',
    canonical: base || '/',
    body,
    scripts: ['/src/landing.js'],
  });
}

export function renderApp(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');

  const body = `<div class="wrap" id="lb-studio">
  <div class="studio-top">
    <h1>${isZh ? '多语言翻译预算与 hreflang 工作台' : 'Translation Budget & Hreflang Workbench'}</h1>
    <div class="nav-act">
      <span class="lb-badge lb-badge-warn" id="tier-pill">${isZh ? '免费版 · 20 行上限' : 'Free · 20-row cap'}</span>
      <button class="btn btn-pri" id="btn-upgrade-pro" type="button" data-checkout-pro>${isZh ? '买断 Pro ($19)' : 'Buy Pro ($19)'}</button>
    </div>
  </div>
  <div class="tabs">
    <button class="tab-btn is-active" data-tab="budget" type="button">${isZh ? '1. 预算与回本' : '1. Budget & ROI'}</button>
    <button class="tab-btn" data-tab="qa" type="button">${isZh ? '2. LC01–LC10 与费用' : '2. LC01–LC10 & Cost'}</button>
    <button class="tab-btn" data-tab="csv" type="button">${isZh ? '3. 翻译表审核' : '3. Locale CSV'}</button>
    <button class="tab-btn" data-tab="card" type="button">${isZh ? '4. 切换卡与 JSON' : '4. Card & JSON'}</button>
  </div>
  <div class="presets">${presetBtns}</div>

  <section class="panel is-active" data-panel="budget">
    <div class="studio-grid">
      <div class="lb-card">
        <div class="form-grid">
          <div class="field"><label for="s-name">${isZh ? '上线方案名称' : 'Rollout Plan Name'}</label><input id="s-name" type="text"></div>
          <div class="field"><label for="s-skus">${isZh ? '商品 SKU 数量' : 'Catalog SKUs'}</label><input id="s-skus" type="number" min="10" max="25000"></div>
          <div class="field"><label for="s-wps">${isZh ? '单品平均词数' : 'Words per SKU'}</label><input id="s-wps" type="number" min="20" max="2000"></div>
          <div class="field"><label for="s-static">${isZh ? '全站固定词数' : 'Static Site Words'}</label><input id="s-static" type="number" min="500" max="200000"></div>
          <div class="field"><label for="s-locs">${isZh ? '目标语种数量' : 'Target Locales'}</label><input id="s-locs" type="number" min="1" max="12"></div>
          <div class="field"><label for="s-hrate">${isZh ? '纯人工单价 ($/词)' : 'Human Rate ($/word)'}</label><input id="s-hrate" type="number" step="0.005" min="0.03" max="0.45"></div>
          <div class="field"><label for="s-airate">${isZh ? '混合审校单价 ($/词)' : 'Hybrid Rate ($/word)'}</label><input id="s-airate" type="number" step="0.005" min="0.005" max="0.25"></div>
          <div class="field"><label for="s-aov">${isZh ? '平均客单价 ($)' : 'Avg Order Value ($)'}</label><input id="s-aov" type="number" min="15" max="5000"></div>
          <div class="field"><label for="s-margin">${isZh ? '商品毛利率 (%)' : 'Gross Margin (%)'}</label><input id="s-margin" type="number" min="5" max="90"></div>
          <div class="field"><label for="s-orders">${isZh ? '原站月均订单' : 'Monthly Base Orders'}</label><input id="s-orders" type="number" min="10" max="500000"></div>
        </div>
        <p style="margin:14px 0 0;font-size:13px"><label><input id="s-xdefault" type="checkbox" checked> ${isZh ? '启用 x-default 默认回退标签' : 'Include x-default fallback hreflang tag'}</label></p>
        <p style="margin:8px 0 0;font-size:13px"><label><input id="s-notice" type="checkbox" checked> ${isZh ? '附加非认证翻译与非排名承诺声明' : 'Attach non-certified translation & no-guarantee notice'}</label></p>
      </div>
      <div class="lb-card">
        <div class="lb-card-head">
          <h2>${isZh ? '预算与回本摘要' : 'Budget & Break-Even Summary'}</h2>
          <span class="lb-badge lb-badge-ok" id="ready-pill">10/10 READY</span>
        </div>
        <div class="kpi-2x2">
          <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '源语言总词数' : 'SOURCE WORDS'}</div><div class="lb-kpi-v" id="k-src-words">0</div></div>
          <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '目标总译词量' : 'TARGET WORDS'}</div><div class="lb-kpi-v" id="k-tgt-words">0</div></div>
          <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '混合审校预算' : 'HYBRID COST'}</div><div class="lb-kpi-v is-acc" id="k-hybrid">$0</div></div>
          <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '单语种回本单' : 'BREAK-EVEN / LOCALE'}</div><div class="lb-kpi-v" id="k-be-loc">0</div></div>
        </div>
        <p id="k-summary-line" style="font-size:13px;color:var(--muted);margin:0"></p>
      </div>
    </div>
  </section>

  <section class="panel" data-panel="qa">
    <div class="lb-card">
      <div class="lb-card-head">
        <h2>${isZh ? 'LC01–LC10 多语言上线检查' : 'LC01–LC10 Localization & Hreflang Checks'}</h2>
        <span class="lb-badge lb-badge-ok" id="lc-score">10/10 (100%)</span>
      </div>
      <div id="lc-list"></div>
    </div>
    <div class="lb-card">
      <div class="lb-card-head"><h2>${isZh ? '主流多语言插件三年费用对比（USD）' : '3-Year Plugin Cost Matrix (USD)'}</h2></div>
      <div class="table-wrap"><table>
        <thead><tr><th>${isZh ? '方案' : 'Product'}</th><th>${isZh ? '标价' : 'Billing'}</th><th>${isZh ? '1 店三年' : '1 Store'}</th><th>${isZh ? '3 店三年' : '3 Stores'}</th><th>${isZh ? '5 店三年' : '5 Stores'}</th><th>${isZh ? '10 店三年' : '10 Stores'}</th></tr></thead>
        <tbody id="cost-matrix-body"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="csv">
    <div class="lb-card">
      <div class="lb-card-head">
        <h2>${isZh ? '批量翻译与 hreflang CSV 审核（最多 5,000 行）' : 'Bulk Translation & Hreflang CSV Audit (up to 5,000 rows)'}</h2>
        <button class="btn btn-pri" id="btn-export-csv" type="button">${isZh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <div class="cta-row" style="margin-bottom:12px">
        <label class="btn" for="csv-file">${isZh ? '上传本地 CSV' : 'Upload Local CSV'}<input id="csv-file" type="file" accept=".csv,text/csv" style="display:none"></label>
        <button class="btn" id="btn-load-clean" type="button">${isZh ? '载入标准示例' : 'Load Clean Sample'}</button>
        <button class="btn" id="btn-load-issue" type="button">${isZh ? '载入缺陷示例' : 'Load Issue Demo'}</button>
      </div>
      <textarea id="csv-input" rows="7" aria-label="Translation CSV"></textarea>
      <div class="kpi-4">
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '已检行数' : 'ROWS'}</div><div class="lb-kpi-v" id="c-rows">0</div></div>
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '问题行数' : 'ISSUES'}</div><div class="lb-kpi-v is-acc" id="c-issues">0</div></div>
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '标签与占位异常' : 'TAG/VAR ERRORS'}</div><div class="lb-kpi-v" id="c-bad-tags">0</div></div>
        <div class="lb-kpi"><div class="lb-kpi-l">${isZh ? '通过率' : 'CLEAN %'}</div><div class="lb-kpi-v" id="c-clean">100%</div></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>${isZh ? '词条键名' : 'KEY'}</th><th>${isZh ? '语言' : 'LOCALE'}</th><th>HREFLANG</th><th>${isZh ? '译文预览' : 'TARGET'}</th><th>${isZh ? '状态' : 'FLAGS'}</th></tr></thead>
        <tbody id="csv-tbody"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="card">
    <div class="lb-card-flush">
      <div class="lb-export-surface">
        <div class="lb-card-head">
          <h2>${isZh ? '零脚本语言切换卡片（低于 2 KB）' : 'Zero-JS Language Switcher Card (<2 KB)'}</h2>
          <span class="lb-badge lb-badge-ok" id="card-bytes">0 B</span>
        </div>
        <div class="lb-preview-well" id="card-preview"></div>
        <div class="field" style="margin-bottom:12px"><label for="card-html-out">${isZh ? 'HTML 片段代码' : 'HTML Card Snippet'}</label><textarea id="card-html-out" rows="5" readonly></textarea></div>
        <div class="field" style="margin-bottom:14px"><label for="json-spec-out">${isZh ? '多语言方案 JSON' : 'Localization Plan JSON'}</label><textarea id="json-spec-out" rows="6" readonly></textarea></div>
        <div class="cta-row" style="margin-bottom:0">
          <button class="btn btn-dark" id="btn-copy-html" type="button">${isZh ? '复制 HTML' : 'Copy HTML'}</button>
          <button class="btn" id="btn-copy-json" type="button">${isZh ? '复制 JSON' : 'Copy JSON'}</button>
          <button class="btn" id="btn-dl-json" type="button">${isZh ? '下载 JSON' : 'Download JSON'}</button>
          <button class="btn btn-pri" id="btn-share-90d" type="button">${isZh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
        </div>
        <p id="share-status" style="margin:10px 0 0;font-size:13px;color:var(--muted)"></p>
      </div>
    </div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? '工作台 — LocaleBench' : 'Workbench — LocaleBench',
    desc: isZh ? '四页签多语言翻译预算、LC01–LC10 检查、5,000 行表格审查与零脚本语言切换卡工作台。' : 'Four-tab localization budget, LC01–LC10 QA gate, 5,000-row translation CSV audit, and zero-JS switcher card workbench.',
    canonical: `${base}/app`,
    body,
    scripts: ['/src/studio.js'],
  });
}

export function renderPricing(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `<div class="wrap">
  <div class="price-card">
    <span class="eyebrow">${isZh ? '一次买断 · 无月费订阅' : 'One-time purchase · No monthly fees'}</span>
    <h1 style="margin:0;font-size:28px">${isZh ? 'LocaleBench Pro' : 'LocaleBench Pro'}</h1>
    <div class="price-val">$${SITE.priceUsd}</div>
    <p style="color:var(--muted);margin:0 0 18px">${isZh ? `叠加优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay $${SITE.promoPriceUsd} with promo code ${SITE.promoCode}.`}</p>
    <ul style="padding-left:20px;margin:0 0 20px;font-size:14px">
      <li>${isZh ? '解锁 5,000 行本地翻译与 hreflang 表格审核' : 'Unlock 5,000-row local translation & hreflang CSV audits'}</li>
      <li>${isZh ? '导出防公式注入的 UTF-8 BOM 安全 CSV' : 'Export formula-safe UTF-8 BOM audited CSV files'}</li>
      <li>${isZh ? '复制不足 2 KB 零脚本切换卡与 JSON 方案' : 'Copy <2 KB zero-JS switcher HTML cards and JSON specs'}</li>
      <li>${isZh ? '生成 90 天可撤回只读上线简报链接' : 'Create revocable 90-day read-only brief links'}</li>
    </ul>
    <div class="cta-row" style="margin-bottom:0">
      <button class="btn btn-pri" type="button" data-checkout-pro>${isZh ? '立即买断 Pro ($19)' : 'Buy Pro ($19 once)'}</button>
      <button class="btn" type="button" data-google-signin>${isZh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return shell({
    lang,
    title: isZh ? '价格 — LocaleBench ($19 一次买断)' : 'Pricing — LocaleBench ($19 one-time)',
    desc: isZh ? 'LocaleBench Pro 仅需 $19 一次买断，无按月订阅费。' : 'LocaleBench Pro is $19 one-time with zero monthly recurring fees.',
    canonical: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const cards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '查看正文 →' : 'Read guide →'}</a>
  </article>`).join('');
  return shell({
    lang,
    title: isZh ? '多语言出海指南 — LocaleBench' : 'Localization & Hreflang Guides — LocaleBench',
    desc: isZh ? '涵盖多语言预算、BCP-47 标签、5,000 行 CSV 审查、插件三年成本对比与零脚本语言切换卡。' : 'Practical guides covering translation budgets, BCP-47 hreflang tags, 5,000-row CSV QA, 3-year plugin costs, and zero-JS switchers.',
    canonical: `${base}/guides`,
    body: `<div class="wrap"><section class="sec"><h1>${isZh ? '多语言与 hreflang 实操指南' : 'Localization & Hreflang Guides'}</h1><p class="sub">${isZh ? '五篇双语参考资料，附数据对照表与常见问题解答。' : 'Five bilingual guides with reference tables, citations, and FAQs.'}</p><div class="guide-grid">${cards}</div></section></div>`,
  });
}

export function renderGuide(lang, guide) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const d = guide[lang];
  const sectionsHtml = d.sections.map((sec) => {
    const pHtml = (sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const tHtml = sec.table ? `<div class="table-wrap" style="margin:14px 0"><table><thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const bHtml = sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '';
    return `<h2>${esc(sec.heading)}</h2>${pHtml}${bHtml}${tHtml}`;
  }).join('');
  const faqHtml = (d.faqs || []).map((f) => `<details><summary>${esc(f.q)}</summary><p style="margin:8px 0 0">${esc(f.a)}</p></details>`).join('');
  const citeHtml = (d.citations || []).map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.label)}</a></li>`).join('');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: d.title, description: d.summary, inLanguage: isZh ? 'zh-CN' : 'en', dateModified: guide.updatedAt || '2026-12-27' },
      { '@type': 'FAQPage', mainEntity: (d.faqs || []).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  const body = `<div class="wrap"><article class="article-wrap">
    <p style="font-size:13px;color:var(--muted);margin:0 0 8px"><a href="${base}/guides">${isZh ? '← 返回指南列表' : '← All guides'}</a> · ${esc(guide.updatedAt || '2026-12-27')}</p>
    <h1>${esc(d.title)}</h1>
    <p style="font-size:16px;color:var(--muted)">${esc(d.summary)}</p>
    ${sectionsHtml}
    <h2>${isZh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqHtml}
    <h2>${isZh ? '参考资料' : 'Sources & References'}</h2>
    <ul>${citeHtml}</ul>
    <div style="margin-top:24px"><a class="btn btn-pri" href="${base}/app">${isZh ? '在 LocaleBench 工作台试算 →' : 'Open LocaleBench Workbench →'}</a></div>
  </article></div>`;
  return shell({ lang, title: `${d.title} — LocaleBench`, desc: d.summary, canonical: `${base}/guides/${guide.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (isZh ? '隐私说明' : 'Privacy Policy') : (isZh ? '使用条款' : 'Terms of Service');
  const body = `<div class="wrap"><article class="article-wrap">
    <h1>${title}</h1>
    ${isPriv
      ? `<p>${isZh ? 'LocaleBench 的预算计算、表格审查与切换卡生成全部在您的浏览器本地内存完成，不向服务器上传翻译 CSV 原文或密钥。' : 'All budget calculations, CSV audits, and switcher-card generation run in your local browser memory. Raw translation CSV rows and keys are never uploaded.'}</p>
         <p>${isZh ? '仅当您主动登录并点击生成 90 天只读简报时，脱敏摘要字段才会保存至边缘数据库并支持随时撤回。' : 'Only when you sign in and create a 90-day read-only brief are redacted summary fields saved with instant revocation support.'}</p>`
      : `<p>${isZh ? 'LocaleBench 为内部多语言规划与语法检查参考工具，不提供经认证的法律、医疗或公证翻译，不保证搜索引擎排名或订单增长。' : 'LocaleBench is an internal localization planning and CSV syntax audit aid. It never provides certified legal, medical, or sworn translations and never guarantees SEO rankings or sales lift.'}</p>
         <p>${isZh ? 'Pro 版本为 $19 一次买断，由 WindSeed 统一处理账户与收款。联系邮箱：support@windseed.app。' : 'Pro access is a $19 one-time payment processed via WindSeed. Contact: support@windseed.app.'}</p>`}
  </article></div>`;
  return shell({ lang, title: `${title} — LocaleBench`, desc: title, canonical: `${base}/${kind}`, body });
}

export function renderShareView(lang) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const body = `<div class="wrap"><article class="article-wrap" id="share-root">
    <h1>${isZh ? '只读多语言上线简报' : 'Read-Only Localization Brief'}</h1>
    <p id="share-msg" style="color:var(--muted)">${isZh ? '正在读取脱敏摘要…' : 'Loading redacted brief…'}</p>
    <div id="share-data"></div>
  </article></div>
  <script>
  (async () => {
    const t = new URLSearchParams(location.search).get('t') || '';
    const msg = document.getElementById('share-msg');
    const out = document.getElementById('share-data');
    if (!t) { msg.textContent = '${isZh ? '缺少简报令牌。' : 'Missing brief token.'}'; return; }
    const r = await fetch('/api/shares/view?t=' + encodeURIComponent(t));
    if (!r.ok) { msg.textContent = '${isZh ? '简报已撤回或过期。' : 'This brief was revoked or expired.'}'; return; }
    const d = await r.json();
    msg.textContent = d.title + ' · ' + d.teamLabel;
    const pre = document.createElement('pre');
    pre.className = 'lb-href-box';
    pre.textContent = JSON.stringify(d.payload, null, 2);
    out.appendChild(pre);
  })();
  </script>`;
  return shell({ lang, title: isZh ? '只读简报 — LocaleBench' : 'Brief — LocaleBench', desc: 'Read-only brief', canonical: `${base}/share`, body });
}
