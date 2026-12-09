'use client';

import {Facebook, Link2, X} from 'lucide-react';
import {ThreadsIcon} from '@/components/icons/threads-icon';
import {useTranslations} from 'next-intl';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';
import {useCopyToClipboard} from '@/hooks/use-copy-to-clipboard';
import {openShareWindow, type ShareNetwork} from './insight-share-url';

const networks: ReadonlyArray<{name: Exclude<ShareNetwork, 'Email'>; icon: React.ReactNode}> = [
  {name: 'WhatsApp', icon: <WhatsAppIcon className="size-4" />},
  {name: 'Threads', icon: <ThreadsIcon className="size-4" />},
  {name: 'X', icon: <X className="size-4" aria-hidden="true" />},
  {name: 'Facebook', icon: <Facebook className="size-4 fill-current" aria-hidden="true" />},
];

export function InsightShareLinks({title, vertical = false}: {title: string; vertical?: boolean}) {
  const t = useTranslations('insight');
  const {copied, copy} = useCopyToClipboard({fallbackPrompt: t('copyPrompt'), resetMs: 1800});
  const buttonClass = `grid shrink-0 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${vertical ? 'size-11' : 'size-10'}`;

  return (
    <div role="group" className={`flex items-center gap-2 ${vertical ? 'flex-col' : 'flex-row'}`} aria-label={t('shareArticle')}>
      <button type="button" onClick={() => copy(window.location.href)} className={buttonClass} aria-label={copied ? t('linkCopied') : t('copyLink')} title={copied ? t('copied') : t('copyLink')}>
        <Link2 className="size-4" aria-hidden="true" />
      </button>
      {networks.map(({name, icon}) => (
        <button key={name} type="button" onClick={() => openShareWindow(name, title)} className={buttonClass} aria-label={t('shareOn', {network: name})} title={t('shareOn', {network: name})}>
          {icon}
        </button>
      ))}
    </div>
  );
}
