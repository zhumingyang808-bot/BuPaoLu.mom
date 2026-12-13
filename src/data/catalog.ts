export interface ClientItem {
  id: string;
  name: string;
  monogram: string;
  type: '图形界面客户端' | '代理核心' | '服务商应用';
  platforms: string[];
  desc: string;
  repoUrl: string;
  tutorialHref: string;
  status: string;
}

export const CLIENTS: ClientItem[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    monogram: 'CV',
    type: '图形界面客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    desc: '基于 Mihomo 核心的桌面客户端，支持订阅定时更新、规则分流、TUN 虚拟网卡与配置文件覆写。',
    repoUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    tutorialHref: '/clients/clash-verge-rev/',
    status: '活跃维护',
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    monogram: 'MH',
    type: '代理核心',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    desc: '原 Clash Meta 核心的延续分支，负责实际协议解析、节点测速、规则匹配与流量转发。',
    repoUrl: 'https://github.com/MetaCubeX/mihomo',
    tutorialHref: '/clients/mihomo-vs-clash/',
    status: '活跃维护',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    monogram: 'SR',
    type: '图形界面客户端',
    platforms: ['iPhone', 'iPad', 'macOS'],
    desc: 'iOS 生态常用的规则代理工具，界面简洁、订阅兼容性广，需使用非中国大陆区 App Store 获取。',
    repoUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    tutorialHref: '/clients/shadowrocket-iphone/',
    status: '持续更新',
  },
  {
    id: 'flclash',
    name: 'FlClash',
    monogram: 'FC',
    type: '图形界面客户端',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    desc: '基于 Flutter 与 Mihomo 的多平台客户端，界面直观，适合希望手机与电脑保持相近体验的用户。',
    repoUrl: 'https://github.com/chen08209/FlClash',
    tutorialHref: '/clients/android-clients/',
    status: '活跃维护',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    monogram: 'VN',
    type: '图形界面客户端',
    platforms: ['Windows', 'Linux', 'macOS'],
    desc: '老牌桌面代理工具，支持 Xray、sing-box 等多种核心，适合需要细粒度协议控制的用户。',
    repoUrl: 'https://github.com/2dust/v2rayN',
    tutorialHref: '/clients/system-proxy-rule-tun/',
    status: '活跃维护',
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    monogram: 'VG',
    type: '图形界面客户端',
    platforms: ['Android'],
    desc: 'Android 端广泛使用的轻量代理客户端，资源占用较低，支持常见订阅与单节点二维码导入。',
    repoUrl: 'https://github.com/2dust/v2rayNG',
    tutorialHref: '/clients/android-clients/',
    status: '活跃维护',
  },
];

export interface PlatformItem {
  name: string;
  group: 'AI 工具' | '海外流媒体';
  abbr: string;
  color: string;
  requirement: string;
  href: string;
}

export const AI_STREAMING_PLATFORMS: PlatformItem[] = [
  {
    name: 'ChatGPT',
    group: 'AI 工具',
    abbr: 'OA',
    color: '#10A37F',
    requirement: '关注节点 IP 干净度与支持地区，避免频繁跨区切换导致风控验证。',
    href: '/knowledge/ai-tools-network-requirements/',
  },
  {
    name: 'Claude',
    group: 'AI 工具',
    abbr: 'CL',
    color: '#D97757',
    requirement: '对出口地区与住宅/机房信誉较敏感，建议固定常用支持地区节点。',
    href: '/knowledge/ai-tools-network-requirements/',
  },
  {
    name: 'Gemini',
    group: 'AI 工具',
    abbr: 'GM',
    color: '#4285F4',
    requirement: '需确保账号归属地区与节点出口匹配，并关闭浏览器定位干扰。',
    href: '/knowledge/ai-tools-network-requirements/',
  },
  {
    name: 'Netflix',
    group: '海外流媒体',
    abbr: 'NF',
    color: '#E50914',
    requirement: '不同地区片库差异明显，非原生 IP 可能仅可见自制剧内容。',
    href: '/knowledge/streaming-network-guide/',
  },
  {
    name: 'YouTube',
    group: '海外流媒体',
    abbr: 'YT',
    color: '#FF0000',
    requirement: '4K 视频对晚高峰持续带宽与流量倍率更敏感，需留意单月流量消耗。',
    href: '/knowledge/streaming-network-guide/',
  },
  {
    name: 'Disney+',
    group: '海外流媒体',
    abbr: 'D+',
    color: '#113CCF',
    requirement: '对 IP 地区检测较严格，遇到地区提示时可尝试切换备用地区节点。',
    href: '/knowledge/streaming-network-guide/',
  },
];

