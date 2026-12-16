import {ArrowRight} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate} from '@/lib/locale';
import {Link} from '@/i18n/navigation';

type ArticleCardProps = {
  article: {
    category: string;
    date: string;
    readTime: string;
    title: string;
    description: string;
  };
  index: number;
  href: string;
};

const cardGradients = [
  'linear-gradient(140deg,#cf665b,#784943)',
  'linear-gradient(140deg,#ce685d,#78504c)',
  'linear-gradient(140deg,#d0796b,#74504c)',
];

export function InsightArticleCard({article, index, href}: ArticleCardProps) {
  const t = useTranslations('insight');
  const locale = useLocale();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-palette-grey-light bg-white p-3 shadow-sm">
      <Link href={href} aria-label={article.title} className="relative block aspect-[2.1/1] w-full shrink-0 overflow-hidden rounded-[15px] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" style={{backgroundImage: `linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px),${cardGradients[index % cardGradients.length]}`, backgroundSize: '56px 56px,56px 56px,cover'}}>
        <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary">{article.category}</span>
      </Link>
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-xs text-content-subtle">{formatDate(article.date, locale)}<span className="px-2">·</span>{article.readTime}</p>
        <h3 className="mt-3 font-heading text-lg font-semibold leading-6 text-palette-grey-normal"><Link href={href} className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{article.title}</Link></h3>
        <p className="mb-5 mt-3 text-sm leading-5 text-content">{article.description}</p>
        <div className="mt-auto flex items-center justify-between border-t border-palette-grey-light pt-4 text-xs">
          <span className="text-primary">{t('analysisBy')}</span>
          <Link href={href} aria-label={t('readArticle', {title: article.title})} className="inline-flex items-center gap-1 font-semibold text-palette-grey-normal">{t('read')} <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
