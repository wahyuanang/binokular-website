'use client';

import {useEffect, useState} from 'react';

type InsightArticleTocProps = {
  sections: ReadonlyArray<{id: string; title: string}>;
  locale: string;
};

export function InsightArticleToc({sections, locale}: InsightArticleTocProps) {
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
    <nav aria-label={locale === 'id' ? 'Daftar isi artikel' : 'In this article'} className="rounded-[22px] border border-[#e6e6e7] bg-white p-5 sm:p-6">
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-wide text-[#999]">{locale === 'id' ? 'Dalam artikel ini' : 'In this article'}</p>
      <ol className="space-y-1">
        {sections.map(({id, title}) => {
          const active = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? 'location' : undefined}
                onClick={() => setActiveId(id)}
                className={`block border-l-2 py-2 pl-3 text-sm transition-colors ${active ? 'border-primary font-semibold text-primary' : 'border-[#eee] text-[#666] hover:border-primary/50 hover:text-primary'}`}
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
