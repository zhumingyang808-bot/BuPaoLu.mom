import fs from 'node:fs';
import path from 'node:path';

// 32 formal articles spec (source + rendered Chinese character verification)
const REQUIRED_ARTICLES = [
  // A. Core Pillars (5)
  { slug: 'airport-recommend', url: '/airport-recommend/', category: 'pillar', minChars: 7500, target: '8000-10000', title: '稳定机场推荐：如何从套餐、线路和品牌资料选择长期使用的机场' },
  { slug: 'ladder-recommend', url: '/ladder-recommend/', category: 'pillar', minChars: 5500, target: '6000-8000', title: '好用的梯子怎么选？手机、电脑和长期使用需求完整指南' },
  { slug: 'long-term', url: '/long-term/', category: 'pillar', minChars: 5500, target: '6000-8000', title: '机场长期使用指南：月付、年付、一次性套餐与续费风险' },
  { slug: 'avoid-pitfalls', url: '/avoid-pitfalls/', category: 'pillar', minChars: 5500, target: '6000-8000', title: '机场避坑指南：如何判断机场是否靠谱，降低长期订阅风险' },
  { slug: '2027-guide', url: '/2027/', category: 'pillar', minChars: 3800, target: '4000-6000', title: '2027稳定机场与梯子选购指南：长期使用前应该了解哪些问题' },
  // B. Brand Reviews (6)
  { slug: 'kuaili', url: '/reviews/kuaili/', category: 'review', minChars: 4800, target: '5000-8000', title: '快狸机场评测：套餐结构、流量费用与长期使用建议' },
  { slug: 'jilianyun', url: '/reviews/jilianyun/', category: 'review', minChars: 2400, target: '2500-4000', title: '极连云机场评测：入门套餐、使用成本与续费注意事项' },
  { slug: 'guangnianti', url: '/reviews/guangnianti/', category: 'review', minChars: 2400, target: '2500-4000', title: '光年梯机场评测：流量额度、套餐价格与适用需求' },
  { slug: 'dalaoyun', url: '/reviews/dalaoyun/', category: 'review', minChars: 2400, target: '2500-4000', title: '大佬云机场评测：入门费用与购买前需要确认的条件' },
  { slug: 'guangsuyun', url: '/reviews/guangsuyun/', category: 'review', minChars: 2400, target: '2500-4000', title: '光速云机场评测：月付和一次性流量包如何选择' },
  { slug: 'muguangjiasu', url: '/reviews/muguangjiasu/', category: 'review', minChars: 2400, target: '2500-4000', title: '暮光加速评测：基础套餐、使用成本与长期选择建议' },
  // C. Plan & Purchase Decisions (4)
  { slug: 'monthly-vs-yearly', url: '/knowledge/monthly-vs-yearly/', category: 'decision', minChars: 2800, target: '3000-4500', title: '机场月付和年付怎么选？一年使用成本与付款风险分析' },
  { slug: 'unlimited-time-plans', url: '/knowledge/unlimited-time-plans/', category: 'decision', minChars: 2800, target: '3000-4500', title: '不限时机场靠谱吗？一次性流量包的有效期和使用限制' },
  { slug: 'cheap-airport-worth-it', url: '/knowledge/cheap-airport-worth-it/', category: 'decision', minChars: 2800, target: '3000-4500', title: '便宜机场值得买吗？低价套餐的费用与使用条件分析' },
  { slug: 'traffic-100-200-500gb', url: '/knowledge/traffic-100-200-500gb/', category: 'decision', minChars: 2800, target: '3000-4500', title: '每月100GB、200GB、500GB流量分别适合什么用户' },
  // D. Network Knowledge (6)
  { slug: 'veteran-airport-stability', url: '/knowledge/veteran-airport-stability/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: '老牌机场一定更稳定吗？运营时间与网络质量之间的关系' },
  { slug: 'iepl-iplc-relay-direct', url: '/knowledge/iepl-iplc-relay-direct/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: 'IEPL、IPLC、中转与直连线路有什么区别' },
  { slug: 'hk-jp-sg-us-nodes', url: '/knowledge/hk-jp-sg-us-nodes/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: '香港、日本、新加坡和美国节点怎么选' },
  { slug: 'traffic-multiplier-guide', url: '/knowledge/traffic-multiplier-guide/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: '机场流量倍率是什么意思？1倍、2倍和低倍率如何计算' },
  { slug: 'ai-tools-network-requirements', url: '/knowledge/ai-tools-network-requirements/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: 'ChatGPT、Claude和Gemini对网络环境有哪些要求' },
  { slug: 'streaming-network-guide', url: '/knowledge/streaming-network-guide/', category: 'knowledge', minChars: 2100, target: '2200-3500', title: 'Netflix、YouTube和Disney+网络使用条件与常见限制' },
  // E. Client Tutorials (5)
  { slug: 'clash-verge-rev', url: '/clients/clash-verge-rev/', category: 'client', minChars: 2300, target: '2500-4000', title: 'Clash Verge Rev使用教程：订阅导入、节点选择与配置更新' },
  { slug: 'shadowrocket-iphone', url: '/clients/shadowrocket-iphone/', category: 'client', minChars: 2300, target: '2500-4000', title: 'Shadowrocket使用教程：iPhone机场订阅与节点管理' },
  { slug: 'android-clients', url: '/clients/android-clients/', category: 'client', minChars: 2300, target: '2500-4000', title: 'Android机场客户端选择、订阅导入与常见设置' },
  { slug: 'mihomo-vs-clash', url: '/clients/mihomo-vs-clash/', category: 'client', minChars: 2300, target: '2500-4000', title: 'Mihomo与Clash客户端有什么区别' },
  { slug: 'system-proxy-rule-tun', url: '/clients/system-proxy-rule-tun/', category: 'client', minChars: 2300, target: '2500-4000', title: '系统代理、规则模式与TUN模式应该如何选择' },
  // F. Troubleshooting & Service Status (6)
  { slug: 'service-status', url: '/service-status/', category: 'troubleshooting', minChars: 3300, target: '3500-5000', title: '机场突然打不开就是跑路了吗？服务异常识别与自查指南' },
  { slug: 'nodes-all-timeout', url: '/troubleshooting/nodes-all-timeout/', category: 'troubleshooting', minChars: 1900, target: '2000-3500', title: '机场节点全部超时怎么办？从本地网络到订阅逐步排查' },
  { slug: 'hotspot-works-wifi-fails', url: '/troubleshooting/hotspot-works-wifi-fails/', category: 'troubleshooting', minChars: 1900, target: '2000-3500', title: '手机热点可以使用，家庭宽带却无法连接机场怎么办' },
  { slug: 'evening-peak-slowdown', url: '/troubleshooting/evening-peak-slowdown/', category: 'troubleshooting', minChars: 1900, target: '2000-3500', title: '晚高峰机场速度变慢怎么办？移动、电信、联通排查思路' },
  { slug: 'clash-subscription-update-failed', url: '/troubleshooting/clash-subscription-update-failed/', category: 'troubleshooting', minChars: 1900, target: '2000-3500', title: 'Clash订阅更新失败、配置导入失败与订阅失效如何处理' },
  { slug: 'connected-but-cannot-open-sites', url: '/troubleshooting/connected-but-cannot-open-sites/', category: 'troubleshooting', minChars: 1900, target: '2000-3500', title: '节点连接正常却无法访问海外网站或AI工具怎么办' },
];

const FORBIDDEN_FRONTEND_PHRASES = [
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  '商业合作排序',
  '一级专题',
  '二级专题',
  'SEO支柱',
  '关键词矩阵',
  '内部核验',
  '资料待补充',
  '百分之百不跑路',
  '永远不会跑路',
  '零风险机场',
  '永远不会断线',
  '保证退款',
  '永久解锁全部平台',
];

function stripMarkdownForChineseCount(raw) {
  let s = raw;
  // strip frontmatter
  s = s.replace(/^---[\s\S]*?---/, '');
  // strip fenced code blocks
  s = s.replace(/```[\s\S]*?```/g, '');
  // strip inline code
  s = s.replace(/`[^`]*`/g, '');
  // strip markdown links URL part, keep anchor text
  s = s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // strip bare URLs
  s = s.replace(/https?:\/\/\S+/g, '');
  // strip HTML tags & JSX components
  s = s.replace(/<[^>]+>/g, '');
  return s;
}

function countEffectiveChinese(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function findContentFile(slug) {
  const contentRoot = path.resolve(process.cwd(), 'src/content');
  if (!fs.existsSync(contentRoot)) return null;
  const exts = ['.md', '.mdx'];
  const dirs = fs.readdirSync(contentRoot, { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const dir of dirs) {
    for (const ext of exts) {
      const candidate = path.join(contentRoot, dir.name, `${slug}${ext}`);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

function extractRenderedArticleChinese(html) {
  const match = html.match(/<article[^>]*data-article-body[^>]*>([\s\S]*?)<\/article>/i);
  if (!match) return 0;
  let body = match[1];
  // Remove scripts, styles, nav, toc, common CTA boxes marked data-exclude-wordcount
  body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
  body = body.replace(/<style[\s\S]*?<\/style>/gi, '');
  body = body.replace(/<aside[\s\S]*?<\/aside>/gi, '');
  body = body.replace(/<div[^>]*data-exclude-wordcount[^>]*>[\s\S]*?<\/div>/gi, '');
  body = body.replace(/<section[^>]*data-exclude-wordcount[^>]*>[\s\S]*?<\/section>/gi, '');
  body = body.replace(/<pre[\s\S]*?<\/pre>/gi, '');
  body = body.replace(/<code[\s\S]*?<\/code>/gi, '');
  body = body.replace(/<[^>]+>/g, '');
  return countEffectiveChinese(body);
}

const distDir = process.argv.includes('--prod') ? 'dist-prod' : 'dist';
const checkRendered = fs.existsSync(path.resolve(process.cwd(), distDir));

let rows = [];
let failures = [];
let forbiddenHits = [];

for (const spec of REQUIRED_ARTICLES) {
  const filePath = findContentFile(spec.slug);
  if (!filePath) {
    rows.push({ ...spec, exists: false, sourceChars: 0, renderedChars: 0, status: 'MISSING' });
    failures.push(`MISSING: ${spec.slug} (${spec.url})`);
    continue;
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  const bodyOnly = stripMarkdownForChineseCount(raw);
  const sourceChars = countEffectiveChinese(bodyOnly);

  let renderedChars = 0;
  if (checkRendered) {
    const htmlPath = path.join(process.cwd(), distDir, spec.url.replace(/^\//, ''), 'index.html');
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf-8');
      renderedChars = extractRenderedArticleChinese(html);
    }
  }

  for (const phrase of FORBIDDEN_FRONTEND_PHRASES) {
    if (bodyOnly.includes(phrase)) {
      forbiddenHits.push({ slug: spec.slug, phrase });
    }
  }

  const ok = sourceChars >= spec.minChars;
  if (!ok) {
    failures.push(`SHORT: ${spec.slug} has ${sourceChars} chars (min ${spec.minChars})`);
  }
  rows.push({ ...spec, exists: true, sourceChars, renderedChars, status: ok ? 'PASS' : 'SHORT' });
}

// Category summary
const categories = ['pillar', 'review', 'decision', 'knowledge', 'client', 'troubleshooting'];
console.log('\n=== 不跑路 32 篇文章有效汉字审核报告 ===\n');
console.log(`审核模式: ${checkRendered ? `源文件 + 渲染HTML (${distDir})` : '仅源文件'}`);
console.log('类别\t篇数\t达标\t最小\t平均\t最大');
for (const cat of categories) {
  const list = rows.filter((r) => r.category === cat);
  const vals = list.map((r) => r.sourceChars);
  const min = vals.length ? Math.min(...vals) : 0;
  const max = vals.length ? Math.max(...vals) : 0;
  const avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  const pass = list.filter((r) => r.status === 'PASS').length;
  console.log(`${cat}\t${list.length}\t${pass}\t${min}\t${avg}\t${max}`);
}

console.log('\n逐篇明细:');
for (const r of rows) {
  const rend = checkRendered ? ` | rendered=${r.renderedChars}` : '';
  console.log(`[${r.status}] ${r.category.padEnd(15)} ${r.slug.padEnd(32)} src=${String(r.sourceChars).padStart(5)} (min ${r.minChars})${rend}`);
}

if (forbiddenHits.length > 0) {
  console.log('\n[!] 检测到前台禁止词:');
  for (const hit of forbiddenHits) {
    console.log(`  - ${hit.slug}: "${hit.phrase}"`);
  }
}

fs.mkdirSync(path.resolve(process.cwd(), 'internal'), { recursive: true });
fs.writeFileSync(
  path.resolve(process.cwd(), 'internal/content-audit-report.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), distDir: checkRendered ? distDir : null, rows, forbiddenHits, failures }, null, 2)
);

console.log(`\n总计: ${rows.filter((r) => r.status === 'PASS').length}/${REQUIRED_ARTICLES.length} 达标, 禁止词命中 ${forbiddenHits.length} 处。`);
if (failures.length > 0 || forbiddenHits.length > 0) {
  process.exitCode = 1;
}
