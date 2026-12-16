import {ArrowRight, BriefcaseBusiness, Check, Clock3, FileText, Image as ImageIcon, MapPin, Users} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {careerRoles, getCareerContent, getCareerDetailCopy, type CareerContent, type CareerDetailCopy, type CareerRole, type CareerRoleDetails} from '@/data/careers';
import {formatDate} from '@/lib/locale';
import {CareerRoleShareButton} from './career-role-share-button';

function JobSummary({role, details, copy, listingCopy, locale}: {locale: string; role: CareerRole; details: CareerRoleDetails; copy: CareerDetailCopy; listingCopy: CareerContent}) {
  const items = [
    {label: copy.employment, value: listingCopy.filters[role.contract], Icon: BriefcaseBusiness},
    {label: copy.workType, value: listingCopy.filters[role.workMode], Icon: Users},
    {label: copy.location, value: role.location, Icon: MapPin},
    {label: copy.deadline, value: details.deadline, Icon: Clock3},
    {label: copy.posted, value: formatDate(role.posted, locale), Icon: FileText},
  ];

  return (
    <section className="rounded-[24px] border border-palette-grey-light bg-white p-5 sm:p-7">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-content-faint">{copy.jobSummary}</h2>
      <dl className="mt-5 space-y-5">
        {items.map(({label, value, Icon}) => <div key={label} className="flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-palette-red-light text-primary"><Icon className="size-5" aria-hidden="true" /></span><dt className="flex-1 text-sm text-content-muted">{label}</dt><dd className="text-right text-sm font-semibold text-content-strong sm:text-base">{value}</dd></div>)}
      </dl>
      <Button asChild size="xl" className="mt-7 w-full"><a href={`mailto:${details.applicationEmail}?subject=${encodeURIComponent(details.applicationSubject)}`}>{copy.applyEmail} <ArrowRight aria-hidden="true" /></a></Button>
    </section>
  );
}

function JobPoster({title, label}: {title: string; label: string}) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-content-strong">{title}</h2>
      <div role="img" aria-label={label} className="flex aspect-[4/3] items-center justify-center rounded-[22px] bg-[#f0f0f1] text-center text-content-faint">
        <span className="flex flex-col items-center gap-3"><ImageIcon className="size-8" strokeWidth={1.5} aria-hidden="true" /><span className="text-sm">{label}</span></span>
      </div>
    </section>
  );
}

