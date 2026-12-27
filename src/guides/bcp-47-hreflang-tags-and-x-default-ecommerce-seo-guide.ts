export default {
  slug: 'bcp-47-hreflang-tags-and-x-default-ecommerce-seo-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'BCP-47 Hreflang Tags and x-default Setup Guide for Multi-Region Stores',
    summary: 'Avoid invalid underscore codes, missing return links, and wrong regional targeting with a practical reference for BCP-47 language tags, x-default fallback URLs, and multi-market ecommerce URL architecture.',
    sections: [
      {
        heading: '1. Exact BCP-47 Syntax Rules vs Common Ecommerce Mistakes',
        paragraphs: [
          'Search crawlers parse hreflang attributes strictly according to RFC 5646 (BCP 47), which expects an ISO 639-1 lowercase language code optionally followed by an uppercase ISO 3166-1 Alpha-2 region code separated by a hyphen. Merchants migrating spreadsheets from legacy CMS plugins routinely introduce underscores like "en_US", reversed pairs like "uk_EN", or invented country labels such as "uk" instead of "GB".',
          'A single malformed code causes crawlers to ignore that alternate entry silently, breaking the reciprocal return tag expected on every peer page. Before pushing a sitemap or header injection snippet into production, audit every unique locale value inside your CSV catalog against the canonical BCP-47 pattern.',
          'Note also that script subtags such as "zh-Hans" (Simplified Chinese) and "zh-Hant" (Traditional Chinese) are fully valid when targeting audiences by writing system rather than country alone. Pairing script subtags cleanly prevents Mainland, Taiwan, and Hong Kong storefronts from competing against one another in search snippets. In practice, document your chosen canonical tag table inside one shared repository README so theme developers, paid-media specialists, and external translation agencies never improvise inconsistent region suffixes mid-campaign. Even a harmless-looking mismatch such as "pt" in the XML sitemap paired with "pt-PT" inside the HTML header can split regional indexing signals and create noisy Search Console coverage warnings that slow down catalog audits across seasonal launches. Keeping one normalized lookup table from day one saves hours of manual link tracing after every product drop.',
        ],
        table: {
          headers: ['Invalid Input Found in CSV', 'Why It Fails RFC 5646', 'Corrected BCP-47 Tag', 'Target Audience'],
          rows: [
            ['en_US / fr_CA', 'Uses underscore instead of hyphen', 'en-US / fr-CA', 'United States / French Canada'],
            ['en-UK / uk', 'UK is not ISO 3166-1 code for Britain', 'en-GB', 'United Kingdom'],
            ['es-LA', 'LA means Laos, not Latin America', 'es or es-419', 'Spanish global / Latin America'],
            ['jp / ja_JP', 'jp is country code, not language code', 'ja-JP', 'Japanese in Japan'],
            ['english_uk', 'Full word instead of ISO subtag', 'en-GB', 'United Kingdom English'],
          ],
        },
      },
      {
        heading: '2. Why Every Multi-Market Storefront Needs an x-default Fallback',
        paragraphs: [
          'The special token "x-default" signals which URL serves visitors whose browser language or location does not match any explicitly declared regional store. Without an x-default anchor, search engines must guess whether Canadian, German, or United Kingdom pages should appear for unmatched global searchers—sometimes routing Australian shoppers into a European checkout displaying euros.',
          'Point x-default either to a clean language/country selector landing page or to your primary international English storefront. Make sure every localized sibling page lists both itself (self-referencing hreflang) and the identical x-default URL in its alternate set so reciprocity remains complete across the entire cluster.',
          'Keep x-default consistent across HTML link tags, HTTP Link response headers, and XML sitemaps. Declaring conflicting x-default targets in two delivery channels confuses crawlers and wastes crawl budget on large multi-thousand-SKU catalogs.',
        ],
        table: {
          headers: ['Store Setup', 'Recommended x-default Target', 'Self-Reference Required?', 'Peer Cluster Example'],
          rows: [
            ['English default + EU folders', 'https://shop.com/', 'Yes on all locales', 'x-default, fr-FR, de-DE, es-ES'],
            ['Country selector homepage', 'https://shop.com/choose-region/', 'Yes on all pages', 'x-default, en-US, en-GB, fr-CA'],
            ['Dedicated ccTLD domains', 'https://shop.com/ (global)', 'Yes across ccTLDs', 'x-default, shop.de, shop.fr'],
            ['Subdomain regional rollout', 'https://www.shop.com/', 'Yes across subdomains', 'x-default, de.shop.com, jp.shop.com'],
          ],
        },
      },
      {
        heading: '3. Comparing Subfolders, Subdomains, and Country-Code Domains',
        paragraphs: [
          'Choosing the right URL structure determines maintenance overhead, SSL certificate count, and how quickly new markets gain visibility. Most fast-growing DTC stores default to subfolders (/fr/, /de/, /ja/) because they consolidate authority under one apex domain and simplify staging deployments inside Cloudflare or Shopify Markets.',
          'Country-code top-level domains (shop.de, shop.fr) communicate immediate local trust to regional shoppers, yet demand separate hosting setups, distinct domain renewals, and isolated analytics views. Subdomains sit halfway between the two, simplifying multi-server routing while requiring independent verification inside Search Console.',
        ],
        table: {
          headers: ['URL Structure', 'Example Pattern', 'Setup Effort', 'Analytics Simplicity', 'Best Fit'],
          rows: [
            ['Subfolders (Recommended)', 'shop.com/fr-ca/', 'Low', 'High (single property)', 'DTC brands & small teams'],
            ['Subdomains', 'fr.shop.com/', 'Medium', 'Medium', 'Multi-region ERP backends'],
            ['ccTLD apex domains', 'shop.fr/', 'High', 'Low (many domains)', 'Enterprise country ops'],
            ['Query params (Avoid)', 'shop.com/?lang=fr', 'Low', 'Poor caching & SEO', 'Temporary previews only'],
          ],
        },
      },
      {
        heading: '4. Reciprocal Cluster Integrity and Canonical Tag Alignment',
        paragraphs: [
          'Two frequent configuration bugs erase months of careful translation work. First, pointing every translated page canonical tag back to the English URL tells crawlers to drop the translated page from search results entirely. Every locale version must carry a self-referencing canonical pointing to its own clean URL.',
          'Second, remember that hreflang pairs are strictly bidirectional. If the English product page links to /de/product-a, then /de/product-a must link back to the English URL and to /fr/product-a. Partial one-way tags get discarded silently during indexing passes.',
        ],
        table: {
          headers: ['Configuration Bug', 'Observed Symptom', 'Correct Rule', 'Verification Check'],
          rows: [
            ['Cross-locale canonical to EN', 'FR/DE pages never indexed', 'Self-canonical per locale', 'Compare canonical === page URL'],
            ['One-way hreflang link', 'Missing return tag warning', 'Full N×N cluster parity', 'Group CSV by key_id'],
            ['Non-200 alternate URL', 'Crawl drops alternate hint', 'Only point to 200 final URLs', 'Audit redirects before deploy'],
            ['Trailing-slash mismatch', '301 hops split cluster', 'Normalize slash consistently', 'Check url_path format in CSV'],
          ],
        },
      },
      {
        heading: '5. Pre-Launch Hreflang QA Checklist for Storefront Exports',
        paragraphs: [
          'Before switching live DNS or theme templates, export a flat inventory of your store key_id, locale, hreflang_tag, and url_path columns. Auditing that table inside local browser memory takes seconds and prevents broken link clusters across thousands of SKUs. Remember also to verify that every localized collection banner, product breadcrumb, and structured data offer currency matches the declared locale tag on that page; conflicting currency symbols and language codes frustrate shoppers and elevate checkout abandonment right at the final shipping step.',
          'After publishing, test three representative URLs per market—homepage, top-selling product page, and shipping policy—using curl or crawler inspection to verify direct HTTP 200 status codes, exact canonical self-references, and matching reciprocal alternate links across every peer locale. Clean hreflang implementation simply guides regional page selection; it never guarantees rankings, revenue increases, or automatic eligibility for localized rich results. Pair technical accuracy with fast shipping details, clear local currency display, and concise return terms.',
        ],
        table: {
          headers: ['QA Gate Item', 'Pass Condition', 'Tooling Rule ID', 'Owner'],
          rows: [
            ['x-default fallback declared', 'At least one x-default row / toggle on', 'LC01', 'SEO Lead'],
            ['RFC 5646 locale validity', 'Zero underscores or invalid ISO codes', 'LC02', 'Dev Ops'],
            ['Unique key_id + locale rows', 'Zero duplicated alternate targets', 'LC05', 'Catalog Manager'],
            ['Zero redirect or bad paths', 'Consistent normalized slash paths', 'URL review', 'Tech Lead'],
            ['Static switcher snippet <2 KB', 'Zero blocking external JS required', 'LC09', 'Frontend Eng'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Can I use a language-only tag like "fr" instead of "fr-FR"?', a: 'Yes. Using "fr" targets all French-speaking visitors globally regardless of country. Add a region subtag such as "fr-CA" only when currency, shipping rules, vocabulary, or legal disclaimers differ specifically for Canada.' },
      { q: 'What is the difference between en-GB and en-UK?', a: 'Only en-GB is valid under BCP 47 and ISO 3166-1. The tag en-UK is ignored by compliant search crawlers and should always be replaced during CSV hygiene audits.' },
      { q: 'Should I put hreflang in HTML head tags or XML sitemaps?', a: 'Small and medium storefronts work well with clean HTML link elements inside the document head. Huge catalogs exceeding tens of thousands of SKUs benefit from XML sitemaps to keep page markup light.' },
      { q: 'Is x-default mandatory for every ecommerce store?', a: 'It is strongly recommended for any multi-region store so unmatched visitors see a predictable default landing page instead of an arbitrary regional pricing page.' },
      { q: 'Should hreflang tags point to paginated or filtered URLs?', a: 'Avoid putting hreflang tags on ad-hoc filter combinations or sorting query URLs. Target canonical product, collection, guide, and core policy pages that return HTTP 200 directly.' },
      { q: 'Does valid hreflang remove duplicate content penalties across US and UK English?', a: 'Hreflang explicitly tells crawlers that similar English pages serve distinct regional shoppers with different currencies and delivery promises, reducing wrong-country impressions.' },
    ],
    citations: [
      { label: 'Google Search Central — Tell Google About Localized Versions', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'Google Search Central — Managing Multi-Regional Sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
      { label: 'IETF RFC 5646 — Tags for Identifying Languages', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'ISO 639-1 Language Codes Reference', url: 'https://www.loc.gov/standards/iso639-2/php/code_list.php' },
      { label: 'ISO 3166 Country Codes Overview', url: 'https://www.iso.org/iso-3166-country-codes.html' },
      { label: 'W3C — Language Tags in HTML and XML', url: 'https://www.w3.org/International/articles/language-tags/' },
      { label: 'MDN — link element hreflang attribute', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link#hreflang' },
      { label: 'Shopify Markets — International Domains & Subfolders', url: 'https://help.shopify.com/en/manual/markets/international-domains' },
      { label: 'Weglot — Multilingual SEO Best Practices', url: 'https://apps.shopify.com/weglot' },
      { label: 'Cloudflare Docs — URL Rewriting & Redirects', url: 'https://developers.cloudflare.com/rules/url-forwarding/' },
      { label: 'Ahrefs — Hreflang Tags Explained', url: 'https://ahrefs.com/blog/hreflang-tags/' },
    ],
  },
  zh: {
    title: '多区域电商 BCP-47 hreflang 标签与 x-default 配置指南',
    summary: '避开下划线错码、单向缺少回链与错误跨语种 canonical 声明，系统梳理 RFC 5646 语言标签语法、x-default 默认回退规则及多市场网址结构选型。',
    sections: [
      {
        heading: '1. BCP-47 规范写法与电商导表常见错码',
        paragraphs: [
          '搜索引擎严格依据 RFC 5646（BCP 47）解析 hreflang 属性，要求使用小写 ISO 639-1 语言码，如需区分国家或地区，则以连字符连接大写 ISO 3166-1 两位地区码。从老版本后台或第三方插件导表时，团队经常误留“en_US”这类下划线写法、颠倒语言与地区顺序，甚至把英国误写为“uk”而非“GB”。',
          '只要出现一个格式错误的标签，爬虫就会直接忽略该条目，进而破坏整组页面的双向互指关系。在上线站点地图或头部代码片段前，先在本地把表格里的所有语言代码逐行核验一遍，可以有效消除隐蔽错误。',
          '若需按文字体系而非国家区分中文受众，完全可以使用“zh-Hans”（简体中文）与“zh-Hant”（繁体中文）。清晰区隔书写体系，可避免大陆、台湾与香港站点在搜索结果中互相混淆。实际协作中，建议把最终敲定的标准语言代码表写入项目共享说明里，让模板开发、广告投放与外部翻译人员全部遵循同一套写法。哪怕只是站点地图写成“pt”而网页头部写成“pt-PT”，也会在大促期间带来大量杂乱的抓取告警，额外增加人工排查耗时。',
        ],
        table: {
          headers: ['表格常见错码', '违反规范原因', '标准 BCP-47 标签', '对应目标人群'],
          rows: [
            ['en_US / fr_CA', '误用下划线替代连字符', 'en-US / fr-CA', '美国 / 加拿大法语区'],
            ['en-UK / uk', 'UK 不是英国法定地区码', 'en-GB', '英国市场'],
            ['es-LA', 'LA 代表老挝而非拉美', 'es 或 es-419', '全球西语 / 拉美地区'],
            ['jp / ja_JP', 'jp 是国家码而非语言码', 'ja-JP', '日本日语用户'],
            ['english_uk', '使用了英文全称', 'en-GB', '英国英语用户'],
          ],
        },
      },
      {
        heading: '2. 为什么每个多市场站点都应设置 x-default 回退',
        paragraphs: [
          '“x-default”用于告诉搜索引擎：当访问者浏览器语言或地区不匹配任何已声明站点时，应当默认展示哪一个地址。如果缺少这一声明，搜索引擎只能自行猜测，有时会把澳大利亚买家导向使用欧元结算的欧洲站点。',
          '常见做法是将 x-default 指向国家语言选择页，或指向面向全球的英文主站。同时要求每个语种页面都列出自身标签（自引用）和完全一致的 x-default 地址，以保证整组页面结构完整。',
          '还要确保 HTML 头部、HTTP 响应头与 XML 站点地图三处声明的 x-default 目标完全一致。多处冲突只会浪费抓取配额，甚至导致爬虫放弃采信相关提示。',
        ],
        table: {
          headers: ['站点架构类型', '建议 x-default 目标', '是否需自引用', '同组标签示例'],
          rows: [
            ['英文主站 + 欧洲子目录', 'https://shop.com/', '全部页面必填', 'x-default, fr-FR, de-DE, es-ES'],
            ['国家语言选择页', 'https://shop.com/choose-region/', '全部页面必填', 'x-default, en-US, en-GB, fr-CA'],
            ['独立国家顶级域名', 'https://shop.com/（国际版）', '跨域名必填', 'x-default, shop.de, shop.fr'],
            ['子域名多区域部署', 'https://www.shop.com/', '跨子域必填', 'x-default, de.shop.com, jp.shop.com'],
          ],
        },
      },
      {
        heading: '3. 子目录、子域名与国家顶级域名对比',
        paragraphs: [
          '多区域网址结构直接影响维护成本、证书数量与前期推进速度。绝大多数成长期出海品牌优先采用子目录（/fr/、/de/、/ja/），因为所有语言版本共享主域名积累的权重，部署与统计也最为简便。',
          '国家顶级域名（如 shop.de、shop.fr）在当地消费者眼里更具本土信任感，但需要分别续费域名、配置独立统计视图与多套解析记录。子域名则介于两者之间，适合后端分散在不同区域的团队。',
        ],
        table: {
          headers: ['网址结构', '地址示例', '部署复杂度', '统计便利度', '推荐场景'],
          rows: [
            ['子目录（推荐）', 'shop.com/fr-ca/', '低', '高（单一站点统计）', '绝大多数出海品牌'],
            ['子域名', 'fr.shop.com/', '中', '中', '多区域独立后端系统'],
            ['国家顶级域名', 'shop.fr/', '高', '低（多域名分散）', '大型本地化团队'],
            ['查询参数（不推荐）', 'shop.com/?lang=fr', '低', '缓存与收录体验差', '仅限临时预览'],
          ],
        },
      },
      {
        heading: '4. 双向互指完整性与 Canonical 标签协调',
        paragraphs: [
          '有两个常见配置错误会让数月翻译心血白费。第一，把法语、德语页面的 canonical 标签误指回英文原页，这等于告诉搜索引擎放弃收录译文页面。每个语言版本都必须使用指向自身规范地址的 canonical 标签。',
          '第二，hreflang 要求严格的双向关系。只要英文页指向了 /de/product-a，那么德语页也必须指回英文页以及其他所有同行语种页。单向缺失的声明会在抓取阶段被直接忽略。',
        ],
        table: {
          headers: ['常见配置问题', '线上表现', '正确做法', '核查方式'],
          rows: [
            ['译文页 canonical 指向英文', '法/德语页始终未收录', '每个语种独立自引用', '对比 canonical 与当前网址'],
            ['单向缺少回指链接', '后台提示缺少返回标签', '保持全组 N×N 完整互指', '按 key_id 分组检查表格'],
            ['备用地址非 200 状态', '爬虫丢弃该语种提示', '仅指向最终可访问地址', '上线前检查跳转关系'],
            ['尾部斜杠写法不统一', '多余 301 拆散关联', '全站统一斜杠规范', '在 CSV 内审查 url_path'],
          ],
        },
      },
      {
        heading: '5. 上线前 hreflang 核查清单',
        paragraphs: [
          '在正式切换域名解析或启用多语言主题前，先导出一份包含 key_id、locale、hreflang_tag 和 url_path 四列的精简清单，在浏览器本地内存完成语法与重复项排查。同时检查各语种页面展示的结算币种、面包屑导航与结构化商品信息是否与当前语言标签匹配，避免德国页面显示美元金额或西班牙语页残留英文退货标题，造成买家在下单最后一步犹豫离开。',
          '上线后建议每个市场抽查三个典型地址——首页、主力商品页和配送政策页，确认均直接返回 HTTP 200 状态码、canonical 指向自身，且与其他同行语种保持完整双向互指。请牢记：准确的 hreflang 配置仅帮助搜索引擎理解各版本受众归属，并不承诺特定排名或销售额增长。真正提升海外转化还需要清晰的本地货币展示、清晰运费说明与可靠退换政策。',
        ],
        table: {
          headers: ['上线核查项', '通过标准', '对应规则编号', '负责角色'],
          rows: [
            ['已声明 x-default 回退', '至少含一条 x-default 或已勾选', 'LC01', 'SEO 负责人'],
            ['符合 RFC 5646 规范', '零下划线与非法国家代码', 'LC02', '开发运维'],
            ['键名与语种组合唯一', '零重复备用目标行', 'LC05', '商品目录主管'],
            ['路径斜杠格式统一', '无跳转环路或错误路径', '路径核对', '技术负责'],
            ['静态切换卡低于 2 KB', '零阻塞式外部脚本', 'LC09', '前端工程'],
          ],
        },
      },
    ],
    faqs: [
      { q: '可以用只含语言的 "fr" 代替 "fr-FR" 吗？', a: '可以。"fr" 面向全球所有法语读者；仅当加拿大、比利时等地在货币、运费或用词上确有差异时，才需要追加地区后缀如 "fr-CA"。' },
      { q: 'en-GB 和 en-UK 有什么区别？', a: '依据 BCP 47 与 ISO 3166-1，只有 en-GB 才是合法代码。en-UK 会被搜索引擎直接忽略，必须在导表审查时替换为 en-GB。' },
      { q: 'hreflang 放 HTML 头部还是 XML 站点地图更好？', a: '中小规模站点直接放在 HTML 头部清晰直观；当商品页数量超过数万条时，改用 XML 站点地图可避免网页代码过于臃肿。' },
      { q: '所有多语言商店都必须配置 x-default 吗？', a: '虽然技术上属于强烈建议项，但几乎所有多区域商店都应配置它，以免未匹配地区的买家被误导至陌生货币页面。' },
      { q: '筛选参数或排序网址需要加 hreflang 吗？', a: '不需要。仅需对返回 HTTP 200 的规范商品页、类目页、指南页和核心政策页配置 hreflang 标签。' },
      { q: '正确的 hreflang 能消除美英英文站重复内容担忧吗？', a: '可以明确告知搜索引擎两个相似英文页面分别服务美国与英国受众（含不同币种与配送范围），显著减少跨区错配展示。' },
    ],
    citations: [
      { label: 'Google 搜索中心 — 本地化版本说明', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'Google 搜索中心 — 多区域站点管理', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
      { label: 'IETF RFC 5646 — 语言标签标准', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'ISO 639-1 语言代码列表', url: 'https://www.loc.gov/standards/iso639-2/php/code_list.php' },
      { label: 'ISO 3166 国家与地区代码', url: 'https://www.iso.org/iso-3166-country-codes.html' },
      { label: 'W3C — HTML 与 XML 中的语言标签', url: 'https://www.w3.org/International/articles/language-tags/' },
      { label: 'MDN — hreflang 属性说明', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link#hreflang' },
      { label: 'Shopify Markets — 国际域名与子目录', url: 'https://help.shopify.com/en/manual/markets/international-domains' },
      { label: 'Weglot — 多语言商店说明', url: 'https://apps.shopify.com/weglot' },
      { label: 'Cloudflare 文档 — URL 转发与重写', url: 'https://developers.cloudflare.com/rules/url-forwarding/' },
      { label: 'Ahrefs — hreflang 标签详解', url: 'https://ahrefs.com/blog/hreflang-tags/' },
    ],
  },
};