export interface TroubleshootingQuickItem {
  title: string;
  summary: string;
  checkStep: string;
  href: string;
}

export const TROUBLESHOOTING_ITEMS: TroubleshootingQuickItem[] = [
  {
    title: '官网打不开',
    summary: '先区分域名解析、浏览器缓存与本地网络拦截，再判断是否属于服务公告维护。',
    checkStep: '切换 4G/5G 热点 → 核对最新域名 → 检查浏览器无痕窗口',
    href: '/service-status/',
  },
  {
    title: '订阅更新失败',
    summary: '常见原因包括链接过期、客户端时间偏差、证书错误或代理环路。',
    checkStep: '核对系统时间 → 关闭代理直连更新 → 检查订阅剩余流量',
    href: '/troubleshooting/clash-subscription-update-failed/',
  },
  {
    title: '节点全部超时',
    summary: '先排除系统时间不同步与本地防火墙拦截，再检查订阅是否仍有效。',
    checkStep: '同步设备时钟 → 更新订阅 → 切换热点复测单节点',
    href: '/troubleshooting/nodes-all-timeout/',
  },
  {
    title: '手机正常，电脑无法连接',
    summary: '通常是电脑系统代理端口被占用、PAC 残留或安全软件拦截引起。',
    checkStep: '重置系统代理 → 退出其他 VPN 工具 → 对比 TUN 模式',
    href: '/troubleshooting/connected-but-cannot-open-sites/',
  },
  {
    title: '家庭宽带不能用，热点正常',
    summary: '多与光猫/路由器 DNS 污染、运营商策略或 IPv6 路由异常有关。',
    checkStep: '更换公共 DNS → 临时关闭路由器 IPv6 → 联系服务商核对入口',
    href: '/troubleshooting/hotspot-works-wifi-fails/',
  },
  {
    title: '晚高峰速度下降',
    summary: '晚 20:00–23:00 常见于共享出口拥塞或跨网路由绕行。',
    checkStep: '对比不同地区节点 → 检查当前宽带运营商 → 避开高倍率拥挤线路',
    href: '/troubleshooting/evening-peak-slowdown/',
  },
  {
    title: 'AI 工具访问异常',
    summary: '遇到地区不支持或反复验证，通常与出口 IP 类型、Cookie 或定位有关。',
    checkStep: '固定支持地区节点 → 清理站点 Cookie → 核对浏览器 DNS 泄露',
    href: '/knowledge/ai-tools-network-requirements/',
  },
  {
    title: '流量使用异常',
    summary: '排查后台自动同步、4K 流媒体缓存、高倍率节点误选或订阅泄露。',
    checkStep: '核对节点倍率 → 查看设备后台上传 → 必要时重置订阅链接',
    href: '/knowledge/traffic-multiplier-guide/',
  },
];

