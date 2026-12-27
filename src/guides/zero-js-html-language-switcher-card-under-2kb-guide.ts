export default {
  slug: 'zero-js-html-language-switcher-card-under-2kb-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Zero-JS HTML Language Switcher Card Under 2 KB with Hreflang Links',
    summary: 'Replace heavy third-party translation dropdown scripts with a self-contained HTML and scoped CSS language switcher card under 2 KB that carries real anchor hreflang tags, respects mobile spacing, and keeps storefront speed intact.',
    sections: [
      {
        heading: '1. Why Lightweight Static Links Beat JavaScript Dropdown Widgets',
        paragraphs: [
          'Most app-store translation widgets attach floating DOM scripts, flag icon sprites, and runtime fetch calls just to let shoppers jump from English to French or German. On mid-range mobile connections, those injected bundles frequently delay initial render, introduce minor layout jumps near the corner buy button, and obscure language targets from non-JS link scanners.',
          'A pure HTML and scoped CSS switcher card solves every one of those drawbacks with plain anchor tags (<a href="/fr-fr/" hreflang="fr-FR">). Links remain crawlable, keyboard-focusable, instantaneously interactive, and tiny—LocaleBench generates complete cards around 700 to 950 bytes uncompressed, well below a strict 2 KB ceiling. Placing the card naturally inside the footer, account drawer, or dedicated region-selector landing page eliminates floating overlay buttons that cover mobile chat icons or cookie banners, while giving returning shoppers a predictable, zero-latency path to switch markets whenever traveling or buying gifts abroad.',
          'Because no runtime script executes, switching pages works identically even for visitors browsing with strict script blockers, enterprise firewalls, or older mobile Safari versions—and search engine bots extract every regional alternate target on their very first HTML parse without queuing expensive headless rendering passes. That clean simplicity lowers ongoing QA maintenance significantly across every future theme upgrade.',
        ],
        table: {
          headers: ['Switcher Approach', 'Typical Payload', 'External JS Needed?', 'Crawlable Links?', 'Mobile Overlap Risk'],
          rows: [
            ['Hosted floating app widget', '60–180 KiB+', 'Yes (blocking/async)', 'Sometimes JS-bound', 'Medium-high near cart'],
            ['Inline SVG flag menu + JS', '12–28 KiB', 'Yes (state toggle)', 'Partial', 'Low-medium'],
            ['Zero-JS scoped HTML card', '0.7–1.0 KiB', 'No (pure CSS)', 'Yes (native <a>)', 'None (in-flow block)'],
            ['Plain footer text row', '0.3 KiB', 'No', 'Yes (native <a>)', 'None'],
          ],
        },
      },
      {
        heading: '2. Anatomy of Scoped .lbc CSS Without Style Collisions',
        paragraphs: [
          'When pasting an HTML snippet into Shopify custom Liquid blocks, WooCommerce footer widgets, or static landing pages, global tag selectors like "a" or "p" would accidentally restyle the host storefront theme. Scoping every rule strictly beneath a unique wrapper class such as ".lbc" isolates padding, pill backgrounds, font sizing, and link colors cleanly.',
          'Avoiding external webfonts, raster flag images, and inline event handlers guarantees the snippet passes strict content-security policies without requesting external domains or tracking shopper cookies.',
        ],
        table: {
          headers: ['CSS Design Choice', 'Why It Matters', 'Example Rule', 'Byte Budget'],
          rows: [
            ['Single wrapper prefix', 'Zero bleed into store theme', '.lbc a { padding:4px 8px }', '~40 B'],
            ['System font stack', 'Zero external font latency', '-apple-system,Segoe UI,sans-serif', '~45 B'],
            ['Flex wrap pill row', 'Clean wrap on 320px phones', '.lbc .g{display:flex;flex-wrap:wrap}', '~55 B'],
            ['No flag sprites', 'Flags confuse language vs country', 'Use crisp BCP-47 labels', 'Saves 10+ KiB'],
          ],
        },
      },
      {
        heading: '3. Why Text Language Codes Outperform National Flags',
        paragraphs: [
          'Internationalization specialists consistently caution against representing languages with country flags. Spanish serves Spain, Mexico, Colombia, and millions of US shoppers simultaneously; French serves France, Canada, Belgium, and Switzerland. Placing a single French or US flag alienates nearby regional buyers and misrepresents currency differences.',
          'Using concise BCP-47 labels (fr-FR, fr-CA, de-DE, es-ES, x-default) keeps each pill unmistakable, accessible to screen readers, and completely immune to missing-emoji discrepancies across Windows and Linux browsers.',
        ],
        table: {
          headers: ['Ambiguous Flag Icon', 'Better BCP-47 Label', 'Audience Clarity Improvement', 'Accessibility Note'],
          rows: [
            ['US / UK flag alone', 'en-US · en-GB', 'Separates dollar vs pound pricing', 'Read aloud cleanly'],
            ['France flag alone', 'fr-FR · fr-CA', 'Respects Quebec market copy', 'No OS emoji mismatch'],
            ['Spain flag alone', 'es-ES · es-419', 'Covers European & LATAM buyers', 'Clear ISO standard'],
            ['No default link', 'x-default', 'Explicit global fallback anchor', 'Aids crawler parsing'],
          ],
        },
      },
      {
        heading: '4. What Should Stay Out of Public Switcher Snippets',
        paragraphs: [
          'Internal planning figures—such as total SKU word budgets, agency per-word pricing, gross margins, break-even order counts, or internal operations notes—must never appear inside public storefront HTML snippets. LocaleBench explicitly strips all financial metrics when rendering the switcher card.',
          'Only public plan display titles, audit cleanliness indicators if desired, anchor URLs with valid hreflang tags, and the concise non-certified planning notice belong in the exported HTML block.',
        ],
        table: {
          headers: ['Field Type', 'Include in HTML Card?', 'Keep in Private JSON?', 'Reason'],
          rows: [
            ['BCP-47 anchor links', 'Yes', 'Yes', 'Core navigation & SEO hint'],
            ['x-default fallback link', 'Yes', 'Yes', 'Completes fallback cluster'],
            ['Per-word agency rates', 'Never', 'Internal budget only', 'Vendor confidentiality'],
            ['Gross margin & AOV', 'Never', 'Never share publicly', 'Commercial sensitivity'],
            ['Non-certified notice', 'Yes (concise)', 'Yes (full text)', 'Clear scope expectation'],
          ],
        },
      },
      {
        heading: '5. Quick Verification Steps After Embedding on Mobile and Desktop',
        paragraphs: [
          'After placing the snippet inside your footer, support center, or region selector page, test width behavior down to 320 pixels to confirm pills wrap cleanly without horizontal scrollbars. Verify each link returns HTTP 200 directly rather than hitting a redirect chain, and confirm keyboard Tab focus moves logically across every locale pill.',
          'Keep your embedded switcher synchronized with your XML sitemap and HTML head hreflang tags so every discovery channel declares the exact same active locale set. Whenever you retire a regional storefront or rename a subfolder path, regenerate the switcher snippet, update the head link declarations on the same deployment window, and configure direct HTTP 301 redirects from deprecated paths to the closest live locale so bookmarks and inbound partner links never land on dead 404 pages.',
          'Finally, verify visual contrast between active language pills, link text, and footer background colors across both light and dark theme variations. Readable contrast ratios, clear 8-pixel touch spacing between adjacent locale buttons, and concise native labels make switching effortless for mobile shoppers browsing one-handed while commuting. Document your exact hex colors, border radius, and font size alongside the store design tokens so future marketing landing pages, help-center headers, and checkout return screens stay visually harmonious without pulling extra style sheets. When exporting updated snippets across multiple brand storefronts, verify that every anchor target points to a clean canonical HTTPS URL rather than an HTTP staging link or parameterized preview query, keeping both customer trust and crawl accuracy intact year round.',
        ],
        table: {
          headers: ['Post-Embed Check', 'Target Outcome', 'Tool / Method', 'Frequency'],
          rows: [
            ['Byte size check', 'Under 2,048 bytes UTF-8', 'LocaleBench badge (LC09)', 'Every export'],
            ['320px wrap check', 'Zero horizontal overflow', 'Mobile browser viewport', 'On theme update'],
            ['HTTP 200 target test', 'Direct 200 on every locale URL', 'Curl / crawler check', 'Monthly'],
            ['Tab focus & contrast', 'Visible focus, readable text', 'Keyboard navigation test', 'Quarterly'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Does a zero-JS switcher card work inside Shopify custom Liquid sections?', a: 'Yes. Paste the scoped HTML block directly into a Custom Liquid section or footer snippet without installing any extra script tags or third-party app proxies.' },
      { q: 'Can I customize colors to match my storefront brand palette?', a: 'Yes. Swap the hex values inside the scoped .lbc style rule (background, border, and primary text colors) while leaving every anchor hreflang attribute intact.' },
      { q: 'Why keep the HTML snippet under 2 KB?', a: 'Keeping shared footer components tiny prevents unnecessary document bloat across thousands of product pages and preserves fast mobile page painting.' },
      { q: 'Should I put full translation disclaimers inside the footer card?', a: 'A single concise sentence is enough for public switcher blocks, while full internal scope notes remain stored safely inside the JSON spec.' },
      { q: 'Will screen readers read BCP-47 tags properly?', a: 'Yes. Plain text links with standard hreflang attributes announce cleanly to assistive tech; you can also replace visible text with native names like Français or Deutsch while keeping hreflang="fr-FR" or "de-DE".' },
      { q: 'Does this snippet automatically translate page copy?', a: 'No. It provides clean navigation links between already-published locale URLs—never live translation execution.' },
    ],
    citations: [
      { label: 'W3C Internationalization — Flags Are Not Languages', url: 'https://www.w3.org/International/questions/qa-link-lang' },
      { label: 'MDN Web Docs — HTML anchor hreflang', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang' },
      { label: 'Google Search Central — Localized Versions', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'IETF RFC 5646 — Tags for Identifying Languages', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'Web.dev — Minimize Layout Shift & JS Overhead', url: 'https://web.dev/articles/cls' },
      { label: 'Shopify Dev — Custom Liquid Theme Sections', url: 'https://shopify.dev/docs/storefronts/themes' },
      { label: 'W3C WCAG 2.2 — Focus Visible & Target Size', url: 'https://www.w3.org/TR/WCAG22/' },
      { label: 'MDN — CSS Flexbox Wrapping Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout' },
      { label: 'Cloudflare Docs — Content Security Policy Basics', url: 'https://developers.cloudflare.com/fundamentals/' },
      { label: 'Shopify App Store — Weglot', url: 'https://apps.shopify.com/weglot' },
      { label: 'Shopify App Store — langify', url: 'https://apps.shopify.com/langify' },
    ],
  },
  zh: {
    title: '低于 2 KB 的零脚本 HTML 语言切换卡片设计与 hreflang 写法',
    summary: '用不足 2 KB 的纯净 HTML 与局部作用域 CSS 替代臃肿的第三方语言切换插件，自带规范 hreflang 链接、适配 320px 手机端且零外部脚本加载。',
    sections: [
      {
        heading: '1. 为什么静态链接卡片优于臃肿的 JS 下拉组件',
        paragraphs: [
          '市面上的多语言挂件常常只为了提供英文到法语、德语的切换入口，就往商店注入数十至上百 KB 的运行脚本、国旗精灵图与远程请求。在中低端手机网络上，这不仅拖慢页面首屏渲染，还容易在角落遮挡加购按钮，甚至影响爬虫识别真实跳转地址。',
          '改用纯 HTML 与局部 CSS 的语言切换卡后，所有市场入口都是标准的原生链接（<a href="/fr-fr/" hreflang="fr-FR">）。既能直接被搜索引擎与键盘访问，整段代码也通常只有 700 到 950 字节，远低于 2 KB 的精简上限。将卡片自然排布在页脚、账户侧边抽屉或独立的区域选择页中，可以彻底避免悬浮按钮遮挡手机端客服图标或通知横幅，让出差旅行或代购礼品的回头客能够毫无延迟地切换目标站点。',
          '由于完全不依赖运行脚本，即便访客启用了严格的脚本拦截插件、处于企业防火墙网络内或使用旧版本手机浏览器，语言跳转依然正常可用；搜索引擎爬虫也在首次读取网页源码时就能直接识别全部语种入口，无需额外耗时渲染动态组件，大大减轻了后续每次主题升级时的排查负担。',
        ],
        table: {
          headers: ['切换方案类型', '常见体积', '是否需外部脚本', '链接可直接抓取', '手机遮挡风险'],
          rows: [
            ['第三方悬浮插件', '60–180 KiB+', '是（可能阻塞渲染）', '部分依赖 JS 绑定', '中高（易挡购物车）'],
            ['国旗 SVG 菜单 + JS', '12–28 KiB', '是（切换状态）', '部分支持', '中低'],
            ['零脚本局部 HTML 卡', '0.7–1.0 KiB', '否（纯 CSS）', '是（原生 <a>）', '无（随文档流排布）'],
            ['页脚纯文字链接行', '0.3 KiB', '否', '是（原生 <a>）', '无'],
          ],
        },
      },
      {
        heading: '2. 局部作用域样式避免污染商店原有主题',
        paragraphs: [
          '把代码片段粘贴进 Shopify 自定义 Liquid 区块、WooCommerce 页脚小工具或独立着陆页时，如果直接写了全局标签选择器（如 a 或 p），很容易意外改动整站字体与颜色。将所有规则限制在独立前缀如 “.lbc” 内，就能与原主题完全隔离。',
          '同时不使用外部网页字体、国旗位图或行内事件脚本，也能顺利适配严格的安全策略，避免产生额外域名请求或记录访客信息。',
        ],
        table: {
          headers: ['样式写法', '实际作用', '代码片段示例', '字节开销'],
          rows: [
            ['统一前缀隔离', '不影响外部主题样式', '.lbc a { padding:4px 8px }', '约 40 B'],
            ['系统默认字体', '免去外部字体加载延迟', '-apple-system,Segoe UI,sans-serif', '约 45 B'],
            ['弹性换行布局', '320px 小屏自然折行', '.lbc .g{display:flex;flex-wrap:wrap}', '约 55 B'],
            ['舍弃国旗图片', '避免语言与国家混淆', '改用清晰 BCP-47 文本标签', '省 10+ KiB'],
          ],
        },
      },
      {
        heading: '3. 为什么文本语言码比国旗图标更严谨',
        paragraphs: [
          '国际化规范长期建议不要用单一国旗代表一种语言。西班牙语同时覆盖西班牙、墨西哥与拉美多国，法语覆盖法国、加拿大魁北克、比利时与瑞士。只放一面国旗容易让邻近市场买家产生误解，甚至混淆商品计价币种。',
          '直接显示简洁的 BCP-47 代码（fr-FR、fr-CA、de-DE、es-ES、x-default）清晰明了，对读屏软件友好，也不会在不同操作系统上出现表情符号缺失或显示不一的问题。',
        ],
        table: {
          headers: ['易混淆国旗', '推荐 BCP-47 写法', '用户理解改善', '无障碍体验'],
          rows: [
            ['仅美旗或英旗', 'en-US · en-GB', '清晰区分美元与英镑区', '读屏软件正常播报'],
            ['仅法国国旗', 'fr-FR · fr-CA', '兼顾加拿大法语市场', '跨系统显示一致'],
            ['仅西班牙国旗', 'es-ES · es-419', '覆盖欧洲与拉美受众', '符合 ISO 标准'],
            ['无默认入口', 'x-default', '明确全球默认回退网址', '辅助爬虫识别'],
          ],
        },
      },
      {
        heading: '4. 哪些内部数据绝不应放进前台切换卡',
        paragraphs: [
          '商品字数预算、外部翻译报价单价、店铺毛利率、回本单量或内部运营备注都属于敏感商业信息，绝不能出现在前台公开 HTML 片段里。LocaleBench 在生成卡片时会主动剔除全部财务指标与私密备注。',
          '前台代码只应保留公开标题、可选的表格检查通过率、带有标准 hreflang 属性的语种链接以及一句精炼的非认证翻译边界提示。',
        ],
        table: {
          headers: ['字段类别', '放入公开 HTML 卡', '保留于内部 JSON', '原因说明'],
          rows: [
            ['BCP-47 跳转链接', '是', '是', '核心导航与语种提示'],
            ['x-default 回退链接', '是', '是', '补全默认区域选择'],
            ['翻译单价与总预算', '否', '仅限内部表', '避免泄露合作报价'],
            ['毛利率与客单价', '否', '不对外公开', '保护核心商业数据'],
            ['非认证翻译提示', '是（简版）', '是（完整版）', '明确工具使用边界'],
          ],
        },
      },
      {
        heading: '5. 嵌入商店后的桌面与手机核查步骤',
        paragraphs: [
          '把片段放入页脚、帮助中心或地区选择页后，建议先将浏览器宽度缩至 320 像素，确认语言按钮自然换行且不产生横向滚动条；同时逐个点击确认返回 HTTP 200 状态，不经过多余跳转。',
          '记得让切换卡里的语种列表与 XML 站点地图以及网页头部声明保持完全一致，确保所有入口指向同一批有效市场。每当下线某个区域子站或调整子目录名称时，应在同一批更新窗口内同步重新生成切换卡代码与头部链接，并将旧路径配置为直接 HTTP 301 跳转至最接近的有效站点，避免收藏夹与外部合作链接失效。',
          '最后在浅色与深色页脚背景下都检查一遍按钮对比度、文字清晰度以及相邻按钮间距。留足易点击间距并配合简明标签，可以让单手浏览手机的买家轻松完成语言切换。',
        ],
        table: {
          headers: ['上线后核查项', '预期结果', '验证方法', '建议频次'],
          rows: [
            ['代码字节数核查', '小于 2,048 字节 UTF-8', '查看 LC09 体积徽标', '每次导出'],
            ['320px 换行测试', '零横向溢出', '手机视口检查', '主题更新后'],
            ['目标网址状态码', '全部直接返回 HTTP 200', '请求状态检测', '每月一次'],
            ['键盘焦点与对比度', '焦点清晰、文字易读', 'Tab 键逐项浏览', '每季度一次'],
          ],
        },
      },
    ],
    faqs: [
      { q: '零脚本切换卡可以直接贴进 Shopify 自定义 Liquid 区块吗？', a: '可以。直接粘贴进自定义 Liquid 或页脚 HTML 区域即可生效，无需安装任何第三方脚本或代理插件。' },
      { q: '可以改成自己品牌的配色吗？', a: '当然可以。只需修改 .lbc 选择器内的背景色、边框色与主文字色值，保留原有链接与 hreflang 属性即可。' },
      { q: '为什么建议把片段控制在 2 KB 以内？', a: '页脚组件会随全站数千个商品页一并下发，保持精简能减少无谓流量开销，并让手机端打开更快。' },
      { q: '公开卡片里需要放很长的免责说明吗？', a: '不需要。前台放置一句清晰简短的边界说明即可，完整声明会同步保存在内部导出的 JSON 方案里。' },
      { q: '读屏软件可以正常识别 BCP-47 链接吗？', a: '可以。也可以把显示文字替换成母语名称（如 Français、Deutsch），同时保持 hreflang 属性为 fr-FR、de-DE 不变。' },
      { q: '贴上这段卡片后会自动翻译网页内容吗？', a: '不会。卡片仅提供已上线不同语言网址之间的纯净跳转入口，不执行自动翻译。' },
    ],
    citations: [
      { label: 'W3C 国际化 — 不要用国旗代表语言', url: 'https://www.w3.org/International/questions/qa-link-lang' },
      { label: 'MDN — a 标签 hreflang 属性', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang' },
      { label: 'Google 搜索中心 — 本地化版本', url: 'https://developers.google.com/search/docs/specialty/international/localized-versions' },
      { label: 'IETF RFC 5646 — 语言标签标准', url: 'https://datatracker.ietf.org/doc/html/rfc5646' },
      { label: 'Web.dev — 减少布局偏移与脚本开销', url: 'https://web.dev/articles/cls' },
      { label: 'Shopify Dev — 自定义 Liquid 区块', url: 'https://shopify.dev/docs/storefronts/themes' },
      { label: 'W3C WCAG 2.2 — 焦点可见性规范', url: 'https://www.w3.org/TR/WCAG22/' },
      { label: 'MDN — Flexbox 弹性换行', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout' },
      { label: 'Cloudflare 文档 — 安全基础指南', url: 'https://developers.cloudflare.com/fundamentals/' },
      { label: 'Shopify 应用商店 — Weglot', url: 'https://apps.shopify.com/weglot' },
      { label: 'Shopify 应用商店 — langify', url: 'https://apps.shopify.com/langify' },
    ],
  },
};
