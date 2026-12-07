'use client';

import {useState} from 'react';
import {Facebook, Link2, Linkedin, X} from 'lucide-react';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';

const networks = [
  {name: 'WhatsApp', key: 'whatsapp'},
  {name: 'LinkedIn', key: 'linkedin'},
  {name: 'X', key: 'x'},
  {name: 'Facebook', key: 'facebook'},
] as const;

export function InsightShareLinks({title, locale, vertical = false}: {title: string; locale: string; vertical?: boolean}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(locale === 'id' ? 'Salin tautan ini:' : 'Copy this link:', window.location.href);
    }
  }

  function share(network: (typeof networks)[number]['name']) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    const destinations: Record<typeof network, string> = {
      WhatsApp: `https://wa.me/?text=${text}%20${url}`,
      LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      X: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };
    window.open(destinations[network], '_blank', 'noopener,noreferrer');
  }

  const buttonClass = `grid shrink-0 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${vertical ? 'size-11' : 'size-10'}`;

  return (
    <div role="group" className={`flex items-center ${vertical ? 'flex-col gap-2' : 'flex-row gap-2'}`} aria-label={locale === 'id' ? 'Bagikan artikel' : 'Share article'}>
      <button type="button" onClick={copyLink} className={buttonClass} aria-label={copied ? (locale === 'id' ? 'Tautan tersalin' : 'Link copied') : (locale === 'id' ? 'Salin tautan' : 'Copy link')} title={copied ? (locale === 'id' ? 'Tersalin' : 'Copied') : (locale === 'id' ? 'Salin tautan' : 'Copy link')}>
        <Link2 className="size-4" aria-hidden="true" />
      </button>
      {networks.map(({name, key}) => <button key={key} type="button" onClick={() => share(name)} className={buttonClass} aria-label={`${locale === 'id' ? 'Bagikan ke' : 'Share on'} ${name}`} title={`${locale === 'id' ? 'Bagikan ke' : 'Share on'} ${name}`}>
        {key === 'whatsapp' ? <WhatsAppIcon className="size-4" /> : key === 'linkedin' ? <Linkedin className="size-4" aria-hidden="true" /> : key === 'x' ? <X className="size-4" aria-hidden="true" /> : <Facebook className="size-4 fill-current" aria-hidden="true" />}
      </button>)}
    </div>
  );
}
