import { blogPosts } from '@/data/blog';
import { projects } from '@/data/projects';
import { workProjects } from '@/data/workProjects';
import { claudeSkills } from '@/data/claude-skills';
import { chainDefs, symbolToChains } from '@/app/ai-supply-chain-us/shared';
import { getAllBookChapters } from '@/lib/book';

type Labels = { en: string; zh: string };
type SiteLink = { href: string; label: Labels };
type SiteSection = {
  id: string;
  label: Labels;
  links: SiteLink[];
  more?: { label: Labels; links: SiteLink[] }[];
};

function link(href: string, en: string, zh = en): SiteLink {
  return { href, label: { en, zh } };
}

// This is an allowlist of canonical public pages. Do not discover routes by
// scanning the filesystem: authoring pages, aliases, embeds and APIs stay out.
export function getSiteMapSections(): SiteSection[] {
  const symbols = [...new Set([
    'XLK', 'XLC', 'XLY', 'XLF', 'XLI', 'XLB', 'XLE', 'XLV', 'XLP', 'XLU', 'XLRE',
    ...Object.keys(symbolToChains),
  ])].sort();

  return [
    {
      id: 'writing',
      label: { en: 'Writing & reading', zh: '写作与阅读' },
      links: [
        link('/blog', 'Journal', '日志'),
        link('/book', 'Beyond the Average Answer', '在平均答案之外'),
        link('/readings', 'Readings', '阅读'),
        link('/readings/bookmarks', 'Bookmarks', '收藏'),
      ],
      more: [
        { label: { en: 'Journal posts', zh: '日志文章' }, links: blogPosts.map(({ slug, title }) => link(`/blog/${slug}`, title)) },
        { label: { en: 'Book chapters', zh: '书籍章节' }, links: getAllBookChapters().map(({ slug, number, title }) => link(`/book/${slug}`, `${number} · ${title}`)) },
      ],
    },
    {
      id: 'projects',
      label: { en: 'Work & projects', zh: '工作与项目' },
      links: [
        link('/work', 'Work', '工作'),
        link('/portfolio', 'Portfolio', '作品集'),
      ],
      more: [
        { label: { en: 'Projects', zh: '个人项目' }, links: projects.map(({ slug, title }) => link(`/project/${slug}`, title)) },
        { label: { en: 'Work case studies', zh: '工作案例' }, links: workProjects.map(({ slug, name }) => link(`/work/${slug}`, name)) },
      ],
    },
    {
      id: 'study',
      label: { en: 'Learn & tools', zh: '学习与工具' },
      links: [
        link('/learn', 'Academy', '学园'),
        link('/learn/investing', 'Investing', '投资学园'),
        link('/learn/options', 'Options · 中文', '期权 · 中文'),
        link('/learn/options/en', 'Options · English', '期权 · English'),
        link('/learn/arbitrage', 'Arbitrage', '套利学园'),
      ],
      more: [{ label: { en: 'Claude Skills', zh: 'Claude 技能' }, links: claudeSkills.map(({ name }) => link(`/skills/${name}`, `/${name}`)) }],
    },
    {
      id: 'research',
      label: { en: 'Research & markets', zh: '研究与市场' },
      links: [
        link('/research/dui-dashboard', 'DUI dashboard', 'DUI 仪表盘'),
        link('/work/arti-benchmark', 'ARTi Benchmark'),
        link('/work/sector-rotation', 'Sector rotation', '板块轮动'),
        link('/work/sector-rotation/screener', 'Stock screener', '选股器'),
        link('/ai-supply-chain-us', 'US AI supply chain', '美股 AI 产业链'),
      ],
      more: [
        {
          label: { en: 'ARTi Benchmark details', zh: 'ARTi Benchmark 详情' },
          links: [
            link('/work/arti-benchmark/architecture', 'Architecture', '架构'),
            link('/work/arti-benchmark/dataset', 'Dataset', '数据集'),
            link('/work/arti-benchmark/leaderboard', 'Leaderboard', '排行榜'),
            link('/work/arti-benchmark/scoring', 'Scoring', '评分'),
          ],
        },
        { label: { en: 'AI supply chain segments', zh: 'AI 产业链分组' }, links: chainDefs.map(({ slug, title }) => link(`/ai-supply-chain-us/${slug}`, title)) },
        { label: { en: 'Sectors & tickers', zh: '板块与代码' }, links: symbols.map(symbol => link(`/work/sector-rotation/${symbol}`, symbol)) },
      ],
    },
    {
      id: 'site',
      label: { en: 'About this site', zh: '关于网站' },
      links: [
        link('/', 'Home', '首页'),
        link('/contact', 'Contact', '联系'),
        link('/partner-links', 'Partner links', '合作链接'),
      ],
    },
  ];
}

export function getPublicSitePaths(): string[] {
  return [...new Set([
    '/sitemap',
    ...getSiteMapSections().flatMap(({ links, more }) =>
      [...links, ...(more ?? []).flatMap(group => group.links)].map(({ href }) => href),
    ),
  ])];
}
