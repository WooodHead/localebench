import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';
import {
  evaluateLocalizationBudget,
  auditTranslationCsv,
  exportSafeCsv,
  buildSwitcherCardHtml,
  buildJsonSpec,
  runLcChecks,
  buildCostMatrix,
} from '../src/calculations.js';

test('evaluates skincare EU preset budget and market tiles', () => {
  const res = evaluateLocalizationBudget(PRESETS[0]);
  assert.equal(res.sourceWords, 380 * 260 + 6500);
  assert.equal(res.totalTargetWords, res.sourceWords * 3);
  assert.ok(res.humanCostUsd > res.hybridCostUsd);
  assert.equal(res.marketTiles.length, 4);
  assert.equal(res.marketTiles.filter((t) => t.active).length, 3);
  assert.ok(res.breakEvenOrdersPerLocale > 0);
});

test('audits clean sample CSV with 100% pass and x-default present', () => {
  const audit = auditTranslationCsv(CLEAN_CSV, 5000);
  assert.equal(audit.auditedRows, 8);
  assert.equal(audit.issueRows, 0);
  assert.equal(audit.cleanPct, 100);
  assert.equal(audit.hasXDefaultRow, true);
});

test('detects all 7 localization CSV defect types in issue sample', () => {
  const audit = auditTranslationCsv(ISSUE_CSV, 5000);
  const allFlags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const flag of [
    'PLACEHOLDER_MISMATCH',
    'HTML_TAG_IMBALANCE',
    'INVALID_BCP47_LOCALE',
    'DUPLICATE_KEY_LOCALE',
    'MISSING_FIELD',
    'SENSITIVE_TOKEN_OR_PII_LEAK',
    'FORMULA_RISK',
  ]) {
    assert.ok(allFlags.has(flag), `missing expected flag ${flag}`);
  }
  assert.equal(audit.issueRows, 7);
});

test('enforces row cap and escapes formula prefixes with UTF-8 BOM on export', () => {
  const bigLines = ['key_id,locale,source_text,translated_text,url_path,hreflang_tag,notes'];
  for (let i = 0; i < 30; i++) {
    bigLines.push(`k.${i},fr-FR,Hello,=CMD|test,/fr/,fr-FR,note`);
  }
  const capped = auditTranslationCsv(bigLines.join('\n'), 20);
  assert.equal(capped.auditedRows, 20);
  assert.equal(capped.truncated, true);
  const safe = exportSafeCsv(capped);
  assert.ok(safe.startsWith('\uFEFF'));
  assert.ok(safe.includes("'=CMD|test"));
});

test('builds zero-JS switcher card under 2 KB without external scripts', () => {
  const evalRes = evaluateLocalizationBudget(PRESETS[0]);
  const audit = auditTranslationCsv(CLEAN_CSV, 5000);
  const html = buildSwitcherCardHtml(PRESETS[0], evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes > 200 && bytes <= 2048, `unexpected card size ${bytes}`);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('hreflang="x-default"'));
  assert.ok(html.includes('no certified translation'));
});

test('produces valid JSON spec and passes all 10 LC checks on clean input', () => {
  const evalRes = evaluateLocalizationBudget(PRESETS[0]);
  const audit = auditTranslationCsv(CLEAN_CSV, 5000);
  const html = buildSwitcherCardHtml(PRESETS[0], evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  const specObj = JSON.parse(buildJsonSpec(PRESETS[0], evalRes, audit));
  assert.equal(specObj.tool, 'LocaleBench');
  assert.equal(specObj.cardBytes, bytes);
  assert.ok(specObj.boundary.includes('never provides certified'));
  const checks = runLcChecks(PRESETS[0], evalRes, audit, bytes);
  assert.equal(checks.length, 10);
  assert.ok(checks.every((c) => c.pass));
});

test('computes verified 3-year plugin cost matrix savings', () => {
  const rows = buildCostMatrix();
  assert.equal(rows.length, 5);
  assert.equal(rows[0].stores10, 6300);
  assert.equal(rows[1].stores10, 6120);
  assert.equal(rows[4].stores10, 19);
  assert.equal(rows[0].stores10 - rows[4].stores10, 6281);
});
