import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {LanguageSwitcher} from './language-switcher';
import {NavbarFrame} from './navbar-frame';
import {NavbarMenu} from './navbar-menu';
import {mainNavigation} from '@/data/navigation';

export async function Navbar() {
  const t = await getTranslations('navigation');

  return (
    <NavbarFrame>
      <Container>
        <div className="grid h-[72px] grid-cols-[auto_1fr_auto_auto] items-center gap-2 sm:gap-3 lg:h-[88px] lg:grid-cols-[auto_1fr_auto] lg:gap-5">
          <Link href="/" aria-label={t('homeLink')} className="inline-flex w-fit shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><Image src="/images/logos/binokular-logo.webp" alt="Binokular" width={446} height={89} priority className="h-9 w-auto sm:h-10" /></Link>
          <div className="col-start-4 row-start-1 justify-self-end lg:col-start-2 lg:justify-self-stretch"><NavbarMenu homeLabel={t('homeLink')} navigationLabel={t('mainNavigation')} items={mainNavigation.map(({key, href, children}) => ({key, href, label: t(key), children: children.map((child) => ({href: child.href, label: t(`submenu.${child.key}`)}))}))} /></div>
          <div className="col-start-3 row-start-1 flex shrink-0 items-center justify-self-end gap-1 sm:gap-3 lg:col-start-3 lg:gap-4"><LanguageSwitcher /><Button asChild className="px-3 text-xs font-semibold sm:px-5 sm:text-sm"><Link href="/trial-submission"><span className="hidden sm:inline">{t('contactUs')}</span><span className="sm:hidden">{t('contact')}</span><ArrowRight className="size-4" aria-hidden="true" /></Link></Button></div>
        </div>
      </Container>
    </NavbarFrame>
  );
}
