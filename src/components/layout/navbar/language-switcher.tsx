'use client';

import {ChevronDown, Languages} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from '@/components/ui/dropdown-menu';
import {Button} from '@/components/ui/button';
import {startPageTransition} from '@/components/layout/page-transition-loader';
import type {Locale} from '@/types';

/** Language names are shown in their own language, so they are not translated. */
const languages: ReadonlyArray<{locale: Locale; label: string}> = [
  {locale: 'id', label: 'Bahasa Indonesia'},
  {locale: 'en', label: 'English'},
];

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const router = useRouter();

  const changeLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    startPageTransition();
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={t('chooseLanguage')} className="gap-1 px-2 text-primary">
          <Languages className="size-[18px]" aria-hidden="true" />
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40 rounded-xl bg-white p-1.5 shadow-lg">
        {languages.map((language) => (
          <DropdownMenuItem key={language.locale} onSelect={() => changeLocale(language.locale)} className="cursor-pointer rounded-lg px-3 py-2.5">
            {language.label}{language.locale === locale ? ' ✓' : ''}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
