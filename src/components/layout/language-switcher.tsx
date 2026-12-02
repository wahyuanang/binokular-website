'use client';

import {ChevronDown, Languages} from 'lucide-react';
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from '@/components/ui/dropdown-menu';
import {Button} from '@/components/ui/button';
import type {Locale} from '@/types';

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const changeLocale = (nextLocale: Locale) => router.replace(pathname, {locale: nextLocale});

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={locale === 'en' ? 'Choose language, current language English' : 'Pilih bahasa, bahasa saat ini Indonesia'} className="gap-1 px-2 text-primary">
          <Languages className="size-[18px]" aria-hidden="true" />
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40 rounded-xl bg-white p-1.5 shadow-lg">
        <DropdownMenuItem onSelect={() => changeLocale('id')} className="cursor-pointer rounded-lg px-3 py-2.5">Bahasa Indonesia{locale === 'id' ? ' ✓' : ''}</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => changeLocale('en')} className="cursor-pointer rounded-lg px-3 py-2.5">English{locale === 'en' ? ' ✓' : ''}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
