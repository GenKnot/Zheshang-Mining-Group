import type { Lang } from './content';
import projectData from './data/projects.json';
import siteData from './data/site.json';

// 文案源文件是 lib/data/*.src.json；改完简体后运行 scripts/hant.py 生成带繁体的 *.json

export type Ui = {
  brand: string;
  brandSub: string;
  legalName: string;
  metaTitle: string;
  metaDesc: string;
  nav: { about: string; business: string; projects: string; summit: string; contact: string };
};
export type Home = {
  heroEyebrow: string;
  heroTitle: string[];
  heroSub: string;
  cta1: string;
  cta2: string;
  aboutTitle: string;
  aboutBody: string;
  aboutMore: string;
  bizLabel: string;
  biz: { t: string; d: string }[];
  projLabel: string;
  projTitle: string;
  projIntro: string;
  projAll: string;
  regLabel: string;
  regTitle: string;
  regions: string[][];
  sumLabel: string;
  sumTitle: string;
  sumBody: string;
  sumMore: string;
};
export type ProjText = {
  title: string;
  intro: string;
  all: string;
  facts: string;
  highlights: string;
  gallery: string;
  videos: string;
  list: string;
  region: string;
  mineral: string;
  area: string;
  stage: string;
  coop: string;
  view: string;
  back: string;
  inquire: string;
  inquireBody: string;
  enNotice: string;
};
export type Summit = {
  title: string;
  lead: string;
  status: string;
  formatsLabel: string;
  formats: string[][];
  whoLabel: string;
  who: string[];
  cta: string;
  goalsLabel: string;
  goalsTitle: string;
  goals: string[];
  fieldsLabel: string;
  fieldsTitle: string;
  fields: string[];
};
export type About = {
  title: string;
  lead: string;
  sections: { h: string; p: string[] }[];
  deptLabel: string;
  depts: string[][];
  ceoLabel: string;
  ceoName: string;
  ceoTitle: string;
  ceoBio: string[];
};

export const ui = siteData.ui as Record<Lang, Ui>;
export const home = siteData.home as Record<Lang, Home>;
export const projText = siteData.proj as Record<Lang, ProjText>;
export const summit = siteData.summit as Record<Lang, Summit>;
export const about = siteData.about as Record<Lang, About>;

/** 项目详情只有简体、繁体、英文三个版本，其余语言显示英文 */
export type PLang = 'zh-cn' | 'zh-hk' | 'en';
export const projLang = (l: Lang): PLang => (l === 'zh-cn' || l === 'zh-hk' ? l : 'en');

export type ProjectBody = {
  name: string;
  country: string;
  mineral: string;
  area: string;
  stage: string;
  coop: string;
  summary: string;
  facts: string[][];
  highlights: string[];
  table?: { head: string[]; rows: string[][] };
  sections: { h: string; p: string[] }[];
};
export type Project = {
  slug: string;
  region: string;
  symbols: string[];
  images: number;
  /** 现场视频的数量（没有就不写）。文件为 v01.mp4、v02.mp4…，同名 .jpg 是封面 */
  videos?: number;
  /** 简要项目：只公开国家、地区、矿种、矿权和合作方式，没有面积和详细资料 */
  brief?: boolean;
  /** 只有一张封面图，不进入地球巡游和首页精选 */
  coverOnly?: boolean;
  coord: number[];
  t: Record<PLang, ProjectBody>;
};

export const projects = projectData.projects as unknown as Project[];
/** 有现场照片的项目：首页、地球巡览和地球上的文字标签只用这些，其余在项目库的列表里 */
export const featured = projects.filter((p) => p.images > 0 && !p.coverOnly);
export const regions = projectData.regions as Record<string, Record<PLang, string>>;
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectImage = (p: Project, n: number) => `/projects/${p.slug}/${String(n).padStart(2, '0')}.jpg`;
export const projectVideo = (p: Project, n: number) => `/projects/${p.slug}/v${String(n).padStart(2, '0')}`;

/* ---------- 团队成员与活动动态：目前只有简中、繁中、英文三种，其余语言显示英文 ---------- */
export type Member = { name: string; title: string; photos: string[]; sections: { h: string; p: string[] }[] };
export type Team = { label: string; members: Member[] };
export type NewsItem = {
  date: string;
  place: string;
  title: string;
  lead: string;
  cover: string;
  facts: { k: string; v: string }[];
  blocks: { h: string; p: string[] }[];
  photos: { src: string; cap: string }[];
};
export type News = { label: string; items: NewsItem[] };
const teamData = (siteData as unknown as { team: Record<string, Team> }).team;
const newsData = (siteData as unknown as { news: Record<string, News> }).news;
/** 这两块内容实际使用的语言 */
export const extraLang = (l: Lang) => (l in teamData ? l : 'en');
export const team = (l: Lang) => teamData[extraLang(l)];
export const news = (l: Lang) => newsData[extraLang(l)];

/** 现有矿业资产：统计数字、按矿种的明细表和一条在评估项目的说明 */
export type Assets = {
  label: string;
  title: string;
  lead: string;
  stats: string[][];
  head: string[];
  rows: string[][];
  total: string[];
  noteTitle: string;
  note: string;
};
const assetsData = (siteData as unknown as { assets: Record<string, Assets> }).assets;
export const assets = (l: Lang) => assetsData[extraLang(l)];

/** 核心竞争力、联营开发职责与全流程服务、合作伙伴价值、合作邀请 */
export type Plan = {
  strengthsLabel: string;
  strengths: string[][];
  jointLabel: string;
  jointTitle: string;
  jointLead: string;
  rolesTitle: string;
  roles: string[][];
  stepsTitle: string;
  steps: string[];
  valueLabel: string;
  value: string[][];
  inviteTitle: string;
  invite: string[];
};
const planData = (siteData as unknown as { plan: Record<string, Plan> }).plan;
export const plan = (l: Lang) => planData[extraLang(l)];
