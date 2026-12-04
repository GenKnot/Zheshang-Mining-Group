import type { Metadata } from 'next';
import { HTML_LANG, LANGS, MAIL, TEL, type Lang } from './content';
import { about, projects, team, ui } from './site';

/** 正式域名：站点地图、规范链接和分享卡片都以它为准 */
export const SITE_URL = 'https://www.zsktgroup.com';

/** 所有需要被搜索引擎收录的路径（不含语言前缀） */
export const PATHS = ['', '/about', '/projects', '/summit', '/contact', ...projects.map((p) => `/projects/${p.slug}`)];

/** 公司的各种叫法：别人可能用其中任何一个来搜索（中文简称、全称、英文名、缩写、域名） */
export const ALIASES = [
  '浙商矿业',
  '浙商矿投',
  '浙商矿业集团',
  '浙商矿投集团',
  '浙商矿业集团有限公司',
  '浙商礦業',
  '浙商礦投',
  '浙商礦業集團有限公司',
  'ZSMI',
  'ZSKT',
  'ZSKT Group',
  'zsktgroup',
  'ZS Mining Investment',
  'ZS Mining',
  'Zheshang Mining',
  'Zheshang Mining Investment',
  'Zheshang Mining Group',
  'Zheshang Mining Investment Group Co., Ltd.',
];

export function orgJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ui[lang].brand,
    legalName: ui[lang].legalName,
    alternateName: ALIASES,
    url: `${SITE_URL}/${lang}`,
    logo: `${SITE_URL}/logo-zsmi.webp`,
    email: MAIL,
    telephone: TEL,
    address: [
      { '@type': 'PostalAddress', addressLocality: 'Hangzhou', addressRegion: 'Zhejiang', addressCountry: 'CN' },
      { '@type': 'PostalAddress', addressLocality: 'Hong Kong', addressCountry: 'HK' },
    ],
  };
}

/** 网站本身的名称信息：让搜索结果里显示品牌名而不是域名 */
export function siteJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ui[lang].brand,
    alternateName: ALIASES,
    url: `${SITE_URL}/${lang}`,
    inLanguage: HTML_LANG[lang],
  };
}

/** 管理团队成员的姓名（关于页的标题、描述和结构化数据共用） */
export function teamNames(lang: Lang) {
  return [about[lang].ceoName, ...team(lang).members.map((m) => m.name)];
}

/** 管理团队：每位成员一条人物信息，注明职务和所属公司，方便按姓名搜索时关联到本站 */
export function peopleJsonLd(lang: Lang) {
  const org = { '@type': 'Organization', name: ui[lang].brand, url: `${SITE_URL}/${lang}` };
  const person = (name: string, jobTitle: string, image: string, description: string) => ({
    '@type': 'Person',
    name,
    jobTitle,
    description,
    image: `${SITE_URL}${image}`,
    worksFor: org,
    url: `${SITE_URL}/${lang}/about`,
  });
  const a = about[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person(a.ceoName, a.ceoTitle, '/team/ceo-portrait.jpg', a.ceoBio[0]),
      ...team(lang).members.map((m) => person(m.name, m.title, m.photos[0], m.sections[0].p[0])),
    ],
  };
}

export const ALL_LANGS = LANGS;

/** 项目详情只有这三种语言的正文；其余语言的详情页显示英文，搜索引擎应以英文页为准 */
export const PROJECT_LANGS: Lang[] = ['zh-cn', 'zh-hk', 'en'];

/** 默认的分享封面 */
export const SHARE_IMAGE = '/og.jpg';

/**
 * 一个页面的全套搜索与分享信息：标题、描述、规范链接、各语言版本的对应关系（含默认语言）、分享卡片。
 * langs：这个页面有独立内容的语言；当前语言不在其中时，规范链接指向英文版，避免被当成重复内容。
 */
export function pageMeta(
  l: Lang,
  path: string,
  title: string,
  description: string,
  opts: { image?: string; type?: 'website' | 'article'; langs?: Lang[] } = {},
): Metadata {
  const langs = opts.langs ?? LANGS;
  const canon = langs.includes(l) ? l : 'en';
  const image = opts.image ?? SHARE_IMAGE;
  return {
    title,
    description,
    keywords: ALIASES,
    openGraph: {
      title,
      description,
      type: opts.type ?? 'website',
      locale: HTML_LANG[l],
      siteName: ui[l].brand,
      url: `/${canon}${path}`,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    alternates: {
      canonical: `/${canon}${path}`,
      languages: { ...Object.fromEntries(langs.map((x) => [HTML_LANG[x], `/${x}${path}`])), 'x-default': `/en${path}` },
    },
  };
}
