export type ArticleCategory =
  | 'core'
  | 'review'
  | 'comparison'
  | 'budget'
  | 'device'
  | 'wiki'
  | 'troubleshoot'
  | 'ai-media'
  | 'risk';

export const CATEGORY_INFO: Record<
  ArticleCategory,
  { label: string; minChars: number; count: number; description: string }
> = {
  core: {
    label: '核心专题',
    minChars: 7000,
    count: 10,
    description: '围绕机场选购、线路架构、套餐账本与长期使用策略的系统性深度专题。',
  },
  review: {
    label: '重点品牌评测',
    minChars: 6000,
    count: 6,
    description: '针对首页前六推荐品牌的套餐结构、单位成本、适用场景与购买边界深度解析。',
  },
  comparison: {
    label: '品牌横向比较',
    minChars: 4000,
    count: 6,
    description: '同周期、同流量口径下的双品牌与多品牌套餐横向对比研究。',
  },
  budget: {
    label: '预算分析',
    minChars: 4000,
    count: 11,
    description: '月付、年付、一次性不限时流量与不同价位段的成本核算研究。',
  },
  device: {
    label: '设备指南',
    minChars: 4000,
    count: 10,
    description: 'Windows、macOS、iOS、Android、Linux 与路由器主流代理客户端配置与维护指南。',
  },
  wiki: {
    label: '网络百科',
    minChars: 3500,
    count: 10,
    description: 'IEPL、IPLC、VLESS、倍率、分流规则、DNS 与中转机制等核心概念详解。',
  },
  troubleshoot: {
    label: '故障排查',
    minChars: 3500,
    count: 11,
    description: '订阅更新失败、节点超时、DNS 泄漏、延迟抖动与本地端口冲突的排查步骤。',
  },
  'ai-media': {
    label: 'AI与影音',
    minChars: 3500,
    count: 7,
    description: 'ChatGPT、Claude、Gemini、Netflix 与 Disney+ 等应用的网络环境与流量消耗特征。',
  },
  risk: {
    label: '长期风险',
    minChars: 3500,
    count: 7,
    description: '服务条款核查、备用订阅冗余、账号安全与长期订阅风险控制方法。',
  },
};

export interface ArticleSpec {
  slug: string;
  title: string;
  category: ArticleCategory;
  minChars: number;
  brandId?: string;
}

