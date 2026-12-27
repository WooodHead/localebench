export default {
  slug: 'bulk-5000-row-translation-csv-qa-placeholders-and-html-tags-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Bulk 5,000-Row Translation CSV QA: Placeholders, HTML Tags and Secret Hygiene',
    summary: 'How to audit large ecommerce translation exports locally in browser memory to catch dropped {{variables}}, unclosed HTML markup, duplicate key pairs, formula injection prefixes, and leaked API keys before importing live.',
    sections: [
      {
        heading: '1. Why Broken Placeholders Crash Storefront Templates After Import',
        paragraphs: [
          'Modern Shopify Liquid, WooCommerce Gettext, and React email templates embed dynamic runtime tokens inside translatable strings—examples include {{min_usd}}, {{qty}}, {0}, [[customer_name]], and %s. When freelance editors or automated draft pipelines translate around those tokens, they frequently delete a curly brace, translate the variable name itself ("{{qty}}" turned into "{{menge}}"), or drop the placeholder completely.',
          'Once imported into a production theme, a single altered placeholder can render blank shipping thresholds, literal "undefined" prices, or broken checkout receipts. Auditing every source-and-target row pair as a multiset ensures that every dynamic token appears the exact same number of times in both languages, even when word order flips cleanly for Japanese or German grammar. When outsourcing to multiple translators across regions, include a one-line glossary note explaining that double curly braces, numbered indices, and bracket tokens represent live runtime inputs that must stay untouched character for character. Doing that upfront cuts back-and-forth QA revision rounds dramatically and prevents late-night rollbacks after theme deployment. Teams running automated CI pipelines can also keep the audited reference export inside version control so future copy updates compare cleanly against a verified zero-defect baseline without introducing regressions inside checkout alerts, SMS confirmations, or order-tracking widgets.',
        ],
        table: {
          headers: ['Placeholder Pattern', 'Source Example', 'Broken Target Example', 'Failure Effect'],
          rows: [
            ['Liquid / Handlebars', 'Free over {{min_usd}}', 'Livraison offerte', 'Hides shipping minimum'],
            ['Indexed braces', 'Only {0} left', 'Nur {00} übrig', 'Prints raw token text'],
            ['Printf format', 'Save %d items', 'Sparen Sie %s Teile', 'Wrong format specifier'],
            ['Double bracket', 'Hi [[name]]', 'Hola [[nombre]]', 'Blank greeting on email'],
          ],
        },
      },
      {
        heading: '2. Detecting Unclosed or Mismatched Inline HTML Tags',
        paragraphs: [
          'Product callouts and promo banners routinely mix inline tags such as <b>, <strong>, <em>, and <a> inside translated sentences. A missing closing tag like "<b>{{qty}} Artikel hinzufügen" leaves the remainder of the mobile storefront rendered in bold type or hijacks downstream button click targets.',
          'Robust CSV QA stacks verify two properties simultaneously: the target string must parse as a balanced tag stack with matching opens and closes, and the tag multiset must match the source string so translators do not strip required links or insert unintended script tags.',
        ],
        table: {
          headers: ['HTML Check', 'Valid Target', 'Flagged Target', 'QA Rule'],
          rows: [
            ['Closing tag parity', 'Add <b>{{qty}}</b> items', '<b>{{qty}} items', 'HTML_TAG_IMBALANCE'],
            ['Proper nesting', '<a><b>Read</b></a>', '<a><b>Read</a></b>', 'HTML_TAG_IMBALANCE'],
            ['Void tag handling', 'Line 1<br>Line 2', 'Line 1<br>Line 2', 'Allowed self-closing/void'],
            ['Stripped tag check', '<b>Free</b> delivery', 'Free delivery', 'HTML_TAG_IMBALANCE'],
          ],
        },
      },
      {
        heading: '3. Seven Defect Types Audited Locally Inside 5,000 Rows',
        paragraphs: [
          'Uploading internal catalog exports to random third-party SaaS converters exposes unreleased product names, vendor cost notes, and sometimes pasted staging tokens. Auditing files up to 5,000 rows directly inside local browser RAM guarantees zero server uploads while checking seven structural and hygiene defects in a single pass.',
          'Combine CSV checks with strict duplicate detection on the composite key_id plus locale pair. Importing two conflicting German translations for the same hero banner causes whichever row runs last to silently overwrite the approved copy.',
        ],
        table: {
          headers: ['Defect Flag', 'Trigger Condition', 'Remediation Action', 'Severity'],
          rows: [
            ['FORMULA_RISK', 'Cell starts with =, +, -, @, tab, CR', 'Prefix single quote on safe export', 'High (spreadsheet safety)'],
            ['MISSING_FIELD', 'Blank key_id, locale, source, or target', 'Fill text or drop obsolete key', 'High (blank UI slot)'],
            ['DUPLICATE_KEY_LOCALE', 'Repeated key_id + locale pair', 'Consolidate to one approved row', 'High (overwrite bug)'],
            ['INVALID_BCP47_LOCALE', 'Fails RFC 5646 regex check', 'Normalize hyphens & ISO casing', 'Medium (SEO break)'],
            ['PLACEHOLDER_MISMATCH', 'Token multiset differs from source', 'Restore exact variable names', 'High (broken runtime)'],
            ['HTML_TAG_IMBALANCE', 'Unclosed or mismatched markup', 'Balance tags against source', 'High (layout break)'],
            ['SENSITIVE_TOKEN_OR_PII_LEAK', 'API key, Bearer, or raw email found', 'Redact before vendor sharing', 'Critical (secret leak)'],
          ],
        },
      },
      {
        heading: '4. Defending Excel Users Against Spreadsheet Formula Injection',
        paragraphs: [
          'Whenever translation coordinators open vendor CSV files in Excel or Google Sheets, any text cell beginning with "=", "+", "-", or "@" can execute unintended spreadsheet formulas or hyperlink lookups. Even innocent promotional copy such as "+15% warmer winter fleece" triggers formula evaluation if left unescaped.',
          'Safe CSV exporters prepend a UTF-8 byte-order mark (BOM) so accented European and Japanese glyphs never garble in Excel, and neutralize leading dangerous characters with a single quote prefix before quoting fields strictly per RFC 4180.',
        ],
        table: {
          headers: ['Raw Cell Content', 'Risk in Excel / Sheets', 'Safe Exported Form', 'Preserves Meaning?'],
          rows: [
            ['=HYPERLINK("https://bad")', 'Executes external link formula', "'=HYPERLINK(\"https://bad\")", 'Yes (shown as literal)'],
            ['+20% extra warmth', 'Parsed as numeric formula', "'+20% extra warmth", 'Yes (safe literal text)'],
            ['@support handle', 'Formula prefix warning', "'@support handle", 'Yes (safe literal text)'],
            ['UTF-8 accented text', 'Mojibake without BOM', 'Prepends \\uFEFF UTF-8 BOM', 'Yes (crisp glyphs)'],
          ],
        },
      },
      {
        heading: '5. Keeping API Keys and Customer Emails Out of Vendor Notes',
        paragraphs: [
          'Internal notes columns often accumulate copy-pasted debugging snippets, staging webhook tokens, or support inbox emails like billing@store.com. Before emailing a CSV packet to freelance editors or uploading it to a localization board, scan source, target, and notes columns for credential prefixes (sk_live_, pk_live_, AIza, Bearer) and raw email patterns.',
          'Removing leaked strings before external delivery keeps vendor scopes minimal and avoids unintended account access or privacy complaints under regional data rules. Run a dedicated second pass immediately before final vendor handoff whenever product managers paste fresh campaign copy into staging spreadsheets, because urgency during peak holiday promotions is the leading cause of accidental credential exposure in shared translation files.',
          'Also remember to distinguish internal review workbooks from stripped vendor import packs: keep internal SKU margin notes, wholesale discount codes, and developer bug references inside a private workbook, while exporting only the seven clean localization columns for translators. That simple separation keeps every external review lightweight, traceable, and free of sensitive commercial details. Finally, archive each approved UTF-8 BOM output together with its export date and catalog SKU count so support managers and SEO analysts can confirm exactly which wording went live during any regional promotional window, shipping delay, or policy revision without guessing through unlabelled email attachments.',
        ],
        table: {
          headers: ['Pattern Screened', 'Example Caught', 'Recommended Cleanup', 'Who Reviews'],
          rows: [
            ['Payment secret prefix', 'sk_live_987654...', 'Revoke key & strip cell', 'Engineering'],
            ['Browser API key', 'AIzaSyAbc123...', 'Remove & restrict referrer', 'Engineering'],
            ['Bearer header token', 'Bearer eyJhbGci...', 'Expire session & scrub CSV', 'Security Ops'],
            ['Raw email address', 'ops@company.com', 'Replace with role label', 'Project Manager'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Does LocaleBench upload my 5,000-row CSV to any cloud server?', a: 'No. Every RFC 4180 parse, regex scan, and UTF-8 BOM safe export runs strictly inside your browser memory. Nothing leaves your device unless you intentionally create a redacted brief.' },
      { q: 'How should I handle intentional leading hyphens in bullet copy?', a: 'Review rows flagged FORMULA_RISK manually. Safe export neutralizes leading formula prefixes cleanly so Excel opens the sheet safely; strip the quote only inside trusted importer code if needed.' },
      { q: 'Can Japanese or German reorder placeholders without failing QA?', a: 'Yes. Placeholder validation compares multisets rather than strict string positions, so moving {{qty}} to the front of a Japanese sentence passes cleanly.' },
      { q: 'Why does UTF-8 BOM matter for multilingual CSV exports?', a: 'Desktop Excel on Windows frequently assumes legacy ANSI encoding when no BOM exists, turning French accents and Japanese Kanji into unreadable symbols.' },
      { q: 'What happens if my CSV exceeds the 20-row free preview cap?', a: 'The free tier audits the first 20 rows immediately so you can verify syntax checks. Upgrading to Pro ($19 one-time) unlocks up to 5,000 rows plus safe CSV and brief exports.' },
      { q: 'Should I scan untranslated notes columns for secrets?', a: 'Yes. Internal notes frequently contain copied developer comments or contact emails that editors never need to view.' },
    ],
    citations: [
      { label: 'IETF RFC 4180 — CSV Format Specification', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'OWASP — CSV Injection Prevention Guidance', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'IETF RFC 5646 — BCP 47 Language Tags', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'Shopify Liquid — Objects & Template Placeholders', url: 'https://shopify.dev/docs/api/liquid' },
      { label: 'MDN — HTML Elements & Nesting Rules', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element' },
      { label: 'Unicode Consortium — Byte Order Mark (BOM) FAQ', url: 'https://unicode.org/faq/utf_bom.html' },
      { label: 'Shopify Help Center — Exporting Store CSVs', url: 'https://help.shopify.com/en/manual/products/import-export' },
      { label: 'WordPress Developer Docs — Gettext Localization', url: 'https://developer.wordpress.org/plugins/internationalization/' },
      { label: 'Google Search Central — Multilingual Site Advice', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'W3C — Character Encodings for Beginners', url: 'https://www.w3.org/International/questions/qa-what-is-encoding' },
      { label: 'Shopify App Store — langify CSV Export Overview', url: 'https://apps.shopify.com/langify' },
      { label: 'Shopify App Store — Weglot Translation Dashboard', url: 'https://apps.shopify.com/weglot' },
    ],
  },
  zh: {
    title: '5,000 行电商翻译 CSV 本地审查：占位符、HTML 标签与敏感信息排查',
    summary: '讲解如何在浏览器内存中批量检查多语言导出表格，提前发现丢失的变量占位符、未闭合 HTML 标签、重复键名、公式前缀以及误混入备注的密钥与邮箱。',
    sections: [
      {
        heading: '1. 为什么损坏的变量占位符会让前台页面异常',
        paragraphs: [
          '无论是 Shopify Liquid、WooCommerce 多语言模板还是邮件通知，待翻译文本里都经常夹杂动态变量，例如 {{min_usd}}、{{qty}}、{0}、[[customer_name]] 或 %s。外包编辑或自动草稿在调整语序时，很容易删掉花括号、误翻变量名（把 {{qty}} 改成 {{menge}}），甚至直接漏掉整个占位符。',
          '这类表格一旦导入正式主题，轻则导致满减门槛显示为空白，重则让订单确认邮件出现异常字符。审查时把源文和译文里的占位符分别统计为数量集合，即可在允许语序正常调整的前提下，精准拦截任何漏翻或错拼的变量。给不同地区的外包译员分派任务时，建议提前附上一句简短说明，明确双花括号、数字索引与双中括号都属于系统自动填充内容，必须原样保留不能翻译。这样做不仅能显著减少反复返工的审校轮次，还能防止大促主题上线后半夜紧急回退。对经常迭代文案的团队，还可将审查通过后的干净基准表留档备查，方便后续活动更新逐项比对，避免在结账提醒、短信通知与物流跟踪页面重新带入损坏变量。',
        ],
        table: {
          headers: ['占位符类型', '源文示例', '问题译文示例', '线上影响'],
          rows: [
            ['Liquid / 双花括号', 'Free over {{min_usd}}', 'Livraison offerte', '免邮门槛金额丢失'],
            ['索引花括号', 'Only {0} left', 'Nur {00} übrig', '直接显示错误符号'],
            ['格式化符号', 'Save %d items', 'Sparen Sie %s Teile', '参数类型不一致'],
            ['双中括号', 'Hi [[name]]', 'Hola [[nombre]]', '邮件称呼渲染为空'],
          ],
        },
      },
      {
        heading: '2. 检查未闭合或配对错乱的行内 HTML 标签',
        paragraphs: [
          '商品卖点与顶部通知栏经常包含 <b>、<strong>、<em> 和 <a> 等行内标签。哪怕只漏掉一个闭合标签（例如“<b>{{qty}} Artikel hinzufügen”），都可能让手机端后续大半个页面变成粗体，甚至错乱按钮点击区域。',
          '可靠的审查流程会同时核对两项条件：译文里的标签必须成对闭合、顺序合理；同时标签种类和数量应与源文保持一致，防止误删原有跳转链接或混入多余标签。',
        ],
        table: {
          headers: ['标签检查项', '合格译文', '报错译文', '对应标记'],
          rows: [
            ['闭合配对检查', 'Add <b>{{qty}}</b> items', '<b>{{qty}} items', 'HTML_TAG_IMBALANCE'],
            ['嵌套顺序检查', '<a><b>Read</b></a>', '<a><b>Read</a></b>', 'HTML_TAG_IMBALANCE'],
            ['自闭合空标签', 'Line 1<br>Line 2', 'Line 1<br>Line 2', '允许正常保留'],
            ['漏删原有标签', '<b>Free</b> delivery', 'Free delivery', 'HTML_TAG_IMBALANCE'],
          ],
        },
      },
      {
        heading: '3. 单次本地扫描覆盖七类翻译表格缺陷',
        paragraphs: [
          '把包含新品标题、内部备注甚至测试密钥的表格上传给来历不明的在线转换器，存在不小的泄密风险。直接在浏览器本地内存检查最多 5,000 行数据，无需任何文件上传即可一次性排查七类常见错误。',
          '同时务必核查“key_id + locale”组合是否重复。如果同一语言下出现两条相同词条键名，导入时后者往往会直接覆盖前一条已经审校好的正式文案。',
        ],
        table: {
          headers: ['缺陷标记', '触发条件', '修复方式', '风险等级'],
          rows: [
            ['FORMULA_RISK', '单元格以 =、+、-、@ 等开头', '导出安全表时前加单引号', '高（表格安全）'],
            ['MISSING_FIELD', '缺失键名、语种、源文或译文', '补全文案或删除废弃行', '高（前台空白）'],
            ['DUPLICATE_KEY_LOCALE', '重复出现相同键名与语种', '合并并保留唯一审定行', '高（导入覆盖）'],
            ['INVALID_BCP47_LOCALE', '不符合 RFC 5646 标签规范', '改为连字符与标准大小写', '中（SEO 受损）'],
            ['PLACEHOLDER_MISMATCH', '变量集合与源文不一致', '还原原始变量名与数量', '高（显示异常）'],
            ['HTML_TAG_IMBALANCE', '标签未闭合或数量不匹配', '对照源文补全成对标签', '高（排版错乱）'],
            ['SENSITIVE_TOKEN_OR_PII_LEAK', '检测到接口密钥或个人邮箱', '交给外部团队前彻底脱敏删除', '极高（信息泄露）'],
          ],
        },
      },
      {
        heading: '4. 防止表格软件误执行危险公式前缀',
        paragraphs: [
          '翻译协调员使用 Excel 或在线表格打开 CSV 时，任何以 “=”、“+”、“-” 或 “@” 开头的单元格都可能被当作公式处理。哪怕是正常的商品文案（例如 “+20% 保暖升级”），不经转义也可能触发错误运算或外部链接提示。',
          '导出的安全 CSV 会主动在文件开头加上 UTF-8 BOM 字节序标记，保证法语重音符号与日文汉字不会乱码，并对可疑前缀统一补上单引号转义。',
        ],
        table: {
          headers: ['原始单元格内容', '表格软件风险', '安全导出写法', '语义是否保留'],
          rows: [
            ['=HYPERLINK("https://bad")', '可能触发外部链接公式', "'=HYPERLINK(\"https://bad\")", '是（纯文本显示）'],
            ['+20% extra warmth', '被误识别为算术公式', "'+20% extra warmth", '是（安全文字）'],
            ['@support handle', '触发公式提示警告', "'@support handle", '是（安全文字）'],
            ['带重音符与日文字符', '缺少 BOM 时易乱码', '文件头加入 UTF-8 BOM', '是（字符清晰）'],
          ],
        },
      },
      {
        heading: '5. 清理备注列里的密钥与个人联系方式',
        paragraphs: [
          '项目内部备注列常常保留着临时粘贴的接口密钥、测试令牌或财务邮箱（例如 billing@store.com）。在把表格发给外部译员或协作平台之前，先全面扫查源文、译文和备注列里的敏感特征，可以避免不必要的权限与隐私风险。',
          '一旦检出 sk_live_、pk_live_、AIza 或 Bearer 等开头的关键字段，建议立刻作废并更换对应密钥，再重新导出干净表格。每当商品运营在促销临近前临时往暂存表格里补写新文案，务必在发送给外部编辑前再次扫描一遍，因为赶进度期间正是误贴测试凭证的高发时段。',
          '同时养成将内部审校表与外部交付包彻底分开的习惯：毛利率备注、内部折扣码和开发排查记录只留在私有文件内，导出给翻译人员的表格只保留七列干净文案字段，让每次外部协作既精简清晰又稳妥安全。',
        ],
        table: {
          headers: ['检查特征', '拦截示例', '建议处理动作', '责任角色'],
          rows: [
            ['支付密钥前缀', 'sk_live_987654...', '作废旧密钥并清空单元格', '研发团队'],
            ['前端调用密钥', 'AIzaSyAbc123...', '删除并限制来源域名', '研发团队'],
            ['会话令牌文字', 'Bearer eyJhbGci...', '使会话失效并重写备注', '安全运维'],
            ['原始邮箱地址', 'ops@company.com', '替换为岗位角色称呼', '项目负责'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'LocaleBench 会把我的 5,000 行 CSV 上传到服务器吗？', a: '不会。所有表格解析、规则核查和安全导出全部在您的浏览器本地内存中运行，文件原文不会离开您的设备。' },
      { q: '文案里本来就带减号或加号开头怎么办？', a: '人工复核对应提示即可。安全导出会加上单引号避免表格软件误判为公式，导入正式系统前可根据目标平台规则决定是否去除。' },
      { q: '日文或德文调整了变量顺序会误报错吗？', a: '不会。校验对比的是变量出现的种类和次数，而非固定先后位置，因此正常语序调整均可顺利通过。' },
      { q: '为什么导出时建议保留 UTF-8 BOM？', a: '桌面版 Excel 在没有 BOM 标记时常会误按旧编码读取文件，导致法语重音符号和日文汉字显示为乱码。' },
      { q: '免费版超出 20 行上限后会怎样？', a: '免费版会先审查前 20 行供您核验规则效果；升级 $19 一次买断的 Pro 版后即可处理最多 5,000 行并解锁安全导出与 90 天简报。' },
      { q: '内部备注列也需要检查密钥吗？', a: '非常有必要。实际工作中最容易泄露开发令牌或员工邮箱的位置往往正是备注列。' },
    ],
    citations: [
      { label: 'IETF RFC 4180 — CSV 通用格式规范', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'OWASP — CSV 注入防护说明', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'IETF RFC 5646 — BCP 47 语言标签', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'Shopify Liquid 模板变量文档', url: 'https://shopify.dev/docs/api/liquid' },
      { label: 'MDN — HTML 元素与嵌套规则', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element' },
      { label: 'Unicode 联盟 — BOM 字节序标记说明', url: 'https://unicode.org/faq/utf_bom.html' },
      { label: 'Shopify 帮助中心 — 导表操作', url: 'https://help.shopify.com/en/manual/products/import-export' },
      { label: 'WordPress 开发者文档 — Gettext 本地化', url: 'https://developer.wordpress.org/plugins/internationalization/' },
      { label: 'Google 搜索中心 — 多语言站点指南', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'W3C — 字符编码入门问答', url: 'https://www.w3.org/International/questions/qa-what-is-encoding' },
      { label: 'Shopify 应用商店 — langify', url: 'https://apps.shopify.com/langify' },
      { label: 'Shopify 应用商店 — Weglot', url: 'https://apps.shopify.com/weglot' },
    ],
  },
};
