export const SITE = {
  domain: 'bupaolu.mom',
  url: 'https://bupaolu.mom',
  name: '不跑路',
  slogan: '选得安心，用得长久。',
  title: '2026梯子推荐与测评｜2027梯子推荐指南、稳定机场排行榜 - 不跑路',
  description:
    '不跑路提供2026梯子推荐、2027梯子推荐指南与机场深度测评，整理热门机场排行榜、套餐价格、节点线路、长期使用成本及Clash客户端教程，帮助你选择适合自己的梯子。',
  heroEyebrow: '长期使用，从看懂机场开始。',
  heroTagline: '穿过风浪，找到值得长期使用的梯子。',
  heroIntro:
    '从日常浏览、跨境办公到AI工具和海外影音，不跑路整理30家机场品牌的套餐价格、节点线路、流量额度与使用条件，结合品牌测评和长期选购指南，帮助你找到适合自己的梯子。',
  language: 'zh-CN',
  themeColor: '#0B2034',
  establishedDate: '2026-12-13',
  lastUpdated: '2026-12-13',
  contactEmail: 'corrections@bupaolu.mom',
  topSixIds: [
    'kuaili',
    'jilianyun',
    'guangnianti',
    'dalaoyun',
    'guangsuyun',
    'muguangjiasu',
  ] as const,
};

export const IS_INDEXABLE =
  import.meta.env.PUBLIC_INDEXABLE === 'true' ||
  process.env.PUBLIC_INDEXABLE === 'true';

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; desc: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '稳定机场推荐',
    href: '/airport-recommend/',
    children: [
      { label: '综合机场推荐', href: '/airport-recommend/', desc: '套餐、线路与长期选择框架' },
      { label: '梯子推荐', href: '/ladder-recommend/', desc: '手机、电脑与跨设备选购' },
      { label: '热门机场排行榜', href: '/rankings/', desc: '固定排序与基础资料对照' },
      { label: '长期使用指南', href: '/long-term/', desc: '月付、年付、一次性与续费策略' },
      { label: '2027机场选购指南', href: '/2027/', desc: '跨年订阅前瞻与观察清单' },
    ],
  },
  {
    label: '品牌观察',
    href: '/brands/',
    children: [
      { label: '全部品牌档案', href: '/brands/', desc: '30 家收录品牌资料目录' },
      { label: '品牌深度评测', href: '/reviews/', desc: '前六重点品牌独立评测' },
      { label: '快狸', href: '/reviews/kuaili/', desc: '全系 8 款套餐与静态家宽解析' },
      { label: '极连云', href: '/reviews/jilianyun/', desc: '月付入门与不限时大包' },
      { label: '光年梯', href: '/reviews/guangnianti/', desc: '轻量年付与月付均衡对比' },
      { label: '大佬云', href: '/reviews/dalaoyun/', desc: '入门方案与独享专线说明' },
      { label: '光速云', href: '/reviews/guangsuyun/', desc: '月付流量与一次性储备包' },
      { label: '暮光加速', href: '/reviews/muguangjiasu/', desc: '基础套餐与长期使用评估' },
      { label: '品牌资料更新', href: '/updates/', desc: '真实归档与变更日志' },
    ],
  },
  {
    label: '套餐价格',
    href: '/plans/',
    children: [
      { label: '全部套餐', href: '/plans/', desc: '按周期分栏静态对照表' },
      { label: '月付套餐', href: '/plans/#monthly', desc: '灵活按月结算，试错成本低' },
      { label: '年付套餐', href: '/plans/#yearly', desc: '年度支出与折算成本核对' },
      { label: '一次性套餐', href: '/plans/#onetime', desc: '无固定月重置的备用流量' },
      { label: '长期成本对比', href: '/knowledge/monthly-vs-yearly/', desc: '12 个月连续付费计算示例' },
      { label: '流量选择指南', href: '/knowledge/traffic-100-200-500gb/', desc: '100GB / 200GB / 500GB 场景' },
    ],
  },
  {
    label: '机场避坑',
    href: '/avoid-pitfalls/',
    children: [
      { label: '购买前注意事项', href: '/avoid-pitfalls/', desc: '看清周期、倍率与入口条件' },
      { label: '年付风险分析', href: '/knowledge/monthly-vs-yearly/', desc: '跨期预付需要承担的变量' },
      { label: '不限时套餐注意', href: '/knowledge/unlimited-time-plans/', desc: '有效期、重置与使用边界' },
      { label: '机场突然打不开', href: '/service-status/', desc: '区分本地故障与服务异常' },
      { label: '低价套餐分析', href: '/knowledge/cheap-airport-worth-it/', desc: '单价与体验之间的取舍' },
    ],
  },
  {
    label: '网络指南',
    href: '/clients/',
    children: [
      { label: '客户端教程', href: '/clients/', desc: 'Clash Verge Rev、小火箭与安卓' },
      { label: '网络知识', href: '/knowledge/', desc: '线路、倍率、地区节点原理' },
      { label: 'AI 与流媒体', href: '/knowledge/ai-tools-network-requirements/', desc: 'ChatGPT、Claude 与流媒体条件' },
      { label: '故障自查中心', href: '/troubleshooting/', desc: '超时、宽带差异与晚高峰排查' },
    ],
  },
  { label: '搜索', href: '/search/' },
];

export const FOOTER_COLUMNS = {
  brand: {
    name: '不跑路',
    slogan: '选得安心，用得长久。',
    desc: '围绕机场品牌、稳定梯子、套餐成本与服务风险建立的中文长期观察博客，帮你在购买前看清资料差异，在使用中少走弯路。',
  },
  nav: [
    { label: '稳定机场推荐', href: '/airport-recommend/' },
    { label: '梯子推荐', href: '/ladder-recommend/' },
    { label: '机场排行榜', href: '/rankings/' },
    { label: '品牌观察档案', href: '/brands/' },
    { label: '品牌深度评测', href: '/reviews/' },
    { label: '套餐价格库', href: '/plans/' },
  ],
  knowledge: [
    { label: '长期使用指南', href: '/long-term/' },
    { label: '机场避坑', href: '/avoid-pitfalls/' },
    { label: '服务异常识别', href: '/service-status/' },
    { label: '客户端教程', href: '/clients/' },
    { label: '网络知识', href: '/knowledge/' },
    { label: '故障排查', href: '/troubleshooting/' },
  ],
  legal: [
    { label: '关于我们', href: '/about/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '使用条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '内容纠错', href: '/corrections/' },
    { label: '更新记录', href: '/updates/' },
    { label: 'Sitemap', href: '/sitemap/' },
  ],
};