export const ARTICLE_SPECS: ArticleSpec[] = [
  // Core (6 deepened to 10,000+ + 4 new = 10)
  { slug: 'how-to-choose-airport-2026', title: '2026–2027 机场怎么选：从线路、倍率到长期成本的完整判断框架', category: 'core', minChars: 10000 },
  { slug: 'iepl-vs-iplc-vs-relay-guide', title: 'IEPL 专线、IPLC 专线与普通公网中转：原理、成本差异与适用边界', category: 'core', minChars: 10000 },
  { slug: 'airport-subscription-billing-ledger', title: '机场套餐账本：月付、年付、季付与一次性不限时流量的真实成本对比', category: 'core', minChars: 10000 },
  { slug: 'evening-peak-stability-analysis', title: '晚高峰稳定性如何评估：跨境拥堵成因、调度机制与本地排查指标', category: 'core', minChars: 10000 },
  { slug: 'multi-device-and-routing-architecture', title: '多设备协同与智能分流体系：从单机客户端到家庭旁路由的完整规划', category: 'core', minChars: 10000 },
  { slug: 'airport-ranking-methodology-guide', title: '看懂机场排行榜：如何结合自身流量结构与预算挑选合适服务商', category: 'core', minChars: 10000 },

  // Review (6 * 6000+)
  { slug: 'kuaili-review', title: '快狸机场深度评测：8 款套餐账本、IEPL/IPLC 专线与 kl888 优惠适用边界', category: 'review', minChars: 6000, brandId: 'kuaili' },
  { slug: 'jilianyun-review', title: '极连云深度评测：18 元入门月付与 600GB 不限时套餐适合哪类用户', category: 'review', minChars: 6000, brandId: 'jilianyun' },
  { slug: 'guangnianti-review', title: '光年梯深度评测：89 元年付轻量档与 18 元 110GB 月付的成本拆解', category: 'review', minChars: 6000, brandId: 'guangnianti' },
  { slug: 'dalaoyun-review', title: '大佬云深度评测：独立高速专线定位与 268 元一次性方案购买前核查', category: 'review', minChars: 6000, brandId: 'dalaoyun' },
  { slug: 'guangsuyun-review', title: '光速云深度评测：17 元 110GB 月付单价优势与 247GB 一次性包实算', category: 'review', minChars: 6000, brandId: 'guangsuyun' },
  { slug: 'muguang-review', title: '暮光加速深度评测：109 元年付 70GB/月 IPLC 一倍倍率与阶梯月付分析', category: 'review', minChars: 6000, brandId: 'muguang' },

  // Budget (6 * 4000+)
  { slug: 'monthly-vs-annual-cost-math', title: '月付与年付怎么算才不亏：用折现思维与使用确定性做选择', category: 'budget', minChars: 4000 },
  { slug: 'under-20-yuan-airports-comparison', title: '20 元以内入门机场套餐横向对比：单 GB 成本与流量额度实算', category: 'budget', minChars: 4000 },
  { slug: 'one-time-traffic-packs-guide', title: '一次性不限时流量包适合谁：备用防失联与低频使用的成本临界点', category: 'budget', minChars: 4000 },
  { slug: 'cost-per-gb-trap-and-multiplier', title: '为什么只看每 GB 单价会踩坑：倍率、重置周期与过期规则的影响', category: 'budget', minChars: 4000 },
  { slug: 'heavy-traffic-300gb-to-1tb-plans', title: '每月 300GB 到 1TB 大流量用户如何控制年度订阅支出', category: 'budget', minChars: 4000 },
  { slug: 'coupon-codes-real-discount-guide', title: '机场优惠码使用实务：首单折扣、续费原价与不限时套餐适用限制', category: 'budget', minChars: 4000 },

  // Device (6 * 4000+)
  { slug: 'windows-clash-verge-rev-guide', title: 'Windows 客户端指南：Clash Verge Rev 安装、订阅导入与 TUN 模式设置', category: 'device', minChars: 4000 },
  { slug: 'macos-client-selection-and-setup', title: 'macOS 代理客户端选择与配置：系统代理、增强模式与权限管理', category: 'device', minChars: 4000 },
  { slug: 'ios-shadowrocket-loon-surge-guide', title: 'iOS 客户端配置指南：Shadowrocket 等工具的订阅同步与分流规则', category: 'device', minChars: 4000 },
  { slug: 'android-mihomo-singbox-guide', title: 'Android 端代理配置实战：后台保活、电量优化与分应用代理', category: 'device', minChars: 4000 },
  { slug: 'linux-cli-proxy-and-mihomo-service', title: 'Linux 桌面与终端代理配置：环境变量、systemd 守护与内核路由', category: 'device', minChars: 4000 },
  { slug: 'router-openwrt-side-gateway-guide', title: 'OpenWrt 与家庭旁路由配置：局域网接管、DNS 防污染与硬件选型', category: 'device', minChars: 4000 },

  // Wiki (8 * 3500+)
  { slug: 'vless-trojan-hysteria2-protocols', title: 'VLESS、Trojan 与 Hysteria2 协议差异：加密特征、延迟与抗丢包机制', category: 'wiki', minChars: 3500 },
  { slug: 'traffic-multiplier-explained', title: '机场节点倍率是什么：1 倍、2 倍与 0.5 倍节点如何影响剩余流量', category: 'wiki', minChars: 3500 },
  { slug: 'mihomo-vs-singbox-core-comparison', title: 'Mihomo 与 sing-box 内核对比：规则引擎、内存占用与生态兼容性', category: 'wiki', minChars: 3500 },
  { slug: 'dns-leak-and-fakeip-explained', title: 'Fake-IP 与 Redir-Host 模式解析：DNS 泄漏原理与分流准确度', category: 'wiki', minChars: 3500 },
  { slug: 'bgp-anycast-and-tri-carrier-routing', title: '三网优化与 BGP 多线入口：电信、联通、移动跨网访问为何差异显著', category: 'wiki', minChars: 3500 },
  { slug: 'subscription-format-and-conversion', title: '机场订阅格式与安全转换原则：YAML、Base64 与节点筛选逻辑', category: 'wiki', minChars: 3500 },
  { slug: 'bandwidth-mbps-vs-download-mbs', title: '100Mbps 带宽为什么下载只有 12.5MB/s：网络速率单位与损耗拆解', category: 'wiki', minChars: 3500 },
  { slug: 'static-residential-ip-vs-datacenter-ip', title: '美国静态住宅 IP 与机房共享节点区别：跨境电商与合规风控视角', category: 'wiki', minChars: 3500 },

  // Troubleshoot (8 * 3500+)
  { slug: 'subscription-update-403-timeout-fix', title: '机场订阅更新失败返回 403 或超时：UA 伪装、网络拦截与链接排查', category: 'troubleshoot', minChars: 3500 },
  { slug: 'nodes-all-timeout-checklist', title: '全部节点显示 Timeout 超时怎么办：系统时间、本地端口与防火墙检查', category: 'troubleshoot', minChars: 3500 },
  { slug: 'high-latency-and-packet-loss-fix', title: '节点延迟正常但网页打不开或丢包严重：MTU、IPv6 与 DNS 排障', category: 'troubleshoot', minChars: 3500 },
  { slug: 'browser-proxy-conflict-and-extension', title: '浏览器代理扩展与系统代理冲突：SwitchyOmega 接管异常修复', category: 'troubleshoot', minChars: 3500 },
  { slug: 'tun-mode-fail-on-windows-macos', title: 'TUN 虚拟网卡模式开启失败：权限提升、网卡冲突与内核修复', category: 'troubleshoot', minChars: 3500 },
  { slug: 'mobile-cellular-vs-wifi-proxy-issue', title: 'Wi-Fi 下正常但切换到 4G/5G 移动网络无法连接：运营商与 IPv6 兼容排查', category: 'troubleshoot', minChars: 3500 },
  { slug: 'terminal-git-npm-proxy-not-working', title: '终端 Git、npm 与 Python 不走代理：环境变量与系统代理的区别', category: 'troubleshoot', minChars: 3500 },
  { slug: 'traffic-drained-unexpectedly-audit', title: '机场流量突然异常消耗殆尽：后台同步、P2P 下载与循环回环排查', category: 'troubleshoot', minChars: 3500 },

  // AI & Media (4 * 3500+)
  { slug: 'chatgpt-claude-gemini-network-rules', title: 'ChatGPT、Claude 与 Gemini 访问规则：节点地区限制与分流策略设置', category: 'ai-media', minChars: 3500 },
  { slug: 'netflix-disney-unlock-and-4k-traffic', title: 'Netflix 与 Disney+ 流媒体解锁机制：原生 IP 与 4K 观影流量消耗计算', category: 'ai-media', minChars: 3500 },
  { slug: 'tiktok-cross-border-ip-requirements', title: 'TikTok 与跨境社媒网络环境要求：静态家宽与常规共享节点的边界', category: 'ai-media', minChars: 3500 },
  { slug: 'developer-remote-work-ai-ide-proxy', title: '开发者与远程办公场景优化：GitHub、Docker 与 AI IDE 稳定分流配置', category: 'ai-media', minChars: 3500 },

  // Risk (4 * 3500+)
  { slug: 'long-term-subscription-risk-control', title: '机场长期订阅风险控制：为什么主力月付搭配备用不限时更稳妥', category: 'risk', minChars: 3500 },
  { slug: 'verify-airport-terms-before-buying', title: '购买机场前必查的五项服务条款：设备数、审计规则、退款与续费口径', category: 'risk', minChars: 3500 },
  { slug: 'protect-subscription-url-and-privacy', title: '订阅链接泄露有什么后果：账号安全、重置订阅与密码隔离习惯', category: 'risk', minChars: 3500 },
  { slug: 'backup-airport-strategy-and-failover', title: '多机场容灾与故障切换方案：如何在主线路波动时保持业务不断线', category: 'risk', minChars: 3500 },

  // === V3.0 新增 32 篇原创文章 (49-80，每篇 >= 4000 有效汉字) ===
  // 第一组：机场推荐专题 6 篇
  { slug: 'airport-recommendation-frequency-guide', title: '机场推荐怎么选？不同使用频率的套餐判断方法', category: 'core', minChars: 4000 },
  { slug: 'low-usage-tens-of-gb-plans', title: '每个月只用几十GB，应该选择哪类机场套餐', category: 'budget', minChars: 4000 },
  { slug: 'high-usage-over-200gb-cost-guide', title: '一个月需要200GB以上流量，怎样比较机场费用', category: 'budget', minChars: 4000 },
  { slug: 'family-multi-device-limit-and-traffic', title: '多设备家庭如何选择机场？设备限制和流量分配分析', category: 'core', minChars: 4000 },
  { slug: 'frequent-traveler-subscription-guide', title: '经常出差的人如何比较不同机场订阅条件', category: 'core', minChars: 4000 },
  { slug: 'primary-and-backup-budget-split', title: '主力机场和备用机场如何分配预算更合理', category: 'core', minChars: 4000 },

  // 第二组：品牌横向比较 6 篇
  { slug: 'kuaili-vs-jilianyun-monthly-cost', title: '快狸和极连云怎么选？月付价格与流量成本比较', category: 'comparison', minChars: 4000 },
  { slug: 'kuaili-vs-guangnianti-annual-plans', title: '快狸和光年梯年付方案有什么区别', category: 'comparison', minChars: 4000 },
  { slug: 'jilianyun-vs-guangsuyun-onetime-packs', title: '极连云和光速云不限时套餐成本比较', category: 'comparison', minChars: 4000 },
  { slug: 'muguang-vs-kuaili-monthly-comparison', title: '暮光加速与快狸月付套餐适合哪些人', category: 'comparison', minChars: 4000 },
  { slug: 'guangnianti-vs-muguang-annual-100yuan', title: '光年梯和暮光加速百元年付套餐对比', category: 'comparison', minChars: 4000 },
  { slug: 'six-airports-15-to-20-yuan-comparison', title: '六家热门机场入门套餐横向比较：15元到20元能买多少流量', category: 'comparison', minChars: 4000 },

  // 第三组：网络稳定性 5 篇
  { slug: 'mobile-telecom-unicom-experience-diff', title: '移动、电信、联通宽带为什么会有不同网络体验', category: 'wiki', minChars: 4000 },
  { slug: 'evening-8-to-11-congestion-logging', title: '晚上八点到十一点网络卡顿，如何记录实际变化', category: 'troubleshoot', minChars: 4000 },
  { slug: 'low-ping-slow-download-reasons', title: '节点延迟只有几十毫秒，为什么实际下载依然很慢', category: 'troubleshoot', minChars: 4000 },
  { slug: 'seven-day-network-log-evaluation', title: '如何用七天网络记录判断服务是否适合长期使用', category: 'wiki', minChars: 4000 },
  { slug: 'home-wifi-router-isp-impact', title: '家庭WiFi、路由器与宽带问题如何影响网络体验', category: 'troubleshoot', minChars: 4000 },

  // 第四组：套餐成本分析 5 篇
  { slug: 'unused-traffic-annual-plan-worth-it', title: '机场套餐剩余流量用不完，年付是否真的省钱', category: 'budget', minChars: 4000 },
  { slug: 'annual-200-yuan-budget-allocation', title: '每年200元预算如何分配月付与备用流量', category: 'budget', minChars: 4000 },
  { slug: 'onetime-pack-vs-periodic-breakeven', title: '流量包和周期订阅的成本分界点怎么计算', category: 'budget', minChars: 4000 },
  { slug: 'first-order-discount-vs-renewal-price', title: '首购优惠和续费原价相差多少才值得考虑', category: 'budget', minChars: 4000 },
  { slug: 'low-cost-per-gb-trap-for-light-users', title: '每GB成本很低的机场为什么不一定适合轻度用户', category: 'budget', minChars: 4000 },

  // 第五组：软件与设备 4 篇
  { slug: 'windows-and-iphone-dual-device-rules', title: 'Windows电脑与苹果手机同时使用需要注意哪些条件', category: 'device', minChars: 4000 },
  { slug: 'checklist-before-switching-phone-or-pc', title: '更换手机或电脑之前需要检查哪些订阅信息', category: 'device', minChars: 4000 },
  { slug: 'mobile-background-disconnect-battery-policy', title: '手机后台网络连接中断与系统省电策略有什么关系', category: 'device', minChars: 4000 },
  { slug: 'client-update-compatibility-and-backup', title: '客户端更新前如何检查系统兼容性和配置备份', category: 'device', minChars: 4000 },

  // 第六组：长期风险 3 篇
  { slug: 'price-adjustment-old-user-renewal-guide', title: '机场突然调整套餐价格，老用户续费需要注意什么', category: 'risk', minChars: 4000 },
  { slug: 'eight-hidden-clauses-in-airport-tos', title: '机场服务条款中容易忽略的八项限制', category: 'risk', minChars: 4000 },
  { slug: 'cheap-long-term-subscription-risks', title: '低价长期订阅有哪些隐性成本和退款风险', category: 'risk', minChars: 4000 },

  // 第七组：AI与影音 3 篇
  { slug: 'daily-ai-chat-and-web-traffic-usage', title: '每天使用AI对话和网页办公需要多少流量', category: 'ai-media', minChars: 4000 },
  { slug: '1080p-vs-4k-streaming-monthly-budget', title: '1080P与4K影音每月流量预算如何计算', category: 'ai-media', minChars: 4000 },
  { slug: 'remote-meeting-cloud-sync-ai-bandwidth', title: '远程会议、云盘同步和AI办公同时使用的带宽规划', category: 'ai-media', minChars: 4000 },
];
