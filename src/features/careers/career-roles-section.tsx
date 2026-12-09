import {ArrowRight, MapPin} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {careerRoles, type CareerContent} from '@/data/careers';
import {CareerRoleArtwork} from './career-role-artwork';

/** A compact grid of open roles, with each role represented by cover artwork. */
export function CareerRolesSection({content}: {content: CareerContent}) {
  return (
    <section id="open-positions" className="scroll-mt-20 pb-16 pt-10 sm:pb-24 sm:pt-14">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full border border-line-strong px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary">{content.positionsEyebrow}</span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{content.positionsTitle}</h2>
          </div>
          <p className="text-sm text-content-muted">{careerRoles.length} {content.positions}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {careerRoles.map((role) => (
            <Link key={role.slug} href={`/about-us/career/${role.slug}`} className="group overflow-hidden rounded-[24px] border border-palette-grey-light bg-white transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <CareerRoleArtwork slug={role.slug} />
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-xl font-semibold text-content-strong sm:text-2xl">{role.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-content-muted">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {content.filters[role.workMode]} · {role.location}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-palette-grey-light pt-4">
                  <span className="rounded-full bg-palette-red-light px-3 py-1 text-xs font-semibold text-primary">{content.filters[role.contract]}</span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">{content.viewDetails}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