export const HOME_FAQS = [
  {
    q: '2026年有哪些好用的梯子？',
    a: '目前资料库共整理 30 家机场品牌，前六重点参考顺序为快狸、极连云、光年梯、大佬云、光速云与暮光加速。建议优先根据月付预算、流量额度（如 66GB、100GB、150GB）与客户端兼容性筛选，再结合各家深度测评做决定。详见“2026热门梯子推荐排行榜”与“品牌深度测评”。',
  },
  {
    q: '2027年梯子应该怎么选择？',
    a: '面向 2027 年的长期订阅，核心原则仍是“先按月验证、再控预算、留有备用”。先估算未来一年 AI 工具、远程办公与高清视频的月均流量，核对跨年付费的续费边界和客户端活跃维护状态，避免单次押注过长周期。详见《2027梯子推荐指南》。',
  },
  {
    q: '稳定的梯子一般多少钱一个月？',
    a: '从本站收录的 30 家品牌来看，常见入门月付主要集中在 15 元至 25 元/月（对应约 66GB 至 200GB 流量），如快狸小狸基础版 ¥22/月 150GB、极连云 ¥18/月 100GB、光年梯与光速云 ¥17–18/月 110GB。若追求更高流量或专线家宽定制，预算会相应上浮。',
  },
  {
    q: '梯子和机场有什么区别？',
    a: '“梯子”是日常对代理上网工具或服务的统称，既包括机场订阅，也包括自建节点或桌面/手机客户端；“机场”通常指提供订阅链接、多地区节点与套餐计费的服务商。实际使用时需要“机场订阅 + 对应平台客户端（如 Clash Verge Rev、Shadowrocket）”配合使用。',
  },
  {
    q: '有没有一定不会跑路的机场？',
    a: '没有。没有任何第三方资料、榜单或历史记录能够保证一家服务商未来永远持续经营。所谓的“选得安心”，是指在购买前看清价格周期、流量规则与公开资料，控制单次预付金额，并保留备用方案，而不是相信任何绝对化承诺。',
  },
  {
    q: '机场测评主要看哪些指标？',
    a: '理性的测评至少看五项：实际应付价格与周期是否一致、流量重置与倍率规则是否透明、本地宽带和晚高峰时段表现是否稳定、是否支持主流活跃维护客户端、以及遇到异常时是否有清晰的公告与沟通渠道。',
  },
  {
    q: '手机和电脑可以共用一个机场吗？',
    a: '多数机场支持在手机和电脑上分别导入同一份订阅，但不同品牌对同时在线设备数或 IP 数量有不同约定。例如快狸资料标注不限同时在线设备数量，部分其他品牌需在结算页核对设备上限。详见《梯子推荐与使用指南》。',
  },
  {
    q: '长期使用应该选择月付还是年付？',
    a: '首次接触某个品牌时优先月付，用一个月在常用设备、家庭宽带和晚高峰完整跑一遍日常场景。确认满意、流量估算稳定且预算可控后，再评估是否切换到折算更低的年付或小容量一次性备用包。',
  },
  {
    q: '如何判断机场是否适合自己的宽带？',
    a: '电信、联通、移动宽带在国际出口与互联路由上存在差异。建议利用月付试用期，在晚 20:00–23:00 分别用家庭 Wi-Fi 与手机热点访问常用网页、AI 工具与视频，对比波动情况，而不是只看白天或单一节点测速数字。',
  },
  {
    q: '哪些因素会影响晚高峰速度？',
    a: '晚 20:00–23:00 出现变慢，常见原因包括家庭宽带本地拥塞、跨运营商互联绕行、共享节点负载升高以及高倍率线路误选。可优先尝试切换相邻地区节点、避开高负载入口，并参考《晚高峰排查思路》。',
  },
  {
    q: 'Clash 和 Shadowrocket 应该怎么选择？',
    a: '桌面端（Windows / macOS / Linux）推荐基于 Mihomo 核心且活跃维护的 Clash Verge Rev；iPhone / iPad 用户多选用 Shadowrocket；Android 端可考虑 FlClash 或 v2rayNG。具体选择与导入步骤见《客户端教程中心》。',
  },
  {
    q: '梯子突然不能用了应该怎么办？',
    a: '不要立刻慌张或急着卸载重买。按顺序检查：切换手机 4G/5G 热点排除本地 Wi-Fi/DNS 问题、校准系统时间、关闭旧代理后重试更新订阅、并查看服务商公告渠道是否正在维护或更换域名。详见《服务异常识别与自查指南》。',
  },
];
