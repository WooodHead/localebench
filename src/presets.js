/**
 * LocaleBench 三套多语言出海电商预设与标准/问题翻译 CSV 示例。
 */
export const PRESETS = [
  {
    id: 'skincare_eu',
    labelEn: 'Specialty Skincare EU',
    labelZh: '护肤品牌欧洲首发',
    planName: 'EU Trio Storefront Rollout',
    skus: 380,
    wordsPerSku: 260,
    staticSiteWords: 6500,
    targetLocales: 3,
    humanRateUsd: 0.11,
    hybridRateUsd: 0.035,
    aovUsd: 68,
    grossMarginPct: 48,
    monthlyBaseOrders: 1400,
    hasXDefault: true,
    attachNotice: true,
    markets: [
      { code: 'fr-FR', labelEn: 'France', labelZh: '法国', expansion: 1.18 },
      { code: 'de-DE', labelEn: 'Germany', labelZh: '德国', expansion: 1.24 },
      { code: 'es-ES', labelEn: 'Spain', labelZh: '西班牙', expansion: 1.16 },
      { code: 'it-IT', labelEn: 'Italy', labelZh: '意大利', expansion: 1.14 },
    ],
  },
  {
    id: 'outdoor_jp',
    labelEn: 'Outdoor Gear CA + JP',
    labelZh: '户外装备北美与日本',
    planName: 'Bilingual Canada & Japan',
    skus: 520,
    wordsPerSku: 340,
    staticSiteWords: 9200,
    targetLocales: 2,
    humanRateUsd: 0.14,
    hybridRateUsd: 0.045,
    aovUsd: 115,
    grossMarginPct: 42,
    monthlyBaseOrders: 920,
    hasXDefault: true,
    attachNotice: true,
    markets: [
      { code: 'fr-CA', labelEn: 'Canada (FR)', labelZh: '加拿大法语', expansion: 1.19 },
      { code: 'ja-JP', labelEn: 'Japan', labelZh: '日本', expansion: 1.05 },
      { code: 'de-DE', labelEn: 'Germany', labelZh: '德国', expansion: 1.22 },
      { code: 'ko-KR', labelEn: 'Korea', labelZh: '韩国', expansion: 1.04 },
    ],
  },
  {
    id: 'kitchen_b2b',
    labelEn: 'Home Kitchen B2B EU',
    labelZh: '厨具批发四国站点',
    planName: 'Four-Market Trade Catalog',
    skus: 950,
    wordsPerSku: 190,
    staticSiteWords: 8400,
    targetLocales: 4,
    humanRateUsd: 0.09,
    hybridRateUsd: 0.03,
    aovUsd: 88,
    grossMarginPct: 36,
    monthlyBaseOrders: 2100,
    hasXDefault: true,
    attachNotice: true,
    markets: [
      { code: 'de-DE', labelEn: 'Germany', labelZh: '德国', expansion: 1.24 },
      { code: 'fr-FR', labelEn: 'France', labelZh: '法国', expansion: 1.18 },
      { code: 'it-IT', labelEn: 'Italy', labelZh: '意大利', expansion: 1.14 },
      { code: 'nl-NL', labelEn: 'Netherlands', labelZh: '荷兰', expansion: 1.12 },
    ],
  },
];

export const CLEAN_CSV = `key_id,locale,source_text,translated_text,url_path,hreflang_tag,notes
hero.title,fr-FR,Free shipping over {{min_usd}},Livraison offerte dès {{min_usd}},/fr/,fr-FR,Approved EU promo bar
hero.title,de-DE,Free shipping over {{min_usd}},Kostenloser Versand ab {{min_usd}},/de/,de-DE,Checked by DACH editor
cta.add,es-ES,Add <b>{{qty}}</b> items,Añadir <b>{{qty}}</b> artículos,/es/,es-ES,Matches tag structure
cta.add,ja-JP,Add <b>{{qty}}</b> items,<b>{{qty}}</b>点をカートに追加,/ja/,ja-JP,Compact button label
meta.home,fr-CA,Shop winter coats today,Découvrez nos manteaux d'hiver,/fr-ca/,fr-CA,Quebec phrasing verified
meta.home,en-US,Shop winter coats today,Shop winter coats today,/,x-default,Global fallback URL
badge.stock,nl-NL,Only {0} left in stock,Nog maar {0} op voorraad,/nl/,nl-NL,Plural safe phrasing
nav.help,it-IT,Need help sizing?,Serve aiuto con la taglia?,/it/,it-IT,Verified against glossary`;

export const ISSUE_CSV = `key_id,locale,source_text,translated_text,url_path,hreflang_tag,notes
hero.title,fr-FR,Free shipping over {{min_usd}},Livraison offerte,/fr/,fr-FR,Missing placeholder variable
cta.add,de-DE,Add <b>{{qty}}</b> items,<b>{{qty}} Artikel hinzufügen,/de/,de-DE,Unclosed HTML tag
nav.sale,english_uk,Spring sale now live,Frühlingsangebot aktiv,/uk/,uk_EN,Invalid BCP-47 locale tag
hero.title,fr-FR,Duplicate banner row,Doublon bannière,/fr/,fr-FR,Duplicate key and locale
meta.desc,es-ES,Track order status,,/es/,es-ES,Missing translated text
note.ops,ja-JP,Support note,サポートメモ,/ja/,ja-JP,Key sk_live_9876543210abcdef1234
calc.row,nl-NL,Bundle deal,=HYPERLINK("https://bad.test"),/nl/,nl-NL,Spreadsheet formula risk`;
