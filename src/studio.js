/**
 * LocaleBench 四页签工作台：翻译预算与回本、LC01–LC10 与费用矩阵、5,000 行本地 CSV 审核、零脚本语言切换卡与 90 天简报。
 */
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from './presets.js';
import {
  evaluateLocalizationBudget,
  auditTranslationCsv,
  exportSafeCsv,
  buildSwitcherCardHtml,
  buildJsonSpec,
  runLcChecks,
  buildCostMatrix,
} from './calculations.js';
import { fetchAccountState, startCheckout, getSavedToken } from './login.js';
import { SITE } from './identity.js';

function fmtMoney(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function fmtNum(n) { return Math.round(n).toLocaleString('en-US'); }
function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function initStudio() {
  const app = document.getElementById('lb-studio');
  if (!app) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  let pro = false;
  let tok = '';

  const spec = { ...PRESETS[0] };
  let csvText = CLEAN_CSV;

  const account = await fetchAccountState();
  pro = account.pro;
  tok = account.token || getSavedToken();

  const tierPill = document.getElementById('tier-pill');
  const buyBtn = document.getElementById('btn-upgrade-pro');
  if (tierPill) {
    tierPill.textContent = pro ? (isZh ? 'Pro · 5,000 行无限制' : 'Pro · 5,000-row cap') : (isZh ? '免费版 · 20 行上限' : 'Free · 20-row cap');
    if (pro) tierPill.classList.add('is-pro');
  }
  if (buyBtn && pro) buyBtn.style.display = 'none';

  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };

  function syncFormFromSpec() {
    setVal('s-name', spec.planName);
    setVal('s-skus', spec.skus);
    setVal('s-wps', spec.wordsPerSku);
    setVal('s-static', spec.staticSiteWords);
    setVal('s-locs', spec.targetLocales);
    setVal('s-hrate', spec.humanRateUsd);
    setVal('s-airate', spec.hybridRateUsd);
    setVal('s-aov', spec.aovUsd);
    setVal('s-margin', spec.grossMarginPct);
    setVal('s-orders', spec.monthlyBaseOrders);
    const xd = document.getElementById('s-xdefault');
    if (xd) xd.checked = Boolean(spec.hasXDefault);
    const nt = document.getElementById('s-notice');
    if (nt) nt.checked = Boolean(spec.attachNotice);
  }

  function renderAll() {
    const evalRes = evaluateLocalizationBudget(spec);
    const maxRows = pro ? SITE.proMaxRows : SITE.freeMaxRows;
    const audit = auditTranslationCsv(csvText, maxRows);
    const cardHtml = buildSwitcherCardHtml(spec, evalRes, audit);
    const cardBytes = new TextEncoder().encode(cardHtml).length;
    const jsonSpec = buildJsonSpec(spec, evalRes, audit);
    const checks = runLcChecks(spec, evalRes, audit, cardBytes);
    const passCount = checks.filter((c) => c.pass).length;

    // Tab 1 KPIs
    setText('k-src-words', fmtNum(evalRes.sourceWords));
    setText('k-tgt-words', fmtNum(evalRes.totalTargetWords));
    setText('k-hybrid', fmtMoney(evalRes.hybridCostUsd));
    setText('k-be-loc', `${fmtNum(evalRes.breakEvenOrdersPerLocale)}`);
    setText('k-summary-line', isZh
      ? `纯人工预算 ${fmtMoney(evalRes.humanCostUsd)} · 混合审校节省 ${fmtMoney(evalRes.savingsUsd)}（${evalRes.savingsPct}%）· 单笔毛利 ${fmtMoney(evalRes.profitPerOrder)} · 年均增幅门槛 +${evalRes.monthlyBreakEvenLiftPct}%`
      : `Full human ${fmtMoney(evalRes.humanCostUsd)} · Hybrid QA saves ${fmtMoney(evalRes.savingsUsd)} (${evalRes.savingsPct}%) · Profit/order ${fmtMoney(evalRes.profitPerOrder)} · Lift floor +${evalRes.monthlyBreakEvenLiftPct}%`);
    const readyPill = document.getElementById('ready-pill');
    if (readyPill) readyPill.textContent = `${passCount}/10 ${isZh ? '通过' : 'READY'}`;

    // Tab 2 LC checks & Cost matrix
    setText('lc-score', `${passCount}/10 (${Math.round((passCount / 10) * 100)}%)`);
    const lcList = document.getElementById('lc-list');
    if (lcList) {
      lcList.innerHTML = checks.map((c) => `<div class="lb-check-row ${c.pass ? 'is-pass' : 'is-fail'}">
        <span class="lb-code">${c.id}</span>
        <span class="lb-check-label">${esc(isZh ? c.labelZh : c.labelEn)}</span>
        <span class="lb-pill-sm">${c.pass ? (isZh ? '通过' : 'PASS') : (isZh ? '需修正' : 'FIX')}</span>
      </div>`).join('');
    }
    const costBody = document.getElementById('cost-matrix-body');
    if (costBody) {
      costBody.innerHTML = buildCostMatrix().map((r) => `<tr class="${r.name.includes('LocaleBench') ? 'is-us' : ''}">
        <td><strong>${esc(r.name)}</strong></td>
        <td>${esc(r.billing)}</td>
        <td>${fmtMoney(r.stores1)}</td>
        <td>${fmtMoney(r.stores3)}</td>
        <td>${fmtMoney(r.stores5)}</td>
        <td>${fmtMoney(r.stores10)}</td>
      </tr>`).join('');
    }

    // Tab 3 CSV audit
    setText('c-rows', `${audit.auditedRows}${audit.truncated ? '+' : ''}`);
    setText('c-issues', `${audit.issueRows}`);
    setText('c-bad-tags', `${audit.invalidLocaleCount + audit.placeholderCount + audit.htmlTagCount}`);
    setText('c-clean', `${audit.cleanPct}%`);
    const tbody = document.getElementById('csv-tbody');
    if (tbody) {
      tbody.innerHTML = audit.rows.slice(0, 120).map((r) => `<tr>
        <td>${r.rowNum}</td>
        <td><strong>${esc(r.key_id)}</strong></td>
        <td>${esc(r.locale)}</td>
        <td>${esc(r.hreflang_tag)}</td>
        <td>${esc(r.translated_text.slice(0, 36))}</td>
        <td>${r.flags.length ? `<span class="lb-flag-err">${esc(r.flags.join(', '))}</span>` : `<span class="lb-pill-sm">OK</span>`}</td>
      </tr>`).join('');
    }

    // Tab 4 Card & JSON
    setText('card-bytes', `${cardBytes} B`);
    const prev = document.getElementById('card-preview');
    if (prev) prev.innerHTML = cardHtml;
    const snip = document.getElementById('card-html-out');
    if (snip) snip.value = cardHtml;
    const jOut = document.getElementById('json-spec-out');
    if (jOut) jOut.value = jsonSpec;
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('[data-panel]').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === target));
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      Object.assign(spec, found);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      syncFormFromSpec();
      renderAll();
    });
  });

  const bindField = (id, key, isNum = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      spec[key] = isNum ? Number(el.value) : el.value;
      renderAll();
    });
  };
  bindField('s-name', 'planName', false);
  bindField('s-skus', 'skus');
  bindField('s-wps', 'wordsPerSku');
  bindField('s-static', 'staticSiteWords');
  bindField('s-locs', 'targetLocales');
  bindField('s-hrate', 'humanRateUsd');
  bindField('s-airate', 'hybridRateUsd');
  bindField('s-aov', 'aovUsd');
  bindField('s-margin', 'grossMarginPct');
  bindField('s-orders', 'monthlyBaseOrders');
  ['s-xdefault', 's-notice'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      spec[id === 's-xdefault' ? 'hasXDefault' : 'attachNotice'] = el.checked;
      renderAll();
    });
  });

  const csvIn = document.getElementById('csv-input');
  if (csvIn) {
    csvIn.value = csvText;
    csvIn.addEventListener('input', () => { csvText = csvIn.value; renderAll(); });
  }
  const btnClean = document.getElementById('btn-load-clean');
  if (btnClean) btnClean.addEventListener('click', () => { csvText = CLEAN_CSV; if (csvIn) csvIn.value = csvText; renderAll(); });
  const btnIssue = document.getElementById('btn-load-issue');
  if (btnIssue) btnIssue.addEventListener('click', () => { csvText = ISSUE_CSV; if (csvIn) csvIn.value = csvText; renderAll(); });
  const fileIn = document.getElementById('csv-file');
  if (fileIn) {
    fileIn.addEventListener('change', async () => {
      const f = fileIn.files?.[0];
      if (!f) return;
      csvText = await f.text();
      if (csvIn) csvIn.value = csvText;
      renderAll();
    });
  }
  const btnExportCsv = document.getElementById('btn-export-csv');
  if (btnExportCsv) {
    btnExportCsv.addEventListener('click', () => {
      const maxRows = pro ? SITE.proMaxRows : SITE.freeMaxRows;
      const audit = auditTranslationCsv(csvText, maxRows);
      const blob = new Blob([exportSafeCsv(audit)], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'localebench-safe-audit.csv';
      a.click();
    });
  }
  const copyText = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    navigator.clipboard?.writeText(el.value).catch(() => {});
  };
  document.getElementById('btn-copy-html')?.addEventListener('click', () => copyText('card-html-out'));
  document.getElementById('btn-copy-json')?.addEventListener('click', () => copyText('json-spec-out'));
  document.getElementById('btn-dl-json')?.addEventListener('click', () => {
    const val = document.getElementById('json-spec-out')?.value || '{}';
    const blob = new Blob([val], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'localebench-plan.json';
    a.click();
  });
  document.getElementById('btn-share-90d')?.addEventListener('click', async (e) => {
    const status = document.getElementById('share-status');
    if (!pro || !tok) {
      await startCheckout(e.currentTarget);
      return;
    }
    const evalRes = evaluateLocalizationBudget(spec);
    const audit = auditTranslationCsv(csvText, SITE.proMaxRows);
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: evalRes.planName,
        teamLabel: isZh ? '多语言上线简报' : 'Localization Brief',
        payload: {
          planName: evalRes.planName,
          targetLocales: evalRes.targetLocales,
          totalTargetWords: evalRes.totalTargetWords,
          hybridCostUsd: evalRes.hybridCostUsd,
          cleanPct: audit.cleanPct,
          auditedRows: audit.auditedRows,
        },
      }),
    });
    const data = await res.json().catch(() => null);
    if (status) status.textContent = data?.shareUrl ? `${isZh ? '简报链接：' : 'Share link: '}${data.shareUrl}` : (isZh ? '创建失败，请重试' : 'Could not create share link');
  });

  syncFormFromSpec();
  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStudio);
  else initStudio();
}
