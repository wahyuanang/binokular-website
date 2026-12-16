import {useLocale} from 'next-intl';

const labelId: Record<string, string> = {Technology: 'Teknologi'};

const artworkBySlug: Record<string, {label: string; gradient: string}> = {
  'freelance-editor': {label: 'Editorial', gradient: 'linear-gradient(140deg,#cf665b,#784943)'},
  programmer: {label: 'Technology', gradient: 'linear-gradient(140deg,#ce685d,#78504c)'},
  'marketing-consultant': {label: 'Marketing', gradient: 'linear-gradient(140deg,#d0796b,#74504c)'},
};

export function CareerRoleArtwork({slug, className = ''}: {slug: string; className?: string}) {
  const locale = useLocale();
  const artwork = artworkBySlug[slug] ?? artworkBySlug['freelance-editor'];
  const label = locale === 'id' ? labelId[artwork.label] ?? artwork.label : artwork.label;

  return (
    <div className={`relative block aspect-[2.1/1] w-full shrink-0 overflow-hidden rounded-[15px] p-3 ${className}`} role="img" aria-label={locale === 'id' ? `Sampul posisi ${label}` : `${label} role cover`} style={{backgroundImage: `linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px),${artwork.gradient}`, backgroundSize: '56px 56px,56px 56px,cover'}}>
      <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary">{label}</span>
    </div>
  );
}
