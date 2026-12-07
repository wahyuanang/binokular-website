'use client';

import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';

type InsightArticleTocProps = {
  sections: ReadonlyArray<{id: string; title: string}>;
};

export function InsightArticleToc({sections}: InsightArticleTocProps) {
  const t = useTranslations('insight');
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationLine = window.innerHeight * 0.3;
        const lastSection = sections.at(-1);
        if (lastSection && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          setActiveId(lastSection.id);
          return;
        }

        const current = [...sections].reverse().find(({id}) => {
          const element = document.getElementById(id);
          return element && element.getBoundingClientRect().top <= activationLine;
        });
        setActiveId(current?.id ?? sections[0]?.id ?? '');
      });
    }

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, {passive: true});
    window.addEventListener('resize', updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [sections]);

  return (
    <nav aria-label={t('inThisArticle')} className="rounded-[22px] border border-palette-grey-light bg-white p-5 sm:p-6">
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-wide text-content-faint">{t('inThisArticle')}</p>
      <ol className="space-y-1">
        {sections.map(({id, title}) => {
          const active = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? 'location' : undefined}
                onClick={() => setActiveId(id)}
                className={`block border-l-2 py-2 pl-3 text-sm transition-colors ${active ? 'border-primary font-semibold text-primary' : 'border-[#eee] text-content hover:border-primary/50 hover:text-primary'}`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
