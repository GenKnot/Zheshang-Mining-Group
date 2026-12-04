import type { Metadata } from 'next';
import { pageMeta, peopleJsonLd, teamNames } from '../../../lib/seo';
import Site from '../../../components/Site';
import { HTML_LANG, LANGS, type Lang } from '../../../lib/content';
import { about, ui } from '../../../lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const l = lang as Lang;
  if (!LANGS.includes(l)) return {};
  // 标题和描述里带上管理团队成员的姓名，按姓名搜索时能匹配到这一页
  const names = teamNames(l).join(l.startsWith('zh') ? '、' : ', ');
  return pageMeta(l, '/about', `${about[l].title} · ${names} | ${ui[l].brand}`, `${about[l].lead} ${names}`);
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleJsonLd(lang as Lang)) }} />
      <Site initial={lang as Lang} page="about" />
    </>
  );
}
