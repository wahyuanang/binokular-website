"use client";

import { useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import Image from 'next/image';
import { Link, usePathname } from '@/i18n/navigation';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

type NavItem = { key: string; href: string; label: string; children: readonly { label: string; href: string }[] };

export function NavbarMenu({ items, navigationLabel, homeLabel }: { items: readonly NavItem[]; navigationLabel: string; homeLabel: string }) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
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

      <Sheet onOpenChange={(open) => { if (open) setMobileOpen(items.find((item) => item.children.length > 0 && (isCurrentPath(item.href) || item.children.some((child) => pathname === child.href)))?.key ?? null); }}>
        <SheetTrigger asChild>
          <button type="button" aria-label={navigationLabel} className="grid size-10 place-items-center rounded-[10px] border border-palette-grey-light text-palette-grey-normal hover:bg-surface-muted lg:hidden"><Menu className="size-5" aria-hidden="true" /></button>
        </SheetTrigger>
        <SheetContent className="w-[min(88vw,380px)] overflow-y-auto overscroll-contain border-l-0 bg-white px-4 pb-10 pt-4 sm:px-6">
          <SheetHeader className="mb-6 flex h-10 flex-row items-center px-3 text-left">
            <SheetTitle className="sr-only">{navigationLabel}</SheetTitle>
            <SheetClose asChild><Link href="/" aria-label={homeLabel} className="inline-flex"><Image src="/images/logos/binokular-logo.webp" alt="Binokular" width={446} height={89} className="h-9 w-auto" /></Link></SheetClose>
          </SheetHeader>
          <nav aria-label={navigationLabel} className="flex flex-col gap-1">
            {items.map((item) => {
              const active = isCurrentPath(item.href);
              if (!item.children.length) {
                return <SheetClose asChild key={item.key}><Link href={item.href} aria-current={active ? 'page' : undefined} className={`flex items-center rounded-xl px-3 py-3.5 text-[17px] font-semibold transition-colors ${active ? 'bg-primary/8 text-primary' : 'text-palette-grey-normal hover:bg-surface-muted'}`}>{item.label}</Link></SheetClose>;
              }
              const expanded = mobileOpen === item.key;
              return <div key={item.key}>
                <button type="button" aria-expanded={expanded} aria-controls={`mobile-nav-${item.key}`} onClick={() => setMobileOpen(expanded ? null : item.key)} className={`flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-left text-[17px] font-semibold transition-colors ${active ? 'text-primary' : 'text-palette-grey-normal'} ${expanded ? 'bg-surface-muted' : 'hover:bg-surface-muted'}`}>
                  {item.label}<ChevronDown className={`size-5 text-palette-grey-normal transition-transform duration-300 ${expanded ? 'rotate-180 text-primary' : ''}`} aria-hidden="true" />
                </button>
                <div id={`mobile-nav-${item.key}`} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} inert={!expanded}>
                  <div className="overflow-hidden">
                    <div className="mb-2 ml-5 mt-1 flex flex-col border-l-2 border-primary/20 pl-3">{item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return <SheetClose asChild key={child.label}><Link href={child.href} aria-current={childActive ? 'page' : undefined} className={`rounded-lg px-3 py-2.5 text-[15px] transition-colors ${childActive ? 'bg-primary/8 font-semibold text-primary' : 'text-muted-foreground hover:bg-surface-muted hover:text-primary'}`}>{child.label}</Link></SheetClose>;
                    })}</div>
                  </div>
                </div>
              </div>;
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
