export default {
  slug: 'weglot-vs-langify-vs-multilingualpress-3-year-cost-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Weglot vs langify vs MultilingualPress: 3-Year Multi-Store Cost Guide',
    summary: 'Side-by-side 36-month pricing comparison across Shopify and WooCommerce translation plugins—showing real subscription totals for 1, 3, 5, and 10 stores versus a $19 one-time planning and CSV audit workbench.',
    sections: [
      {
        heading: '1. Verified Public Listing Prices Across Four Paid Translation Apps',
        paragraphs: [
          'Ecommerce translation tools almost universally charge recurring per-store subscriptions that multiply quietly as brands add regional storefronts, B2B portals, or client accounts. Based on live marketplace catalog snapshots, Weglot lists entry paid plans around $17 per month per store (816 reviews, 4.5 stars), while langify lists $17.50 per month per store (718 reviews, 4.7 stars).',
          'On WooCommerce, MultilingualPress bills $149 per year per license, and TIV Globus lists $99 per year. While individual monthly fees appear modest during launch month, running ten regional storefronts or agency client sites across thirty-six months turns small SaaS fees into multi-thousand-dollar fixed overhead. Finance reviewers comparing build-versus-buy options should also tally setup labor, spreadsheet QA hours, and ongoing theme conflict checks whenever a marketplace vendor ships breaking major updates across peak retail quarters.',
          'Before locking into an annual subscription contract, test how many unique strings your catalog actually needs to update each quarter. Stores with stable seasonal assortments—such as homeware, specialty cosmetics, skincare, luggage, or hardware suppliers—often export and translate copy only two to four times per year, making ongoing monthly proxy fees far less economical than one-time local verification paired with native platform localization tables.',
        ],
        table: {
          headers: ['Product', 'Platform', 'Listed Entry Price', 'Catalog Reviews / Rating', 'Primary Role'],
          rows: [
            ['langify - translate your store', 'Shopify', '$17.50 / store / mo', '718 reviews · 4.7★', 'Live store syncing & switcher'],
            ['Weglot: AI Translation & SEO', 'Shopify', '$17.00 / store / mo', '816 reviews · 4.5★', 'Hosted proxy & AI draft sync'],
            ['MultilingualPress', 'WooCommerce', '$149 / store / yr', 'Woo catalog listing', 'Multisite WP connections'],
            ['TIV Globus', 'WooCommerce', '$99 / store / yr', 'Woo catalog listing', 'Store localization helper'],
            ['LocaleBench Pro', 'Web / Browser', '$19 one-time', 'Standalone planner', 'Budget, CSV QA & <2 KB card'],
          ],
        },
      },
      {
        heading: '2. Three-Year Total Cost of Ownership (1, 3, 5, and 10 Stores)',
        paragraphs: [
          'Notice how sharply the math widens once you manage more than one storefront. A single store running langify for thirty-six months pays $630 before accounting for extra word-tier upgrades; ten stores reach $6,300. On Weglot entry pricing, one store totals $612 and ten stores hit $6,120—frequently much higher once catalog word counts cross starter quotas.',
          'By contrast, teams using native free platform features (such as Shopify Translate & Adapt) paired with LocaleBench Pro for budgeting, LC01–LC10 verification, and 5,000-row CSV QA pay $19 once across all internal projects—saving up to $6,281 versus ten langify seats over three years.',
        ],
        table: {
          headers: ['Product', '1 Store (3 Yrs)', '3 Stores (3 Yrs)', '5 Stores (3 Yrs)', '10 Stores (3 Yrs)'],
          rows: [
            ['langify - translate your store', '$630', '$1,890', '$3,150', '$6,300'],
            ['Weglot: AI Translation & SEO', '$612', '$1,836', '$3,060', '$6,120'],
            ['MultilingualPress', '$447', '$1,341', '$2,235', '$4,470'],
            ['TIV Globus', '$297', '$891', '$1,485', '$2,970'],
            ['LocaleBench Pro', '$19', '$19', '$19', '$19'],
          ],
        },
      },
      {
        heading: '3. When You Actually Need a Hosted Plugin vs a Static Audit Workbench',
        paragraphs: [
          'To be completely fair, LocaleBench does not replace runtime translation hosting, automated machine-translation sync, or checkout currency switching. If you want zero developer involvement and automatic background machine drafts updated whenever a new SKU publishes, a hosted app like Weglot or langify earns its monthly fee.',
          'However, agencies auditing client spreadsheets, stores already exporting CSVs into native multilingual themes, and finance leads validating expansion budgets before committing to SaaS contracts do not need another $17/month subscription just to check placeholders, BCP-47 tags, and break-even order volume.',
        ],
        table: {
          headers: ['Capability', 'Weglot / langify', 'MultilingualPress', 'LocaleBench Pro ($19 once)'],
          rows: [
            ['Live runtime translation sync', 'Yes (hosted/app)', 'WP multisite native', 'No (offline planner)'],
            ['Pre-launch word budget & ROI', 'Basic word quotas', 'No', 'Yes (3 presets + sliders)'],
            ['5,000-row CSV placeholder QA', 'Limited / manual', 'No', 'Yes (7 defect flags in RAM)'],
            ['Zero-JS <2 KB switcher card', 'No (loads app JS)', 'Theme dependent', 'Yes (clean HTML + CSS)'],
            ['Safe Excel BOM export', 'Varies by plan', 'Manual WP export', 'Yes (formula-escaped)'],
          ],
        },
      },
      {
        heading: '4. Hidden Renewal Triggers: Word-Tier Overages and Theme Bloat',
        paragraphs: [
          'Many merchants select an entry $17/month plan assuming flat pricing indefinitely, only to trigger automatic tier jumps once blog posts, filter facets, or customer reviews push translated word totals past starter thresholds. Always audit static site copy plus dynamic SKU descriptions before comparing starter app quotes.',
          'Separately, third-party translation widgets frequently inject extra JavaScript bundles that add layout shift or delay mobile paint times on lower-tier phones. Pre-generating clean static hreflang link HTML and <2 KB language switchers keeps storefront markup lean.',
        ],
        table: {
          headers: ['Hidden Cost Factor', 'How It Appears', 'How to Control It', 'Savings Impact'],
          rows: [
            ['Word-quota tier jumps', 'Auto-upgrade as SKUs grow', 'Deduplicate identical keys first', '15%–30% fewer words'],
            ['Extra store seat fees', 'Separate bill per domain', 'Centralize QA in local workbench', 'Up to $6,281 / 10 stores'],
            ['Widget JS overhead', 'Slower mobile page render', 'Use static hreflang & <2 KB card', 'Zero extra runtime JS'],
            ['Post-launch rework', 'Broken tags / lost variables', 'Run LC01–LC10 pre-import gate', 'Avoids emergency fixes'],
          ],
        },
      },
      {
        heading: '5. Practical Hybrid Stack Recommendation for Lean DTC Teams',
        paragraphs: [
          'If your team runs Shopify Markets or native WooCommerce subfolders, start by sizing the catalog inside LocaleBench, auditing the exported translation CSV cleanly for all seven defect flags, and importing verified strings directly into native platform tables. Reserve recurring SaaS budgets strictly for workflows where continuous automated syncing pays for itself every month.',
          'This planning comparison uses publicly displayed baseline pricing snapshots and does not predict future vendor pricing changes, enterprise discounts, or search-traffic outcomes. Always re-confirm exact billing tiers, word-count caps, and cancellation terms directly on each vendor checkout page before signing multi-year contracts, and keep an archived copy of your clean translated CSV independent of any third-party proxy so you retain full ownership of approved brand copy even if you migrate ecommerce platforms later. For finance teams managing multiple subsidiary domains, consolidating pre-launch CSV QA and break-even modeling into a single flat-rate workbench eliminates duplicate tool renewals while keeping every localization decision documented with consistent, reproducible assumptions.',
        ],
        table: {
          headers: ['Team Profile', 'Recommended Stack', 'Estimated 3-Yr Software Cost', 'Notes'],
          rows: [
            ['1-store lean DTC launch', 'Native theme + LocaleBench Pro', '$19 fixed', 'No recurring plugin bill'],
            ['Agency managing 10 clients', 'Client native + LocaleBench Pro', '$19 for QA seat', 'Up to $6,281 saved vs SaaS'],
            ['Fast-changing 5k-SKU catalog', 'Weglot/langify + LocaleBench QA', 'Plugin + $19 QA', 'Prevents broken tag imports'],
            ['WP Multisite editorial brand', 'MultilingualPress + LocaleBench QA', '$447/site + $19', 'Solid long-term WP isolation'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Are these 3-year costs based on actual listed prices?', a: 'Yes. The table multiplies entry monthly/yearly public listing prices ($17.50/mo, $17/mo, $149/yr, $99/yr) across 36 months without guessing custom enterprise add-ons or word-tier overages.' },
      { q: 'Does LocaleBench replace Weglot or langify runtime syncing?', a: 'No. LocaleBench is an offline-in-browser planning, budgeting, CSV syntax QA, and static switcher-card generator. You still use your platform native localization or a hosted plugin to serve live translated pages.' },
      { q: 'Why do agencies save the most with a one-time QA workbench?', a: 'Recurring translation apps usually bill per store domain. An agency auditing ten client spreadsheets avoids stacking ten parallel tool subscriptions just to catch duplicate keys, bad BCP-47 tags, and broken variables.' },
      { q: 'Is the $19 Pro price really one-time with no monthly renewal?', a: 'Yes. LocaleBench Pro is $19 once (or $14.25 with WELCOME25), unlocking 5,000-row CSV audits, safe UTF-8 BOM exports, JSON specs, and 90-day revocable brief links.' },
      { q: 'Could vendor pricing change over three years?', a: 'Yes. Marketplace vendors frequently adjust monthly tiers and word limits over time, which is why fixed one-time local tooling helps protect predictable QA budgets.' },
      { q: 'Can I audit Shopify Translate & Adapt CSVs in LocaleBench?', a: 'Yes. Map your export columns to key_id, locale, source_text, translated_text, url_path, hreflang_tag, and notes to inspect up to 5,000 rows locally.' },
    ],
    citations: [
      { label: 'Shopify App Store — Weglot: AI Translation & SEO', url: 'https://apps.shopify.com/weglot' },
      { label: 'Shopify App Store — langify - translate your store', url: 'https://apps.shopify.com/langify' },
      { label: 'WooCommerce — MultilingualPress', url: 'https://woocommerce.com/products/multilingualpress' },
      { label: 'WooCommerce — TIV Globus', url: 'https://woocommerce.com/products/tiv-globus' },
      { label: 'Shopify Help Center — Translate & Adapt Overview', url: 'https://help.shopify.com/en/manual/markets/languages' },
      { label: 'Google Search Central — Localized Versions', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'IETF RFC 5646 — Language Tags (BCP 47)', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'IETF RFC 4180 — CSV Standard', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'OWASP — CSV Injection Guidance', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'W3C — Internationalization Articles', url: 'https://www.w3.org/International/articles/language-tags/' },
      { label: 'MDN — HTML hreflang Attribute', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link#hreflang' },
    ],
  },
  zh: {
    title: 'Weglot、langify 与 MultilingualPress 三年多店费用对比',
    summary: '横向测算四款主流 Shopify 与 WooCommerce 多语言插件在 1、3、5、10 家门店下的 36 个月真实账单，对比 $19 一次买断的本地预算与表格审核方案。',
    sections: [
      {
        heading: '1. 四款在售付费多语言插件的公开标价',
        paragraphs: [
          '电商多语言插件几乎普遍按单店订阅收费，品牌一旦新增区域子站、批发门户或代运营客户站点，月费便会成倍累加。根据商品库实时快照，Weglot 入门付费档约 $17/月/店（816 条评价，4.5 分），langify 约 $17.50/月/店（718 条评价，4.7 分）。',
          '在 WooCommerce 生态中，MultilingualPress 标价 $149/年/店，TIV Globus 为 $99/年。单个门店首月看似乎不高，但若同时管理十家站点连续运行 36 个月，小额订阅费就会累积为数千美元的固定支出。财务人员在比较自建与采购方案时，还应一并计入初期搭建工时、表格人工抽查耗时，以及插件大版本更新后引发主题兼容性排查的隐性成本。',
          '签下按年订阅合同前，先评估自己每年真正需要更新几次商品文案。家居、美妆、箱包和工业配件等按季度上新的稳定类目，往往一年只集中导出和翻译两到四次；相比按月不断续费的托管服务，配合平台原生多语言导入与一次买断的本地审查工具明显更具性价比。',
        ],
        table: {
          headers: ['产品名称', '所属平台', '入门公开标价', '评价与评分', '主要定位'],
          rows: [
            ['langify - translate your store', 'Shopify', '$17.50 / 店 / 月', '718 评价 · 4.7★', '商店同步与切换组件'],
            ['Weglot: AI Translation & SEO', 'Shopify', '$17.00 / 店 / 月', '816 评价 · 4.5★', '托管翻译与自动同步'],
            ['MultilingualPress', 'WooCommerce', '$149 / 店 / 年', 'WooCommerce 商品库', '多站点内容关联'],
            ['TIV Globus', 'WooCommerce', '$99 / 店 / 年', 'WooCommerce 商品库', '商店本地化扩展'],
            ['LocaleBench Pro', '纯浏览器工具', '$19 一次买断', '独立规划工具', '预算、CSV 审查与静态卡'],
          ],
        },
      },
      {
        heading: '2. 1、3、5、10 家门店三年总费用矩阵',
        paragraphs: [
          '多门店扩张会让费用差距迅速拉大。单店使用 langify 三年需支付 $630（未含超出词量档位加价），十家门店高达 $6,300；Weglot 入门档单店三年为 $612，十家门店为 $6,120。',
          '相比之下，利用平台自带免费多语言导入能力并搭配 LocaleBench Pro 进行字数预算、LC01–LC10 核查与 5,000 行表格审核，全部内部项目仅需 $19 一次买断，十店三年最高可省 $6,281。',
        ],
        table: {
          headers: ['方案', '1 店三年', '3 店三年', '5 店三年', '10 店三年'],
          rows: [
            ['langify - translate your store', '$630', '$1,890', '$3,150', '$6,300'],
            ['Weglot: AI Translation & SEO', '$612', '$1,836', '$3,060', '$6,120'],
            ['MultilingualPress', '$447', '$1,341', '$2,235', '$4,470'],
            ['TIV Globus', '$297', '$891', '$1,485', '$2,970'],
            ['LocaleBench Pro', '$19', '$19', '$19', '$19'],
          ],
        },
      },
      {
        heading: '3. 什么时候需要托管插件，什么时候用本地审核工作台',
        paragraphs: [
          '客观来说，LocaleBench 并不替代线上实时翻译托管、自动机翻同步或结账币种切换。如果您的团队希望完全零开发接入、每次上新商品后后台自动生成初稿，Weglot 或 langify 确实物有所值。',
          '但对于只做导出表审核的代运营团队、已经使用平台原生多语言目录的品牌站，以及在采购前想先算清投入产出比的财务人员而言，完全没有必要再多开一个按月扣费的订阅账号。',
        ],
        table: {
          headers: ['能力对比', 'Weglot / langify', 'MultilingualPress', 'LocaleBench Pro ($19)'],
          rows: [
            ['线上实时翻译同步', '支持（托管/插件）', 'WP 多站点原生', '不支持（本地规划）'],
            ['上线前字数与回本测算', '基础词量统计', '不支持', '支持（三预设+滑块）'],
            ['5,000 行占位符与标签审核', '有限/需人工', '不支持', '支持（七类缺陷本地查）'],
            ['低于 2 KB 零脚本切换卡', '否（加载插件脚本）', '视主题而定', '支持（纯净 HTML+CSS）'],
            ['防公式注入 BOM 安全表', '随套餐而定', '手动导出', '支持（自动转义）'],
          ],
        },
      },
      {
        heading: '4. 隐性续费触发点：词量超档与额外脚本体积',
        paragraphs: [
          '很多商家选了 $17/月的入门档，以为支出会一直固定，结果博客文章、筛选页面与评价累计超过词量上限后，账单会自动跳升至更高档位。比较报价前，务必把静态文案与全量 SKU 正文一并算进词量预算。',
          '此外，第三方翻译挂件常会加载额外的外部脚本，在中低端手机上可能拖慢首屏显示。提前准备好纯净的静态 hreflang 代码和低于 2 KB 的语言切换卡片，有助于保持页面轻快。',
        ],
        table: {
          headers: ['隐性开销项', '常见表现', '控制办法', '节省空间'],
          rows: [
            ['词量超额跳档', 'SKU 增多触发自动升档', '报价前先合并重复键名', '减少 15%–30% 词量'],
            ['多店按域计费', '每个域名单独出账单', '本地统一做上线前审核', '十店最高省 $6,281'],
            ['前台脚本负担', '手机首屏加载变慢', '改用静态切换卡与代码', '零额外运行脚本'],
            ['导入后返工', '标签断裂与变量丢失', '先过 LC01–LC10 核查', '避免紧急修复成本'],
          ],
        },
      },
      {
        heading: '5. 精益出海团队的实用组合建议',
        paragraphs: [
          '若站点采用 Shopify Markets 或 WooCommerce 原生子目录，建议先用 LocaleBench 估算字数与回本单量，将导出表审查至 100% 干净后再导回后台；仅在确需持续自动同步的业务上保留按月订阅工具。',
          '以上对比基于公开展示的入门标价快照，不代表厂商未来调价、大客户折扣或具体搜索流量结果。签署长期合同前，请务必在各厂商结账页面再次核对实际计费档位、词量上限与退订规则，并在本地始终留存一份干净的已审定翻译 CSV 备份，确保未来更换建站平台时依然完整保留全部品牌译文资产。对于同时管理多个子品牌域名的团队，把上线前审核与预算测算统一放在一套固定价格工具中，能避免重复订阅并让每一次出海预算评估都有据可查。',
        ],
        table: {
          headers: ['团队类型', '推荐组合', '三年软件预计开销', '说明'],
          rows: [
            ['单店轻量化出海', '平台原生多语言 + LocaleBench Pro', '固定 $19', '无按月插件费用'],
            ['管理十家客户的代运营', '客户后台 + LocaleBench Pro', '审核端仅 $19', '较订阅最高省 $6,281'],
            ['高频上新 5,000 SKU 站', 'Weglot/langify + LocaleBench 审查', '插件费 + $19', '防止坏标签批量导入'],
            ['WP 多站点内容品牌', 'MultilingualPress + LocaleBench', '$447/站 + $19', '各语言站点隔离清晰'],
          ],
        },
      },
    ],
    faqs: [
      { q: '表里的三年总价是基于真实公开标价吗？', a: '是的。直接按入门公开标价（$17.50/月、$17/月、$149/年、$99/年）乘以 36 个月计算，尚未包含词量超额升档等额外费用。' },
      { q: 'LocaleBench 可以替代 Weglot 的实时同步吗？', a: '不能。本工具专注预算估算、CSV 语法检查与零脚本切换卡导出，实时网页展示仍依赖您的电商平台原生功能或已安装的多语言插件。' },
      { q: '为什么代运营团队节省最多？', a: '多数订阅插件按站点域名逐个计费。使用一次买断的本地审查工具后，检查十个客户表格无需购买十份并行订阅。' },
      { q: '$19 的 Pro 版本真的是永久买断吗？', a: '是的。一次支付 $19（叠加 WELCOME25 为 $14.25），没有月费或年费续扣，直接解锁 5,000 行审核、安全导出与 90 天只读简报。' },
      { q: '未来三年厂商可能会涨价吗？', a: '有可能。市场插件常会调整套餐价格与词量门槛，而一次买断的本地辅助工具能让审核成本保持长期确定。' },
      { q: '可以把 Shopify 导出的多语言表放进来审查吗？', a: '可以。将列名整理为 key_id、locale、source_text、translated_text、url_path、hreflang_tag 和 notes 即可本地检查最多 5,000 行。' },
    ],
    citations: [
      { label: 'Shopify 应用商店 — Weglot', url: 'https://apps.shopify.com/weglot' },
      { label: 'Shopify 应用商店 — langify', url: 'https://apps.shopify.com/langify' },
      { label: 'WooCommerce — MultilingualPress', url: 'https://woocommerce.com/products/multilingualpress' },
      { label: 'WooCommerce — TIV Globus', url: 'https://woocommerce.com/products/tiv-globus' },
      { label: 'Shopify 帮助中心 — 多语言设置', url: 'https://help.shopify.com/en/manual/markets/languages' },
      { label: 'Google 搜索中心 — 本地化版本', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'IETF RFC 5646 — 语言标签标准', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'IETF RFC 4180 — CSV 标准', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'OWASP — CSV 注入防护', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'W3C — 语言标签文章', url: 'https://www.w3.org/International/articles/language-tags/' },
      { label: 'MDN — hreflang 属性', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link#hreflang' },
    ],
  },
};
