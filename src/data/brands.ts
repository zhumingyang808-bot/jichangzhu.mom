import { formatCostPerGb as formatCycleCostPerGb, type BillingCycle } from '../lib/pricing';

export type { BillingCycle };

export interface BrandPlan {
  id: string;
  name: string;
  price: number;
  currency: 'CNY';
  cycle: BillingCycle;
  cycleLabel: string;
  priceDisplay: string;
  trafficGb: number | null;
  trafficDisplay: string;
  monthlyEquivalent?: number;
  monthlyEquivalentDisplay?: string;
  discountedPrice?: number;
  discountedPriceDisplay?: string;
  discountNote?: string;
  multiplier?: string;
  lineType?: string;
  deviceLimit?: string;
  resetRule?: string;
  featured?: boolean;
  highlights: string[];
  caution?: string;
}

export interface Brand {
  id: string;
  rank: number;
  isTopSix: boolean;
  rankBadge?: string;
  name: string;
  englishName?: string;
  tagline: string;
  positioning: string;
  foundedYear?: string;
  affUrl: string;
  couponCode: string | null;
  couponLabel?: string;
  protocol: string;
  lineSummary: string;
  nodeCoverage: string;
  devicePolicy: string;
  multiplierPolicy: string;
  streamingSupport: string;
  suitableFor: string[];
  purchaseNotes: string[];
  monogram: string;
  accentTone: 'gold' | 'bronze' | 'ivory';
  reviewSlug?: string;
  plans: BrandPlan[];
}

export function formatCostPerGb(
  price: number,
  trafficGb: number | null,
  cycle: BillingCycle = 'monthly',
  resetsMonthly = cycle !== 'one_time' && cycle !== 'custom'
): string {
  return formatCycleCostPerGb(price, trafficGb, cycle, resetsMonthly, 1);
}

export function isBrandIndexable(brand: Brand): boolean {
  if (brand.isTopSix) return true;
  if (brand.plans.length >= 2) return true;
  const p = brand.plans[0];
  return Boolean(p && p.trafficGb !== null && (brand.couponCode || brand.foundedYear));
}

