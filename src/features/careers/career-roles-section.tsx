'use client';

import {useMemo, useState} from 'react';
import {ArrowRight, BriefcaseBusiness, Clock3, MapPin, Search} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Input} from '@/components/ui/input';
import {careerRoles, type CareerContent, type CareerRole} from '@/data/careers';

type CareerFilter = 'all' | CareerRole['workMode'] | CareerRole['contract'];

const filterOrder: CareerFilter[] = ['all', 'Remote', 'Hybrid', 'On-site', 'Freelance', 'Full-time'];

const counts = Object.fromEntries(filterOrder.map((filter) => [
  filter,
  filter === 'all' ? careerRoles.length : careerRoles.filter((role) => role.workMode === filter || role.contract === filter).length,
])) as Record<CareerFilter, number>;

/** Searchable, filterable list of open roles. */
export function CareerRolesSection({content}: {content: CareerContent}) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CareerFilter>('all');

  const filteredRoles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return careerRoles.filter((role) => {
      const matchesFilter = activeFilter === 'all' || role.workMode === activeFilter || role.contract === activeFilter;
      const searchable = `${role.title} ${role.department} ${role.location} ${role.workMode} ${role.contract}`.toLocaleLowerCase();
      return matchesFilter && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeFilter, query]);

  return (
    <section id="open-positions" className="scroll-mt-20 pb-16 pt-10 sm:pb-24 sm:pt-16">
      <Container>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div><span className="inline-flex rounded-full border border-line-strong px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary">{content.positionsEyebrow}</span><h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{content.positionsTitle}</h2></div>
          <label className="block w-full lg:max-w-[420px]"><span className="mb-2 block text-sm font-medium">{content.searchLabel}</span><span className="relative block"><Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-content-faint" aria-hidden="true" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={content.searchPlaceholder} className="h-14 rounded-2xl border-line-strong pl-12 text-base shadow-sm" /></span></label>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2" role="group" aria-label={content.positionsTitle}>
          {filterOrder.map((filter) => {
            const active = activeFilter === filter;
            return <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={active} className={`inline-flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 text-sm font-medium transition-colors ${active ? 'border-primary bg-primary text-white' : 'border-palette-grey-light bg-white text-content-strong hover:border-primary/40'}`}><span>{content.filters[filter]}</span><span className={`rounded-full px-2 py-0.5 text-xs ${active ? 'bg-white/20 text-white' : 'bg-surface-muted text-content-muted'}`}>{counts[filter]}</span></button>;
          })}
        </div>

        <div className="mt-7 space-y-4">
          {filteredRoles.map((role) => (
            <Link key={role.slug} href={`/about-us/career/${role.slug}`} className="group flex flex-col gap-5 rounded-[22px] border border-palette-grey-light bg-white p-5 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-7">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-palette-red-light text-primary"><BriefcaseBusiness className="size-7" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1"><strong className="block font-heading text-2xl font-semibold sm:text-3xl">{role.title}</strong><span className="mt-3 flex flex-wrap items-center gap-2 text-sm text-content-muted"><span className="rounded-full border border-primary px-4 py-1 text-primary">{content.filters[role.workMode]}</span><span className="rounded-full border border-primary px-4 py-1 text-primary">{content.filters[role.contract]}</span><span className="inline-flex items-center gap-2 px-1"><MapPin className="size-4" aria-hidden="true" />{role.location}</span></span></span>
              <span className="flex shrink-0 flex-col gap-2 sm:items-end"><span className="inline-flex items-center gap-2 text-sm text-content-faint"><Clock3 className="size-4" aria-hidden="true" />{content.posted} {role.posted}</span><span className="inline-flex items-center gap-2 font-semibold text-content-strong group-hover:text-primary">{content.viewDetails} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></span>
            </Link>
          ))}
          {filteredRoles.length === 0 && <p className="rounded-[22px] border border-dashed border-line-strong px-6 py-12 text-center text-sm text-content-muted">{content.noResults}</p>}
        </div>

        <p className="mt-6 text-sm text-content-faint">{content.showing} {filteredRoles.length} {content.positions}</p>
      </Container>
    </section>
  );
}
