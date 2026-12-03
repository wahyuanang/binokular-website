import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from './container';
import {LanguageSwitcher} from './language-switcher';
import {NavbarFrame} from './navbar-frame';
import {NavbarMenu} from './navbar-menu';

const navItems = [
  {key: 'home', href: '/', children: []},
  {key: 'solutions', href: '/solutions', children: [['News Monitoring', '/solutions/news-monitoring'], ['Social Media Monitoring', '/solutions/social-media-monitoring'], ['Digital Research', '/solutions/digital-research']]},
  {key: 'product', href: '/product', children: [['Bino Premium', '/product'], ['Newstensity', '/product/newstensity'], ['Socindex', '/product/socindex'], ['Jangkara', '/product/jangkara']]},
  {key: 'insight', href: '/insight', children: [['Analysis', '/insight/analysis'], ['Press Release', '/insight/press-release']]},
  {key: 'about', href: '/about-us', children: [['About Us', '/about-us'], ['Client', '/about-us/client'], ['Career', '/about-us/career']]},
] as const;

export async function Navbar() {
  const t = await getTranslations('navigation');

  return (
    <NavbarFrame>
      <Container>
        <div className="grid h-[72px] grid-cols-[auto_1fr_auto_auto] items-center gap-3 lg:h-[88px] lg:grid-cols-[auto_1fr_auto] lg:gap-5">
          <Link href="/" aria-label="Binokular home" className="inline-flex w-fit shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><Image src="/images/home/binokular-logo.png" alt="Binokular" width={446} height={89} priority className="h-9 w-auto sm:h-10" /></Link>
          <div className="col-start-3 row-start-1 lg:col-start-2 lg:row-start-1"><NavbarMenu navigationLabel={t('mainNavigation')} items={navItems.map(({key, href, children}) => ({key, href, label: t(key), children: children.map(([label, childHref]) => ({label, href: childHref}))}))} /></div>
          <div className="col-start-4 row-start-1 flex shrink-0 items-center justify-self-end gap-2 sm:gap-4 lg:col-start-3"><LanguageSwitcher /><Link href="/trial-submission" className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-primary px-3 text-xs font-semibold text-white transition-colors hover:bg-primary-hover sm:px-5 sm:text-sm"><span className="hidden sm:inline">{t('contactUs')}</span><span className="sm:hidden">{t('contact')}</span><ArrowRight className="size-4" aria-hidden="true" /></Link></div>
        </div>
      </Container>
    </NavbarFrame>
  );
}
