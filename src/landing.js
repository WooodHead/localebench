/**
 * LocaleBench 首页交互：多市场语言扩张卡片矩阵、翻译预算与回本测算器。
 */
import { PRESETS } from './presets.js';
import { evaluateLocalizationBudget } from './calculations.js';

function fmtMoney(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
function fmtNum(n) {
  return Math.round(n).toLocaleString('en-US');
}

function initLanding() {
  const root = document.getElementById('lb-hero-sim');
  if (!root) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  let active = PRESETS[0];

  const state = {
    skus: active.skus,
    wordsPerSku: active.wordsPerSku,
    targetLocales: active.targetLocales,
    hybridRateUsd: active.hybridRateUsd,
    aovUsd: active.aovUsd,
    grossMarginPct: active.grossMarginPct,
    staticSiteWords: active.staticSiteWords,
    humanRateUsd: active.humanRateUsd,
    monthlyBaseOrders: active.monthlyBaseOrders,
    markets: active.markets,
  };

  function render() {
    const res = evaluateLocalizationBudget(state);
    const grid = document.getElementById('lb-market-grid');
    if (grid) {
      grid.innerHTML = res.marketTiles.map((m) => {
        const cls = m.active ? 'lb-tile is-active' : 'lb-tile is-dim';
        const statusTxt = m.active ? (isZh ? '已纳入' : 'Active') : (isZh ? '待扩展' : 'Queued');
        return `<div class="${cls}">
          <div class="lb-tile-top"><strong>${m.code}</strong><span class="lb-tile-tag">${statusTxt}</span></div>
          <div class="lb-tile-name">${isZh ? m.labelZh : m.labelEn} · +${m.expansionPct}%</div>
          <div class="lb-tile-cost">${fmtMoney(m.hybridCostUsd)}</div>
          <div class="lb-tile-sub">${fmtNum(m.expandedWords)} ${isZh ? '词' : 'words'} · ${m.breakEvenOrders} ${isZh ? '单回本' : 'orders BE'}</div>
        </div>`;
      }).join('');
    }
    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('lb-out-skus', `${state.skus}`);
    setText('lb-out-wps', `${state.wordsPerSku}`);
    setText('lb-out-locs', `${state.targetLocales}`);
    setText('lb-out-rate', `$${Number(state.hybridRateUsd).toFixed(3)}`);
    setText('lb-kpi-words', fmtNum(res.totalTargetWords));
    setText('lb-kpi-cost', fmtMoney(res.hybridCostUsd));
    setText('lb-kpi-save', `${isZh ? '较纯人工省' : 'Saves vs human'} ${fmtMoney(res.savingsUsd)} (${res.savingsPct}%)`);
    setText('lb-kpi-be', `${fmtNum(res.breakEvenOrdersPerLocale)}`);
    setText('lb-kpi-lift', `${isZh ? '年均增幅门槛' : 'Annual lift floor'}: +${res.monthlyBreakEvenLiftPct}%`);
    setText('lb-kpi-human', fmtMoney(res.humanCostUsd));
    setText('lb-hero-badge', `${res.targetLocales} ${isZh ? '个目标市场' : 'active locales'} · ${res.savingsPct}% ${isZh ? '成本差' : 'saved'}`);

    const hrefEl = document.getElementById('lb-href-preview');
    if (hrefEl) {
      const lines = ['<link rel="alternate" hreflang="x-default" href="https://shop.example/" />'];
      res.marketTiles.filter((m) => m.active).forEach((m) => {
        lines.push(`<link rel="alternate" hreflang="${m.code}" href="https://shop.example/${m.code.toLowerCase()}/" />`);
      });
      hrefEl.textContent = lines.join('\n');
    }
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      active = found;
      Object.assign(state, {
        skus: found.skus,
        wordsPerSku: found.wordsPerSku,
        targetLocales: found.targetLocales,
        hybridRateUsd: found.hybridRateUsd,
        humanRateUsd: found.humanRateUsd,
        staticSiteWords: found.staticSiteWords,
        aovUsd: found.aovUsd,
        grossMarginPct: found.grossMarginPct,
        monthlyBaseOrders: found.monthlyBaseOrders,
        markets: found.markets,
      });
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
      setVal('lb-in-skus', state.skus);
      setVal('lb-in-wps', state.wordsPerSku);
      setVal('lb-in-locs', state.targetLocales);
      setVal('lb-in-rate', state.hybridRateUsd);
      render();
    });
  });

  const bindRange = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      state[key] = Number(el.value);
      render();
    });
  };
  bindRange('lb-in-skus', 'skus');
  bindRange('lb-in-wps', 'wordsPerSku');
  bindRange('lb-in-locs', 'targetLocales');
  bindRange('lb-in-rate', 'hybridRateUsd');
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLanding);
  else initLanding();
}