export function CareerRoleDetailPage({role, details, locale}: {role: CareerRole; details: CareerRoleDetails; locale: string}) {
  const copy = getCareerDetailCopy(locale);
  const listingCopy = getCareerContent(locale);
  const otherRoles = careerRoles.filter((item) => item.slug !== role.slug);

  return (
    <>
      <section className="bg-surface-blush pb-12 pt-8 sm:pb-16 sm:pt-10">
        <Container>
          <nav aria-label={copy.breadcrumb} className="mb-8 flex items-center gap-3 text-sm text-content-faint"><Link href="/about-us/career" className="font-medium text-primary">{copy.career}</Link><span aria-hidden="true">›</span><span>{role.title}</span></nav>
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex min-w-0 items-start gap-5">
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary text-white sm:size-20"><BriefcaseBusiness className="size-8 sm:size-9" aria-hidden="true" /></span>
              <div className="min-w-0"><h1 className="font-heading text-4xl font-semibold tracking-tight text-heading sm:text-5xl lg:text-6xl">{role.title}</h1><div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-content-muted"><span className="rounded-full border border-primary px-4 py-1 text-primary">{listingCopy.filters[role.workMode]}</span><span className="rounded-full border border-primary px-4 py-1 text-primary">{listingCopy.filters[role.contract]}</span><span className="inline-flex items-center gap-2 px-2"><MapPin className="size-4" aria-hidden="true" />{role.location}</span><span className="inline-flex items-center gap-2 px-2"><Clock3 className="size-4" aria-hidden="true" />{copy.posted} {formatDate(role.posted, locale)}</span></div></div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3 xl:justify-end"><CareerRoleShareButton label={copy.share} copiedLabel={copy.copied} /><Button asChild size="xl"><a href="#how-to-apply">{copy.apply} <ArrowRight aria-hidden="true" /></a></Button></div>
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-10 sm:pb-24 sm:pt-16">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_390px] xl:gap-16">
            <div className="min-w-0 space-y-10">
              <section><h2 className="font-heading text-2xl font-semibold sm:text-3xl">{copy.about}</h2><p className="mt-4 text-lg leading-8 text-content sm:text-xl">{details.about}</p></section>
              <section><h2 className="font-heading text-2xl font-semibold sm:text-3xl">{copy.qualifications}</h2><ul className="mt-5 space-y-4">{details.qualifications.map((item) => <li key={item} className="flex gap-3 text-base leading-7 text-content sm:text-lg"><span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-palette-red-light text-primary"><Check className="size-4" aria-hidden="true" /></span>{item}</li>)}</ul></section>
              <section><h2 className="font-heading text-2xl font-semibold sm:text-3xl">{copy.workingHours}</h2><div className="mt-5 divide-y divide-palette-grey-light rounded-[22px] bg-surface-muted px-5 sm:px-7">{details.workingHours.map((hours) => <div key={hours.name} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between"><span><strong className="block text-base font-semibold">{hours.name}</strong><span className="mt-1 block text-sm text-content-muted">{hours.description}</span></span><strong className="text-base text-primary sm:text-right">{hours.time}</strong></div>)}</div></section>
              <section id="how-to-apply" className="scroll-mt-24 rounded-[24px] bg-palette-red-light p-6 sm:p-8"><h2 className="font-heading text-2xl font-semibold sm:text-3xl">{copy.howToApply}</h2><p className="mt-4 text-lg leading-7 text-content">{details.applicationInstruction}</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><a href={`mailto:${details.applicationEmail}`} className="flex items-center gap-3 rounded-2xl bg-white p-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-palette-red-light text-primary"><FileText className="size-5" aria-hidden="true" /></span><span className="min-w-0"><span className="block text-xs text-content-faint">{copy.email}</span><strong className="block truncate text-sm sm:text-base">{details.applicationEmail}</strong></span></a><div className="flex items-center gap-3 rounded-2xl bg-white p-4"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-palette-red-light text-primary"><FileText className="size-5" aria-hidden="true" /></span><span><span className="block text-xs text-content-faint">{copy.subject}</span><strong className="block text-sm sm:text-base">{details.applicationSubject}</strong></span></div></div><Button asChild size="xl" className="mt-5"><a href={`mailto:${details.applicationEmail}?subject=${encodeURIComponent(details.applicationSubject)}`}>{copy.applyEmail} <ArrowRight aria-hidden="true" /></a></Button></section>
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24"><JobSummary role={role} details={details} copy={copy} listingCopy={listingCopy} locale={locale} /><JobPoster title={copy.posterTitle} label={copy.poster} /></aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-14 sm:py-20"><Container><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 className="font-heading text-3xl font-semibold sm:text-4xl">{copy.otherRoles}</h2><Button asChild variant="link"><Link href="/about-us/career">{copy.seeAllRoles} <ArrowRight aria-hidden="true" /></Link></Button></div><div className="space-y-4">{otherRoles.map((item) => <Link key={item.slug} href={`/about-us/career/${item.slug}`} className="group flex flex-col gap-4 rounded-[22px] border border-palette-grey-light bg-white p-5 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-6"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-palette-red-light text-primary"><BriefcaseBusiness className="size-6" aria-hidden="true" /></span><span className="flex-1"><strong className="block font-heading text-xl font-semibold">{item.title}</strong><span className="mt-3 flex flex-wrap items-center gap-2 text-sm text-primary"><span className="rounded-full border border-primary px-3 py-1">{listingCopy.filters[item.workMode]}</span><span className="rounded-full border border-primary px-3 py-1">{listingCopy.filters[item.contract]}</span><span className="inline-flex items-center gap-1 px-1 text-content-muted"><MapPin className="size-4" aria-hidden="true" />{item.location}</span></span></span><span className="flex shrink-0 flex-col gap-2 sm:items-end"><span className="inline-flex items-center gap-2 text-sm text-content-faint"><Clock3 className="size-4" aria-hidden="true" />{copy.posted} {formatDate(item.posted, locale)}</span><span className="inline-flex items-center gap-2 font-semibold group-hover:text-primary">{copy.viewDetails} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></span></Link>)}</div></Container></section>
    </>
  );
}
