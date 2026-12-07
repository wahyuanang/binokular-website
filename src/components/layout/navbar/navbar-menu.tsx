"use client";

import { useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

type NavItem = { key: string; href: string; label: string; children: readonly { label: string; href: string }[] };

export function NavbarMenu({ items, navigationLabel }: { items: readonly NavItem[]; navigationLabel: string }) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const pathname = usePathname();
  const isCurrentPath = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav aria-label={navigationLabel} className="hidden items-center justify-center gap-5 lg:flex xl:gap-7">
        {items.map((item) => item.children.length ? (
          <div key={item.key} className="relative" onMouseEnter={() => setOpenItem(item.key)} onMouseLeave={() => setOpenItem(null)} onFocus={() => setOpenItem(item.key)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenItem(null); }}>
            <button type="button" aria-expanded={openItem === item.key} aria-haspopup="true" data-active={isCurrentPath(item.href)} onClick={() => setOpenItem(openItem === item.key ? null : item.key)} onKeyDown={(event) => { if (event.key === 'Escape') setOpenItem(null); }} className={`flex items-center gap-1.5 py-3 text-sm font-semibold transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${isCurrentPath(item.href) ? 'text-primary' : 'text-palette-grey-normal'}`}>
              {item.label}<ChevronDown className={`size-3.5 transition-transform ${openItem === item.key ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {openItem === item.key && <div className="absolute left-0 top-full z-40 min-w-56 rounded-2xl border border-black/10 bg-white p-2 shadow-xl" role="menu">
              {item.children.map((child) => <Link key={child.label} href={child.href} role="menuitem" onClick={() => setOpenItem(null)} className="block rounded-xl px-4 py-3 text-sm font-medium text-palette-grey-normal transition-colors hover:bg-primary/5 hover:text-primary">{child.label}</Link>)}
            </div>}
          </div>
        ) : <Link key={item.key} href={item.href} aria-current={isCurrentPath(item.href) ? 'page' : undefined} className={`py-3 text-sm font-semibold transition-colors hover:text-primary ${isCurrentPath(item.href) ? 'text-primary' : 'text-palette-grey-normal'}`}>{item.label}</Link>)}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <button type="button" aria-label={navigationLabel} className="grid size-10 place-items-center rounded-[10px] border border-palette-grey-light text-palette-grey-normal hover:bg-surface-muted lg:hidden"><Menu className="size-5" aria-hidden="true" /></button>
        </SheetTrigger>
        <SheetContent className="w-[min(88vw,360px)] border-l-0 bg-white px-6 pt-12">
          <SheetHeader className="mb-6 text-left"><SheetTitle className="font-heading text-xl">{navigationLabel}</SheetTitle></SheetHeader>
          <nav aria-label={navigationLabel} className="flex flex-col gap-1">
            {items.map((item) => <div key={item.key} className="border-b border-[#eee] py-2">
              <SheetClose asChild><Link href={item.href} aria-current={isCurrentPath(item.href) ? 'page' : undefined} className={`block py-2 text-base font-semibold ${isCurrentPath(item.href) ? 'text-primary' : 'text-palette-grey-normal'}`}>{item.label}</Link></SheetClose>
              {item.children.length > 0 && <div className="ml-3 flex flex-col border-l border-primary/20 pl-3">{item.children.map((child) => <SheetClose asChild key={child.label}><Link href={child.href} aria-current={pathname === child.href ? 'page' : undefined} className={`py-2 text-sm hover:text-primary ${pathname === child.href ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>{child.label}</Link></SheetClose>)}</div>}
            </div>)}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
