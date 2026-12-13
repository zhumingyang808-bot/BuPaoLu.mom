export interface ObservationRecord {
  observationId: string;
  brandId: string;
  brandName: string;
  observedAt: string;
  category: '套餐信息' | '价格变化' | '服务公告' | '入口变化' | '客户端兼容' | '使用条件' | '内容纠错';
  sourceType: '站长资料归档' | '品牌公开说明' | '编辑器复核';
  sourceReference: string;
  previousValue?: string;
  currentValue: string;
  summary: string;
  reviewStatus: '已归档' | '持续观察';
}

/**
 * Real baseline observations created at initial launch (2026-12-13).
 * No historical prices or past events are fabricated.
 */
export const OBSERVATIONS: ObservationRecord[] = [
  {
    observationId: 'obs-20261213-001',
    brandId: 'kuaili',
    brandName: '快狸',
    observedAt: '2026-12-13',
    category: '套餐信息',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '8 款主推套餐已归档（月狸 ¥15/月起，森狸 ¥120/年，狸王 100G/300G，美国静态家宽 ¥700）',
    summary: '完成快狸全系列套餐基准建档，标注 IEPL/IPLC 专线、1 倍倍率与不限设备数量等核心条件。',
    reviewStatus: '已归档',
  },
  {
    observationId: 'obs-20261213-002',
    brandId: 'jilianyun',
    brandName: '极连云',
    observedAt: '2026-12-13',
    category: '套餐信息',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '基础月付 ¥18/月（100GB）；不限时套餐 ¥399 一次性（600GB）',
    summary: '完成极连云入口链接、优惠码 jly888 及月付/不限时两档价格基准建档。',
    reviewStatus: '已归档',
  },
  {
    observationId: 'obs-20261213-003',
    brandId: 'guangnianti',
    brandName: '光年梯',
    observedAt: '2026-12-13',
    category: '套餐信息',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '月付 ¥18/月（110GB）；年付限时 ¥89/年（50GB/月）',
    summary: '建立光年梯月付与轻量年付双档基准，方便对照年度折算成本与流量上限。',
    reviewStatus: '已归档',
  },
  {
    observationId: 'obs-20261213-004',
    brandId: 'dalaoyun',
    brandName: '大佬云',
    observedAt: '2026-12-13',
    category: '使用条件',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '入门档 ¥19.9；专线独享套餐 ¥268 一次性',
    summary: '完成大佬云入口与套餐归档，提醒购买前在结算页确认 19.9 元档位的计费周期与流量额度。',
    reviewStatus: '持续观察',
  },
  {
    observationId: 'obs-20261213-005',
    brandId: 'guangsuyun',
    brandName: '光速云',
    observedAt: '2026-12-13',
    category: '套餐信息',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '月付 ¥17/月（110GB）；斯诺克一次性永久套餐 ¥147（247GB）',
    summary: '归档光速云月付入门与 247GB 一次性流量包，用于周期订阅与按量储备横向对比。',
    reviewStatus: '已归档',
  },
  {
    observationId: 'obs-20261213-006',
    brandId: 'muguangjiasu',
    brandName: '暮光加速',
    observedAt: '2026-12-13',
    category: '套餐信息',
    sourceType: '站长资料归档',
    sourceReference: '品牌原始套餐清单',
    currentValue: '基础套餐 ¥20/月',
    summary: '完成暮光加速基础入口及 20 元/月基准建档，建议下单前在官网确认当期流量额度。',
    reviewStatus: '持续观察',
  },
  {
    observationId: 'obs-20261213-007',
    brandId: 'all',
    brandName: '全站资料库',
    observedAt: '2026-12-13',
    category: '内容纠错',
    sourceType: '编辑器复核',
    sourceReference: '首次导入去重报告',
    currentValue: '原始记录 32 条 → 去重后 30 家唯一品牌',
    summary: '已完成速界、榴莲云重复记录去重；保持所有品牌官网原始协议、路径、邀请码与前端路由完整不变。',
    reviewStatus: '已归档',
  },
  {
    observationId: 'obs-20261213-008',
    brandId: 'kuaili',
    brandName: '快狸',
    observedAt: '2026-12-13',
    category: '客户端兼容',
    sourceType: '站长资料归档',
    sourceReference: '客户端教程核对',
    currentValue: '支持自研客户端及 Clash Verge Rev、Mihomo、Shadowrocket、FlClash、v2rayN 等',
    summary: '完成跨平台客户端与常见订阅导入路径整理，后续如遇版本变化将同步修订教程。',
    reviewStatus: '已归档',
  },
];

export const OBSERVATION_CATEGORIES = [
  '全部',
  '套餐信息',
  '价格变化',
  '服务公告',
  '入口变化',
  '客户端兼容',
  '使用条件',
  '内容纠错',
] as const;