export const BRANDS: Brand[] = [
  {
    id: 'kuaili',
    rank: 1,
    isTopSix: true,
    rankBadge: '旗舰推荐',
    name: '快狸',
    tagline: 'IEPL/IPLC 专线与多周期组合方案',
    positioning: '提供月付、年付、一次性流量储备与定制出口的多形态专线服务',
    foundedYear: '2023',
    affUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm',
    couponCode: 'kl888',
    couponLabel: '指定周期套餐享 8 折（小狸折后约 17.60 元）',
    protocol: 'VLESS',
    lineSummary: 'IEPL 专线（周期套餐）/ IPLC 专线（不限时流量）· 三网优化 · 智能负载均衡',
    nodeCoverage: '香港×20、台湾×5–10、日本×10、新加坡×10、美国×10、马来西亚×2 及欧亚南美节点',
    devicePolicy: '不限制同时在线设备数量',
    multiplierPolicy: '全节点 1 倍倍率，每30天自动刷新',
    streamingSupport: '支持常见流媒体与海外 AI 工具访问（具体以实际节点配置为准）',
    suitableFor: ['日常轻量浏览与办公用户', '多设备协同用户', '需要按月或一次性储备流量的用户'],
    purchaseNotes: [
      '月付入门现已调整为小狸（¥22/月 150 GB），使用优惠码 kl888 折后参考价 ¥17.60/月',
      '狸王系列为一次性固定流量包，不按月重置，用完不自动补充；优惠码以结算页实际为准',
      '快狸美国静态家宽下单前请在结算页确认具体计费周期及流量重置规则'
    ],
    monogram: 'KL',
    accentTone: 'gold',
    reviewSlug: 'kuaili-review',
    plans: [
      {
        id: 'kuaili-xiaoli',
        name: '小狸',
        price: 22,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥22/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        discountedPrice: 17.6,
        discountedPriceDisplay: '¥17.60/月',
        discountNote: '优惠码 kl888 8折约17.6元',
        multiplier: '1x',
        lineType: 'IEPL专线',
        deviceLimit: '不限设备',
        resetRule: '每30天自动刷新',
        featured: true,
        highlights: ['适合日常办公', '支持月/季/半年/年付', '优惠码 kl888 折后 ¥17.60/月']
      },
      {
        id: 'kuaili-lingli',
        name: '灵狸',
        price: 35,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥35/月',
        trafficGb: 300,
        trafficDisplay: '300 GB',
        discountedPrice: 28,
        discountedPriceDisplay: '¥28/月',
        discountNote: '8折参考价',
        multiplier: '1x',
        lineType: 'IEPL专线',
        deviceLimit: '不限设备',
        resetRule: '每30天自动刷新',
        highlights: ['进阶大容量300GB', '支持多周期付费', '全节点1倍倍率']
      },
      {
        id: 'kuaili-tianli',
        name: '天狸',
        price: 130,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥130/月',
        trafficGb: 1000,
        trafficDisplay: '1000 GB',
        discountedPrice: 104,
        discountedPriceDisplay: '¥104/月',
        discountNote: '8折参考价',
        multiplier: '1x',
        lineType: 'IEPL专线',
        deviceLimit: '不限设备',
        resetRule: '每30天自动刷新',
        highlights: ['1TB旗舰月度容量', '重度影音与长期办公', '全节点1倍倍率']
      },
      {
        id: 'kuaili-senli',
        name: '森狸',
        price: 120,
        currency: 'CNY',
        cycle: 'annual',
        cycleLabel: '年付',
        priceDisplay: '¥120/年',
        trafficGb: 66,
        trafficDisplay: '66 GB/月',
        monthlyEquivalent: 10,
        monthlyEquivalentDisplay: '折合 ¥10/月',
        discountedPrice: 96,
        discountedPriceDisplay: '¥96/年',
        discountNote: '8折参考价',
        multiplier: '1x',
        lineType: 'IEPL专线',
        deviceLimit: '不限设备',
        resetRule: '每30天刷新66GB',
        highlights: ['年度轻量省心方案', '比12个月月狸省¥60', '适合长期轻量使用']
      },
      {
        id: 'kuaili-liwang-100',
        name: '狸王 100G',
        price: 99,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥99/一次性',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        multiplier: '1x',
        lineType: 'IPLC专线',
        deviceLimit: '不限设备',
        resetRule: '不按月重置，总流量用完为止',
        highlights: ['适合低频备用', '全IPLC专线', '不按月重置'],
        caution: '不适用长付折扣，优惠码是否适用以结算页为准'
      },
      {
        id: 'kuaili-liwang-300',
        name: '狸王 300G',
        price: 296,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥296/一次性',
        trafficGb: 300,
        trafficDisplay: '300 GB',
        multiplier: '1x',
        lineType: 'IPLC专线',
        deviceLimit: '不限设备',
        resetRule: '不按月重置，总流量用完为止',
        highlights: ['大容量永久流量储备', '全IPLC专线', '无月度过期压力'],
        caution: '不适用长付折扣，优惠码是否适用以结算页为准'
      },
      {
        id: 'kuaili-us-isp',
        name: '快狸美国静态家宽',
        price: 700,
        currency: 'CNY',
        cycle: 'custom',
        cycleLabel: '定制',
        priceDisplay: '¥700',
        trafficGb: 500,
        trafficDisplay: '500 GB',
        deviceLimit: '不限设备',
        resetRule: '支持流量重置（重置享8折）',
        highlights: ['美国静态住宅IP出口', '一对一技术支持', '跨境电商与TikTok运营'],
        caution: '结算周期请在下单页面核对实际显示为一次性或月付'
      }
    ]
  },
  {
    id: 'jilianyun',
    rank: 2,
    isTopSix: true,
    rankBadge: '大流量选择',
    name: '极连云',
    englishName: 'JiLianYun',
    tagline: '兼具18元月付门槛与600GB大容量不限时方案',
    positioning: '兼顾低门槛月付体验与高容量一次性储备的实用型服务商',
    affUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr',
    couponCode: 'jly888',
    couponLabel: '优惠码 jly888',
    protocol: '主流多协议兼容',
    lineSummary: '多地区高速传输节点，支持主流代理客户端导入',
    nodeCoverage: '常用亚太及欧美热门地区节点',
    devicePolicy: '以客户端与套餐页面规则为准',
    multiplierPolicy: '按套餐与节点说明执行',
    streamingSupport: '常见流媒体与海外 AI 服务',
    suitableFor: ['月预算20元以内入门用户', '需要一次性600GB大流量储备的用户'],
    purchaseNotes: ['结账时可尝试输入优惠码 jly888（或 JLY888）核对适用范围', '不限时600GB套餐适合中长期按需消耗'],
    monogram: 'JLY',
    accentTone: 'gold',
    reviewSlug: 'jilianyun-review',
    plans: [
      {
        id: 'jilianyun-entry',
        name: '基础月付套餐',
        price: 18,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥18/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥18入门月付', '100 GB 月度流量', '适合日常学习与查阅资料']
      },
      {
        id: 'jilianyun-onetime',
        name: '极连云 · 不限时套餐',
        price: 399,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥399/一次性',
        trafficGb: 600,
        trafficDisplay: '600 GB',
        highlights: ['600 GB 大容量不限时', '一次购买长期按需消耗', '减少每月续费频率']
      }
    ]
  },
  {
    id: 'guangnianti',
    rank: 3,
    isTopSix: true,
    rankBadge: '轻量年付',
    name: '光年梯',
    englishName: 'GuangNianTi',
    tagline: '89元年付轻量档极具价格竞争力',
    positioning: '以超高性价比年付轻量套餐和18元月付入门见长',
    affUrl: 'https://1579.gntaff.com/#/?code=PzvG9uPl',
    couponCode: 'gnt80',
    couponLabel: '优惠码 gnt80',
    protocol: '主流订阅协议',
    lineSummary: '高性价比日常线路，兼顾轻量年付与月付灵活选择',
    nodeCoverage: '覆盖常见亚太及欧美地区',
    devicePolicy: '以套餐详情页标注为准',
    multiplierPolicy: '按节点实际倍率计费',
    streamingSupport: '常规海外视频与办公访问',
    suitableFor: ['追求极低年付支出的轻量用户', '月度流量需求50GB–110GB的用户'],
    purchaseNotes: ['年付限时套餐为 ¥89/年、每月 50 GB，折合约 ¥7.42/月', '下单时可核对优惠码 gnt80（或 GNT80）适用条款'],
    monogram: 'GNT',
    accentTone: 'bronze',
    reviewSlug: 'guangnianti-review',
    plans: [
      {
        id: 'guangnianti-monthly',
        name: '月付入门套餐',
        price: 18,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥18/月',
        trafficGb: 110,
        trafficDisplay: '110 GB',
        highlights: ['¥18/月享110 GB', '单GB成本约¥0.164', '适合按月灵活使用']
      },
      {
        id: 'guangnianti-annual',
        name: '年付限时套餐',
        price: 89,
        currency: 'CNY',
        cycle: 'annual',
        cycleLabel: '年付',
        priceDisplay: '¥89/年',
        trafficGb: 50,
        trafficDisplay: '50 GB/月',
        monthlyEquivalent: 7.42,
        monthlyEquivalentDisplay: '折合 ¥7.42/月',
        highlights: ['年度总价仅¥89', '每月50 GB轻量额度', '备用与轻度浏览首选']
      }
    ]
  },
  {
    id: 'dalaoyun',
    rank: 4,
    isTopSix: true,
    rankBadge: '独享方案',
    name: '大佬云',
    englishName: 'DaLaoYun',
    tagline: '独立高速专线通道与晚高峰切换体验',
    positioning: '主打独立高速专线资源与低延迟切换体验的专线品牌',
    affUrl: 'https://liu01.dalaoyunaff.com/#/?code=2t5G89x2',
    couponCode: 'dly88',
    couponLabel: '优惠码 dly88',
    protocol: '主流高速协议',
    lineSummary: '独立高速专线通道，独享宽带资源，晚高峰无感切换',
    nodeCoverage: '核心专线亚太与国际枢纽节点',
    devicePolicy: '以套餐购买页约定为准',
    multiplierPolicy: '按专线节点规则执行',
    streamingSupport: '海外影音、办公及高频访问',
    suitableFor: ['注重晚高峰专线表现的用户', '需要一次性专线独享套餐的用户'],
    purchaseNotes: ['入门套餐与专线独享套餐的具体流量额度暂未公布，购买前请在官网套餐页确认', '一次性套餐请以页面实际有效期及服务条款为准'],
    monogram: 'DLY',
    accentTone: 'bronze',
    reviewSlug: 'dalaoyun-review',
    plans: [
      {
        id: 'dalaoyun-entry',
        name: '入门套餐',
        price: 19.9,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥19.9/月',
        trafficGb: null,
        trafficDisplay: '暂未公布',
        highlights: ['¥19.9入门门槛', '体验独立高速专线', '具体流量以官网页面为准']
      },
      {
        id: 'dalaoyun-vip',
        name: '大佬 · 专线独享套餐',
        price: 268,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥268/一次性',
        trafficGb: null,
        trafficDisplay: '暂未公布',
        highlights: ['独立高速专线通道', '独享宽带资源', '晚高峰丝滑切换']
      }
    ]
  },
  {
    id: 'guangsuyun',
    rank: 5,
    isTopSix: true,
    rankBadge: '低价月付',
    name: '光速云',
    englishName: 'GuangSuYun',
    tagline: '17元110GB高性价比月付与247GB一次性包',
    positioning: '入门单GB成本极低、同时提供247GB一次性选择的实用品牌',
    affUrl: 'https://mdlky.gsyaff.com/#/?code=vEef8x6o',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '兼顾低单价月付流量与一次性中大容量套餐',
    nodeCoverage: '常用高速地区节点',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按套餐标注执行',
    streamingSupport: '日常浏览、视频与开发工具访问',
    suitableFor: ['看重每GB流量单价的预算敏感型用户', '需要约250GB一次性备用流量的用户'],
    purchaseNotes: ['当前暂无公开优惠码，定价已处于入门低位', '147斯诺克一次性套餐包含247 GB流量'],
    monogram: 'GSY',
    accentTone: 'ivory',
    reviewSlug: 'guangsuyun-review',
    plans: [
      {
        id: 'guangsuyun-monthly',
        name: '基础月付套餐',
        price: 17,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥17/月',
        trafficGb: 110,
        trafficDisplay: '110 GB',
        highlights: ['¥17/月起购', '110 GB 充足月度流量', '单GB成本约¥0.155']
      },
      {
        id: 'guangsuyun-snooker',
        name: '147斯诺克一次性永久套餐',
        price: 147,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥147/一次性',
        trafficGb: 247,
        trafficDisplay: '247 GB',
        highlights: ['247 GB 一次性总流量', '不限时按需消耗', '单GB成本约¥0.595']
      }
    ]
  },
  {
    id: 'muguang',
    rank: 6,
    isTopSix: true,
    rankBadge: '多周期选择',
    name: '暮光加速',
    englishName: 'Twilight',
    tagline: '109元年付70GB/月搭配IPLC线路与1倍倍率',
    positioning: '阶梯清晰、年付轻量套餐具备1倍倍率与IPLC线路特点的均衡品牌',
    affUrl: 'https://varnexa.twilightaff.com/#/?code=hQ6chyv1',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '年付轻量套餐采用 IPLC 线路，全节点 1 倍倍率，每30天自动刷新',
    nodeCoverage: '主流亚太与国际地区节点',
    devicePolicy: '以套餐规则为准',
    multiplierPolicy: '年付轻量套餐明确 1 倍倍率',
    streamingSupport: '常见流媒体与海外科研、办公服务',
    suitableFor: ['需要稳定年付70GB/月额度的长期用户', '偏好阶梯清晰月付档位的用户'],
    purchaseNotes: ['年付轻量套餐 ¥109/年（每30天刷新 70 GB），折合每月约 ¥9.08', '提供 ¥20/月 120 GB 与 ¥40/月 240 GB 两档月付选择'],
    monogram: 'MG',
    accentTone: 'ivory',
    reviewSlug: 'muguang-review',
    plans: [
      {
        id: 'muguang-basic',
        name: '基础月付套餐',
        price: 20,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥20/月',
        trafficGb: 120,
        trafficDisplay: '120 GB',
        highlights: ['¥20/月 120 GB', '单GB成本约¥0.167', '适合日常标准使用']
      },
      {
        id: 'muguang-pro',
        name: '进阶月付套餐',
        price: 40,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥40/月',
        trafficGb: 240,
        trafficDisplay: '240 GB',
        highlights: ['¥40/月 240 GB', '流量翻倍应对高频需求', '单GB成本约¥0.167']
      },
      {
        id: 'muguang-annual',
        name: '年付轻量套餐',
        price: 109,
        currency: 'CNY',
        cycle: 'annual',
        cycleLabel: '年付',
        priceDisplay: '¥109/年',
        trafficGb: 70,
        trafficDisplay: '70 GB/月',
        monthlyEquivalent: 9.08,
        monthlyEquivalentDisplay: '折合 ¥9.08/月',
        multiplier: '1x',
        lineType: 'IPLC线路',
        resetRule: '每30天刷新70GB',
        highlights: ['年付仅¥109', '1倍倍率 + IPLC线路', '折合¥9.08/月']
      }
    ]
  },
  {
    id: 'edgenova',
    rank: 7,
    isTopSix: false,
    name: 'EdgeNova',
    englishName: 'edgenova',
    tagline: '20元100GB标准月付，支持专属优惠码',
    positioning: '面向日常开发与海外资料访问的标准月付型机场',
    affUrl: 'https://everett7623.edgenovaaff.cc/#/register?code=tT3McfnN',
    couponCode: 'xk808',
    couponLabel: '优惠码 xk808',
    protocol: '主流订阅协议',
    lineSummary: '标准多地区节点覆盖，满足日常网页与工具访问',
    nodeCoverage: '常见亚太及欧美区域',
    devicePolicy: '以注册后套餐说明为准',
    multiplierPolicy: '按节点规则计算',
    streamingSupport: '主流海外应用与流媒体',
    suitableFor: ['月度100GB左右标准需求用户', '希望使用优惠码降低首单成本的用户'],
    purchaseNotes: ['注册页面采用 Hash 路由，下单时可尝试输入优惠码 xk808'],
    monogram: 'EN',
    accentTone: 'bronze',
    plans: [
      {
        id: 'edgenova-entry',
        name: '基础月付套餐',
        price: 20,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥20/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥20/月 100 GB', '支持优惠码 xk808']
      }
    ]
  },
  {
    id: 'sujie',
    rank: 8,
    isTopSix: false,
    name: '速界',
    englishName: 'SpeedWorld',
    tagline: '25元150GB月付平衡档，配专属优惠码',
    positioning: '提供150GB月度流量的中档月付型服务商',
    affUrl: 'https://lqy001.speedworldaff.com/#/?code=ysM6ozIh',
    couponCode: 'sujie888',
    couponLabel: '优惠码 sujie888',
    protocol: '主流订阅协议',
    lineSummary: '均衡型多区域加速节点',
    nodeCoverage: '常用亚太、北美及欧洲节点',
    devicePolicy: '以套餐说明为准',
    multiplierPolicy: '按节点说明执行',
    streamingSupport: '日常视频与海外服务',
    suitableFor: ['月均需要150GB流量的常规用户'],
    purchaseNotes: ['结账时可核对优惠码 sujie888 的实际折扣规则'],
    monogram: 'SJ',
    accentTone: 'ivory',
    plans: [
      {
        id: 'sujie-entry',
        name: '基础月付套餐',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        highlights: ['¥25/月 150 GB', '单GB成本约¥0.167']
      }
    ]
  },
  {
    id: 'liulianyun',
    rank: 9,
    isTopSix: false,
    name: '榴莲云',
    englishName: 'LiuLianYun',
    tagline: '小榴莲24元140GB月付方案，支持优惠码',
    positioning: '定位轻快日常访问的月付机场品牌',
    affUrl: 'http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g',
    couponCode: 'll88',
    couponLabel: '优惠码 ll88',
    protocol: '主流订阅协议',
    lineSummary: '日常多地区线路支持',
    nodeCoverage: '常规热门地区节点',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常流媒体与网页访问',
    suitableFor: ['需要140GB月度额度的常规用户'],
    purchaseNotes: ['官网入口为 http 协议地址，下单前请确认浏览器地址栏安全状态及优惠码 ll88 适用条件'],
    monogram: 'LL',
    accentTone: 'ivory',
    plans: [
      {
        id: 'liulianyun-small',
        name: '小榴莲',
        price: 24,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥24/月',
        trafficGb: 140,
        trafficDisplay: '140 GB',
        highlights: ['¥24/月 140 GB', '支持优惠码 ll88']
      }
    ]
  },
  {
    id: 'xingdaomeng',
    rank: 10,
    isTopSix: false,
    name: '星岛梦',
    englishName: 'XingDaoMeng',
    tagline: '六年老牌 · 企业级内网专线与丰富解锁',
    positioning: '运营时间较长、主打企业级内网专线与多样化套餐体系的老牌机场',
    affUrl: 'https://kfccbb.xingdaomeng.com/#/?code=lzOA8uny',
    couponCode: 'nmw888',
    couponLabel: '新人注册 9 折（nmw888）',
    protocol: '主流高速协议',
    lineSummary: '企业级内网专线，套餐种类多，支持不限时套餐',
    nodeCoverage: '多地区高可用解锁节点',
    devicePolicy: '以套餐详情页为准',
    multiplierPolicy: '按套餐与节点倍率执行',
    streamingSupport: '流媒体与AI工具解锁丰富',
    suitableFor: ['偏好老牌稳定运营背景的用户', '需要多套餐选择及不限时方案的用户'],
    purchaseNotes: ['新人注册可使用优惠码 nmw888 享 9 折优惠'],
    monogram: 'XDM',
    accentTone: 'gold',
    plans: [
      {
        id: 'xingdaomeng-150g',
        name: '星岛梦 · 超量 150G',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        discountedPrice: 22.5,
        discountedPriceDisplay: '¥22.50/月',
        discountNote: '新人9折参考价',
        highlights: ['六年老牌运营', '企业级内网专线', '解锁丰富']
      }
    ]
  },
  {
    id: 'weituyun',
    rank: 11,
    isTopSix: false,
    name: '唯兔云',
    englishName: 'V2Yun',
    tagline: '2020年开业老牌 · VLESS协议与60+三网优化节点',
    positioning: '采用VLESS协议与智能负载均衡的老牌多节点机场',
    foundedYear: '2020',
    affUrl: 'https://fast.v2yunvipaff.com/#/?code=NGLIDY3a',
    couponCode: null,
    protocol: 'VLESS',
    lineSummary: '三网优化 + 智能负载均衡，60+节点覆盖',
    nodeCoverage: '60+ 多地区节点',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '支持主流海外应用与视频',
    suitableFor: ['青睐 VLESS 协议与多年运营历史的用户'],
    purchaseNotes: ['普通版月付 ¥24.9/月，具体包含流量暂未公布，购买前请在官网套餐页核对'],
    monogram: 'WT',
    accentTone: 'bronze',
    plans: [
      {
        id: 'weituyun-normal',
        name: '唯兔云 · 普通版',
        price: 24.9,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥24.9/月',
        trafficGb: null,
        trafficDisplay: '暂未公布',
        highlights: ['2020年开业', 'VLESS协议', '60+三网优化节点']
      }
    ]
  },
  {
    id: 'weifeng',
    rank: 12,
    isTopSix: false,
    name: '微风',
    englishName: 'BreezeNet',
    tagline: '乘风套餐25元享200GB大流量月度额度',
    positioning: '在25元价位段提供200GB较大月度流量额度的机场',
    affUrl: 'https://edp01.breezenetaff.com/#/?code=BqigAVZu',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '主打高容量日常月付方案',
    nodeCoverage: '常用亚太及欧美节点',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按节点倍率执行',
    streamingSupport: '日常视频与资料检索',
    suitableFor: ['月预算25元左右且希望获得200GB流量的用户'],
    purchaseNotes: ['当前暂无公开优惠码，单GB成本约 ¥0.125/GB'],
    monogram: 'WF',
    accentTone: 'ivory',
    plans: [
      {
        id: 'weifeng-riding',
        name: '乘风 (Riding)',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 200,
        trafficDisplay: '200 GB',
        highlights: ['¥25/月享200 GB', '单GB成本约¥0.125']
      }
    ]
  },
  {
    id: 'feimao',
    rank: 13,
    isTopSix: false,
    name: '飞猫',
    englishName: 'FlyCat',
    tagline: '2023年开业 · IEPL专线星耀版与专属优惠码',
    positioning: '提供IEPL专线与高性价比小包的年轻品牌',
    foundedYear: '2023',
    affUrl: 'https://flycat1.flycatvipaff.cc//#/?code=8WRuZkm8',
    couponCode: 'flycat888',
    couponLabel: '优惠码 flycat888',
    protocol: '主流订阅协议',
    lineSummary: 'IEPL 专线，性价比小包，支持订阅导入（需联系在线客服协助）',
    nodeCoverage: '常用亚太与国际地区节点',
    devicePolicy: '以套餐说明为准',
    multiplierPolicy: '按节点规则计算',
    streamingSupport: '主流海外服务与影音',
    suitableFor: ['需要 IEPL 专线且偏好25元档150GB套餐的用户'],
    purchaseNotes: ['如需订阅导入协助可联系官网在线客服，结账时可核对优惠码 flycat888'],
    monogram: 'FM',
    accentTone: 'bronze',
    plans: [
      {
        id: 'feimao-xingyao',
        name: '飞猫 · 星耀版',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        lineType: 'IEPL专线',
        highlights: ['IEPL专线传输', '支持优惠码 flycat888']
      }
    ]
  },
  {
    id: 'u1s1',
    rank: 14,
    isTopSix: false,
    name: 'U1S1',
    englishName: 'U1S1',
    tagline: '168元一次性288GB不限时流量储备包',
    positioning: '以大额度一次性不限时流量包为核心特色的机场',
    affUrl: 'https://pkdj7.vipaff.cc/#/?code=WmE30CMh',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '专注于一次性大流量不限时方案',
    nodeCoverage: '主流常用地区节点',
    devicePolicy: '以套餐页约定为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '常规海外网络与影音访问',
    suitableFor: ['不想按月续费、需要288GB一次性备用流量的用户'],
    purchaseNotes: ['购买前请确认一次性流量包的有效期及节点倍率说明'],
    monogram: 'U1',
    accentTone: 'ivory',
    plans: [
      {
        id: 'u1s1-onetime',
        name: 'u1s1 · 不限时包',
        price: 168,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥168/一次性',
        trafficGb: 288,
        trafficDisplay: '288 GB',
        highlights: ['¥168一次性购买', '288 GB 流量储备', '单GB成本约¥0.583']
      }
    ]
  },
  {
    id: 'ermaoyun',
    rank: 15,
    isTopSix: false,
    name: '二猫云',
    englishName: 'ErMaoYun',
    tagline: '20元130GB入门月付，单GB成本约¥0.154',
    positioning: '在20元档提供130GB月度额度的轻量均衡品牌',
    affUrl: 'https://vip.ermaoaff.com/#/?code=O5q9z8Tf',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '日常稳定多地区节点',
    nodeCoverage: '常用亚太及国际地区',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点倍率计费',
    streamingSupport: '日常浏览与海外工具',
    suitableFor: ['预算20元/月、需求130GB左右的用户'],
    purchaseNotes: ['当前暂无公开优惠码'],
    monogram: 'EM',
    accentTone: 'ivory',
    plans: [
      {
        id: 'ermaoyun-entry',
        name: '基础月付套餐',
        price: 20,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥20/月',
        trafficGb: 130,
        trafficDisplay: '130 GB',
        highlights: ['¥20/月 130 GB', '单GB成本约¥0.154']
      }
    ]
  },
  {
    id: 'shanyue',
    rank: 16,
    isTopSix: false,
    name: '闪跃',
    englishName: 'FlashLeap',
    tagline: '闪动套餐24元150GB月付，支持专属优惠码',
    positioning: '提供清晰月付入门档位的现代界面服务商',
    affUrl: 'https://jielun0227.flashleapaff.com/#/?code=uyTPETiU',
    couponCode: 'kuaili',
    couponLabel: '优惠码 kuaili',
    protocol: '主流订阅协议',
    lineSummary: '日常高速节点组合',
    nodeCoverage: '主流亚太与欧美地区',
    devicePolicy: '以套餐说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '常规海外应用与影音',
    suitableFor: ['月均150GB流量需求的日常用户'],
    purchaseNotes: ['结账时可输入优惠码 kuaili 核对可用折扣'],
    monogram: 'SY',
    accentTone: 'ivory',
    plans: [
      {
        id: 'shanyue-flicker',
        name: '闪动 (Flicker)',
        price: 24,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥24/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        highlights: ['¥24/月 150 GB', '支持优惠码 kuaili']
      }
    ]
  },
  {
    id: 'zhuguangyun',
    rank: 17,
    isTopSix: false,
    name: '逐光云',
    englishName: 'Kosing',
    tagline: '15元150GB超低月付单价，配优惠码 kxy80',
    positioning: '在15元入门价位提供150GB大流量的高性价比月付品牌',
    affUrl: 'https://yp76688.kosingaff.com/#/register?code=KJxZyDig',
    couponCode: 'kxy80',
    couponLabel: '优惠码 kxy80',
    protocol: '主流订阅协议',
    lineSummary: '主打高流量性价比入门方案',
    nodeCoverage: '常用亚太及海外节点',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按节点倍率计费',
    streamingSupport: '日常海外服务与视频',
    suitableFor: ['预算15元以内但需要150GB月流量的用户'],
    purchaseNotes: ['单GB成本仅 ¥0.100/GB，注册时可核对优惠码 kxy80'],
    monogram: 'ZGY',
    accentTone: 'gold',
    plans: [
      {
        id: 'zhuguangyun-entry',
        name: '基础月付套餐',
        price: 15,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥15/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        highlights: ['¥15/月 150 GB', '单GB成本约¥0.100']
      }
    ]
  },
  {
    id: 'wuyou',
    rank: 18,
    isTopSix: false,
    name: '无忧链接',
    englishName: 'WorryFree',
    tagline: '舒心链接25元月付，主打省心日常接入',
    positioning: '面向日常轻量与标准用户的月付订阅服务',
    affUrl: 'https://vip02.worryfreeaff.com/#/?code=Ru9k7ocm',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '日常稳定线路接入',
    nodeCoverage: '常见地区节点',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常网页与基础海外应用',
    suitableFor: ['希望直接按月订阅的常规用户'],
    purchaseNotes: ['舒心链接套餐包含流量暂未公布，购买前请在官网查看具体额度'],
    monogram: 'WY',
    accentTone: 'ivory',
    plans: [
      {
        id: 'wuyou-shuxin',
        name: '舒心链接',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: null,
        trafficDisplay: '暂未公布',
        highlights: ['¥25/月入门', '具体流量以官网页面为准']
      }
    ]
  },
  {
    id: 'lingmao',
    rank: 19,
    isTopSix: false,
    name: '灵猫',
    englishName: 'Civet',
    tagline: '100元一次性100GB不限时小包',
    positioning: '提供低门槛一次性100GB备用流量的轻型服务商',
    affUrl: 'https://kuaili080.civetaff.com/#/?code=uGNaHzV7',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '主打一次性不限时流量储备',
    nodeCoverage: '主流地区节点',
    devicePolicy: '以套餐说明为准',
    multiplierPolicy: '按节点规则计算',
    streamingSupport: '日常查阅与应急访问',
    suitableFor: ['需要100GB备用机场防失联的用户'],
    purchaseNotes: ['一次性100GB适合低频或应急场景，购买前请核对有效期限'],
    monogram: 'LM',
    accentTone: 'ivory',
    plans: [
      {
        id: 'lingmao-smail',
        name: '灵猫·基础 不限时 Smail',
        price: 100,
        currency: 'CNY',
        cycle: 'one_time',
        cycleLabel: '一次性',
        priceDisplay: '¥100/一次性',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥100一次性100 GB', '适合备用与低频使用']
      }
    ]
  },
  {
    id: 'kuajie',
    rank: 20,
    isTopSix: false,
    name: '跨界',
    englishName: 'Kuajie',
    tagline: '轻云 Lite 23.9元/月 160GB 均衡容量',
    positioning: '提供160GB月度流量的中档轻云订阅服务',
    affUrl: 'https://vip02.kuajieaff.com/#/?code=dLp6LdHw',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '均衡多地区节点',
    nodeCoverage: '常用亚太及欧美区域',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常视频与办公应用',
    suitableFor: ['月均流量在150GB–160GB之间的日常用户'],
    purchaseNotes: ['单GB成本约 ¥0.149/GB，目前暂无公开优惠码'],
    monogram: 'KJ',
    accentTone: 'ivory',
    plans: [
      {
        id: 'kuajie-lite',
        name: '轻云 Lite',
        price: 23.9,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥23.9/月',
        trafficGb: 160,
        trafficDisplay: '160 GB',
        highlights: ['¥23.9/月 160 GB', '单GB成本约¥0.149']
      }
    ]
  },
  {
    id: 'feiv',
    rank: 21,
    isTopSix: false,
    name: '飞V',
    englishName: 'FlyV',
    tagline: 'FlyV 入门方案 25元/月 150GB',
    positioning: '标准25元档150GB月付入门服务',
    affUrl: 'https://varnexa.flyvaff.com/#/?code=CRqkWKf1',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '日常多地区高速节点',
    nodeCoverage: '常用国际节点',
    devicePolicy: '以官网套餐规则为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常网页与流媒体访问',
    suitableFor: ['月均150GB流量消耗的常规用户'],
    purchaseNotes: ['购买前请在官网确认各节点具体速率与倍率限制'],
    monogram: 'FV',
    accentTone: 'ivory',
    plans: [
      {
        id: 'feiv-entry',
        name: 'FlyV 会员 - 入门方案',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        highlights: ['¥25/月 150 GB', '单GB成本约¥0.167']
      }
    ]
  },
  {
    id: 'tiziyun',
    rank: 22,
    isTopSix: false,
    name: '梯子云 LadderCloud',
    englishName: 'LadderCloud',
    tagline: '初阶网络 · 基础视界 25元/月 125GB',
    positioning: '面向基础海外视听与资料浏览的月付型品牌',
    affUrl: 'https://varnexa.ladderaff.com/#/?code=TrwseiPX',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '基础多地区加速网络',
    nodeCoverage: '常见地区节点',
    devicePolicy: '以套餐页面为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '基础海外网页与视频',
    suitableFor: ['月度流量需求125GB以内的用户'],
    purchaseNotes: ['当前暂无公开优惠码'],
    monogram: 'LC',
    accentTone: 'ivory',
    plans: [
      {
        id: 'tiziyun-basic',
        name: '初阶网络 · 基础视界',
        price: 25,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥25/月',
        trafficGb: 125,
        trafficDisplay: '125 GB',
        highlights: ['¥25/月 125 GB', '单GB成本 ¥0.200']
      }
    ]
  },
  {
    id: 'langwang',
    rank: 23,
    isTopSix: false,
    name: '浪网 WaveNet',
    englishName: 'WaveNet',
    tagline: '浪网入门 30元/月 150GB',
    positioning: '30元标准月付档位、提供150GB流量的品牌',
    affUrl: 'https://varnexa.wavenetaff.com/#/?code=EtUa3dVc',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '标准多区域加速线路',
    nodeCoverage: '常用亚太及欧美地区',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常视频与办公访问',
    suitableFor: ['月均150GB流量的常规用户'],
    purchaseNotes: ['单GB成本 ¥0.200/GB，目前暂无公开优惠码'],
    monogram: 'WN',
    accentTone: 'ivory',
    plans: [
      {
        id: 'langwang-entry',
        name: '浪网 入门',
        price: 30,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥30/月',
        trafficGb: 150,
        trafficDisplay: '150 GB',
        highlights: ['¥30/月 150 GB', '单GB成本 ¥0.200']
      }
    ]
  },
  {
    id: 'lingdongyun',
    rank: 24,
    isTopSix: false,
    name: '灵动云',
    englishName: 'LingDongYun',
    tagline: '灵动·拂风 20元/月 100GB 轻量月付',
    positioning: '20元100GB标准入门月付机场',
    affUrl: 'https://varnexa.lingdongaff.com/#/?code=PJmSsDfJ',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '轻量日常加速线路',
    nodeCoverage: '主流亚太与海外区域',
    devicePolicy: '以套餐页约定为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常浏览与海外工具',
    suitableFor: ['月预算20元、需求100GB以内的轻量用户'],
    purchaseNotes: ['单GB成本 ¥0.200/GB'],
    monogram: 'LD',
    accentTone: 'ivory',
    plans: [
      {
        id: 'lingdongyun-fufeng',
        name: '灵动 · 拂风',
        price: 20,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥20/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥20/月 100 GB', '入门轻量档位']
      }
    ]
  },
  {
    id: 'yinxingren',
    rank: 25,
    isTopSix: false,
    name: '隐形人',
    englishName: 'Invisible',
    tagline: '白银纪元 24元/月 144GB',
    positioning: '提供144GB月度流量的中档月付型机场',
    affUrl: 'https://varnexa.invisibleaff.com/#/?code=nLYV0HvD',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '日常多地区加密传输线路',
    nodeCoverage: '常见地区节点',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '常规海外应用与影音',
    suitableFor: ['月度流量需求约144GB的用户'],
    purchaseNotes: ['单GB成本约 ¥0.167/GB'],
    monogram: 'YXR',
    accentTone: 'ivory',
    plans: [
      {
        id: 'yinxingren-silver',
        name: '隐形人 白银纪元',
        price: 24,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥24/月',
        trafficGb: 144,
        trafficDisplay: '144 GB',
        highlights: ['¥24/月 144 GB', '单GB成本约¥0.167']
      }
    ]
  },
  {
    id: 'shenxing',
    rank: 26,
    isTopSix: false,
    name: '神行加速',
    englishName: 'ShenXing',
    tagline: '神行·性价比包 19.88元/月 100GB，支持优惠码',
    positioning: '20元以内100GB性价比入门套餐代表之一',
    affUrl: 'https://fugui0077.shenxingaff.com/#/?code=ah9JbqpX',
    couponCode: 'sx0077',
    couponLabel: '优惠码 sx0077',
    protocol: '主流订阅协议',
    lineSummary: '日常高性价比加速线路',
    nodeCoverage: '常用亚太及欧美区域',
    devicePolicy: '以官网套餐说明为准',
    multiplierPolicy: '按节点倍率计费',
    streamingSupport: '日常海外服务与视频',
    suitableFor: ['月预算20元以内、需要100GB流量的用户'],
    purchaseNotes: ['下单时可输入优惠码 sx0077 核对适用折扣'],
    monogram: 'SX',
    accentTone: 'bronze',
    plans: [
      {
        id: 'shenxing-value',
        name: '神行·性价比包',
        price: 19.88,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥19.88/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥19.88/月 100 GB', '支持优惠码 sx0077']
      }
    ]
  },
  {
    id: 'huanqiuti',
    rank: 27,
    isTopSix: false,
    name: '环球梯',
    englishName: 'HuanQiuTi',
    tagline: '环球轻享 19元/月 120GB，配优惠码 hq66',
    positioning: '19元档位提供120GB月流量的轻享型服务商',
    affUrl: 'https://123pps01.huanqiutiaff.com/#/?code=ah9JbqpX',
    couponCode: 'hq66',
    couponLabel: '优惠码 hq66',
    protocol: '主流订阅协议',
    lineSummary: '多地区轻量接入节点',
    nodeCoverage: '常见国际地区节点',
    devicePolicy: '以套餐页约定为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常浏览与视频播放',
    suitableFor: ['预算20元以内、需要120GB流量的日常用户'],
    purchaseNotes: ['结账时可尝试优惠码 hq66，单GB成本约 ¥0.158/GB'],
    monogram: 'HQT',
    accentTone: 'bronze',
    plans: [
      {
        id: 'huanqiuti-light',
        name: '环球轻享',
        price: 19,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥19/月',
        trafficGb: 120,
        trafficDisplay: '120 GB',
        highlights: ['¥19/月 120 GB', '支持优惠码 hq66']
      }
    ]
  },
  {
    id: 'shandianshu',
    rank: 28,
    isTopSix: false,
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    tagline: '性价版19.88元/月 100GB，日均低至¥0.66',
    positioning: '主打日均低成本与专线级丝滑连通体验的入门品牌',
    affUrl: 'https://eothvip01.shandianshuaff.com/#/?code=kfF5SFIV',
    couponCode: 'sd88',
    couponLabel: '优惠码 sd88',
    protocol: '主流订阅协议',
    lineSummary: '主打专线级日常连通体验',
    nodeCoverage: '常用亚太与国际地区',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常流媒体与海外办公',
    suitableFor: ['看重日均预算低于0.7元的入门用户'],
    purchaseNotes: ['支持优惠码 sd88，购买前可在结算页核对适用范围'],
    monogram: 'SDS',
    accentTone: 'bronze',
    plans: [
      {
        id: 'shandianshu-value',
        name: '闪电鼠 · 性价版',
        price: 19.88,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥19.88/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥19.88/月 100 GB', '日均低至 ¥0.66', '支持优惠码 sd88']
      }
    ]
  },
  {
    id: 'yunjiexian',
    rank: 29,
    isTopSix: false,
    name: '云界线',
    englishName: 'YunJieXian',
    tagline: '性价包19.88元/月 100GB，配优惠码 yjx888',
    positioning: '20元以内100GB标准月付型机场',
    affUrl: 'https://youxia01.yunjiexianaff.com/#/?code=EEtGfjWP',
    couponCode: 'yjx888',
    couponLabel: '优惠码 yjx888',
    protocol: '主流订阅协议',
    lineSummary: '日常稳定多地区节点',
    nodeCoverage: '常见地区节点',
    devicePolicy: '以套餐页说明为准',
    multiplierPolicy: '按节点规则执行',
    streamingSupport: '日常网页与视频访问',
    suitableFor: ['月均100GB流量的入门用户'],
    purchaseNotes: ['结账时可输入优惠码 yjx888 核对折扣'],
    monogram: 'YJX',
    accentTone: 'ivory',
    plans: [
      {
        id: 'yunjiexian-value',
        name: '云界线·性价包',
        price: 19.88,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥19.88/月',
        trafficGb: 100,
        trafficDisplay: '100 GB',
        highlights: ['¥19.88/月 100 GB', '支持优惠码 yjx888']
      }
    ]
  },
  {
    id: 'quanqiuyun',
    rank: 30,
    isTopSix: false,
    name: '全球云',
    englishName: 'GlobalCloud',
    tagline: '20元/月 120GB 入门月付方案',
    positioning: '20元档提供120GB月度流量的常规服务商',
    affUrl: 'https://sswdh.gcvipaff.com/#/?code=t8B4DkKZ',
    couponCode: null,
    protocol: '主流订阅协议',
    lineSummary: '常规多地区节点接入',
    nodeCoverage: '主流亚太与欧美区域',
    devicePolicy: '以官网说明为准',
    multiplierPolicy: '按节点倍率计费',
    streamingSupport: '日常海外服务与视频',
    suitableFor: ['月预算20元、需求120GB左右的日常用户'],
    purchaseNotes: ['当前暂无公开优惠码，单GB成本约 ¥0.167/GB'],
    monogram: 'QQY',
    accentTone: 'ivory',
    plans: [
      {
        id: 'quanqiuyun-entry',
        name: '基础月付套餐',
        price: 20,
        currency: 'CNY',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥20/月',
        trafficGb: 120,
        trafficDisplay: '120 GB',
        highlights: ['¥20/月 120 GB', '单GB成本约¥0.167']
      }
    ]
  }
];

export const TOP_SIX_BRANDS = BRANDS.filter((b) => b.isTopSix);
export const TOTAL_PLANS_COUNT = BRANDS.reduce((sum, b) => sum + b.plans.length, 0);

export function getBrandById(id: string): Brand | undefined {
  return BRANDS.find((b) => b.id === id);
}

export function getLowestMonthlyPlan(brand: Brand): BrandPlan {
  const monthly = brand.plans.filter((p) => p.cycle === 'monthly');
  if (monthly.length > 0) {
    return [...monthly].sort((a, b) => a.price - b.price)[0];
  }
  return [...brand.plans].sort((a, b) => a.price - b.price)[0];
}
