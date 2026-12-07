import {ArrowRight, BriefcaseBusiness, Building2, FileText, Layers3, Users, Wrench} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {careerRoles, type CareerContent} from '@/data/careers';

const previewIcons = [FileText, Layers3] as const;
const moreRoleIcons = [BriefcaseBusiness, Users, Building2, Wrench] as const;

export function CareerHero({content}: {content: CareerContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-24 lg:min-h-[690px] lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_45%,rgba(179,34,42,.11),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{backgroundImage: 'linear-gradient(rgba(179,34,42,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(179,34,42,.07) 1px,transparent 1px)', backgroundSize: '80px 80px'}} />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <div>
          <span className="inline-flex rounded-full border border-[#d9d5d6] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary">{content.eyebrow}</span>
          <h1 className="mt-7 font-heading text-5xl font-semibold tracking-tight text-heading sm:text-6xl lg:text-7xl">{content.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-content sm:text-xl">{content.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild size="xl"><a href="#open-positions">{content.seeRoles} <ArrowRight aria-hidden="true" /></a></Button>
            <a href="#open-application" className="inline-flex items-center gap-2 text-sm font-semibold text-[#211f22] hover:text-primary">{content.openApplication} <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#bd242e] via-[#941e27] to-[#54171d] p-6 text-white shadow-xl sm:p-8 lg:p-10" style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(115deg,#bd242e,#54171d)', backgroundSize: '72px 72px,72px 72px,cover'}}>
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-palette-grey-normal px-4 py-2 text-xs font-semibold sm:text-sm"><span className="size-2 rounded-full bg-[#34c759]" />{content.nowHiring} · {careerRoles.length} {content.openRoles}</div>
          <div className="relative z-10 mt-8 space-y-3">
            {careerRoles.slice(0, 2).map((role, index) => {
              const Icon = previewIcons[index];
              return (
                <Link key={role.slug} href={`/about-us/career/${role.slug}`} className="group flex items-center gap-4 rounded-[20px] bg-white p-4 text-[#211f22] shadow-sm transition-transform hover:-translate-y-0.5 sm:p-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-palette-red-light text-primary"><Icon className="size-6" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><strong className="block truncate font-heading text-base font-semibold sm:text-lg">{role.title}</strong><span className="mt-1 block text-sm text-content-muted">{role.workMode} · {role.location}</span></span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-palette-red-light text-primary transition-colors group-hover:bg-primary group-hover:text-white"><ArrowRight className="size-5" aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
          <a href="#open-positions" className="relative z-10 mt-4 flex items-center gap-4 rounded-[20px] border border-white/25 bg-white/10 p-4 transition-colors hover:bg-white/15 sm:p-5">
            <span className="flex -space-x-3">
              {moreRoleIcons.map((Icon, index) => <span key={index} className="grid size-11 place-items-center rounded-full border-2 border-[#a5222b] bg-white text-primary"><Icon className="size-4" aria-hidden="true" /></span>)}
              <span className="grid size-11 place-items-center rounded-full border-2 border-[#a5222b] bg-palette-grey-normal text-xs font-bold">+{Math.max(careerRoles.length - 2, 0)}</span>
            </span>
            <span><strong className="block font-heading text-base sm:text-lg">{content.moreRoles}</strong><span className="mt-1 block text-sm text-white/65">{content.moreRolesSummary}</span></span>
          </a>
        </div>
      </Container>
    </section>
  );
}
