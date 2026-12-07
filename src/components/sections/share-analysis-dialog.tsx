'use client';

import {useState} from 'react';
import {Facebook, Link2, Linkedin, Mail, Share2, X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';

type ShareAnalysisDialogProps = {
  title: string;
  description: string;
  category: string;
  date: string;
  mentions: string;
  articlePath: string;
  locale?: string;
  triggerLabel?: string;
};

const networks = [
  {name: 'WhatsApp', icon: 'whatsapp'},
  {name: 'LinkedIn', icon: 'linkedin'},
  {name: 'X', icon: 'x'},
  {name: 'Facebook', icon: 'facebook'},
  {name: 'Email', icon: 'email'},
] as const;

export function ShareAnalysisDialog({
  title,
  description,
  category,
  date,
  mentions,
  articlePath,
  locale = 'en',
  triggerLabel = 'Share',
}: ShareAnalysisDialogProps) {
  const id = locale === 'id';
  const [copied, setCopied] = useState(false);
  const displayUrl = `binokular.net${articlePath}`;

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(id ? 'Salin tautan ini:' : 'Copy this link:', url);
    }
  }

  function share(network: (typeof networks)[number]['name']) {
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const destinations: Record<typeof network, string> = {
      WhatsApp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      X: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    };
    if (network === 'Email') window.open(destinations[network], '_self');
    else window.open(destinations[network], '_blank', 'noopener,noreferrer');
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline-primary" className="shrink-0">
          <Share2 aria-hidden="true" /> {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        overlayClassName="bg-[#171517]/95"
        className="max-h-[calc(100dvh-1.5rem)] max-w-[680px] gap-0 overflow-hidden rounded-[24px] border-0 bg-white p-4 text-[#171619] shadow-2xl sm:rounded-[28px] sm:p-6 [&>button:last-child]:right-5 [&>button:last-child]:top-5 [&>button:last-child]:grid [&>button:last-child]:size-12 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-[#f5f5f6] [&>button:last-child]:opacity-100 [&>button:last-child>svg]:size-5 sm:[&>button:last-child]:right-8 sm:[&>button:last-child]:top-8"
      >
        <DialogHeader className="mb-4 pr-12 text-left sm:mb-5">
          <DialogTitle className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            {id ? 'Bagikan analisis ini' : 'Share this analysis'}
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-hidden rounded-[22px] border border-[#e7e7e8] bg-white sm:rounded-[28px]">
          <div className="relative h-[190px] overflow-hidden bg-[#211719] px-5 py-4 text-white sm:h-[220px] sm:px-7 sm:py-5">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px),radial-gradient(ellipse_at_100%_80%,#7d2229,transparent_60%)] bg-[size:56px_56px,56px_56px,cover]" />
            <div className="relative z-10 flex items-center gap-2 text-sm font-semibold sm:text-base">
              <span className="tracking-tight">binokular</span>
              <span className="text-xs font-normal text-primary">media monitoring</span>
            </div>
            <span className="relative mt-3 inline-flex max-w-[55%] truncate rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              {category}
            </span>
            <h3 className="relative mt-2 line-clamp-2 max-w-[58%] font-heading text-base font-semibold leading-tight sm:max-w-[62%] sm:text-2xl">
              {title}
            </h3>
            <p className="relative mt-2 text-[9px] text-white/65">binokular.net/insight <span className="px-1">·</span> {date}</p>

            <div className="absolute right-3 top-[18%] z-10 w-[36%] rounded-xl bg-white p-2.5 text-[#29272a] shadow-lg sm:right-6 sm:w-[32%] sm:p-3">
              <p className="text-[9px] font-semibold sm:text-xs">Public sentiment · 7 days</p>
              <div className="mt-2 space-y-1.5">
                {[['Negative', '62%', 'w-[62%]', 'bg-primary'], ['Neutral', '27%', 'w-[27%]', 'bg-[#88898d]'], ['Positive', '11%', 'w-[11%]', 'bg-[#e8b6bb]']].map(([label, value, width, color]) => (
                  <div key={label} className="grid grid-cols-[40px_1fr_24px] items-center gap-1.5 text-[8px] sm:grid-cols-[48px_1fr_26px] sm:text-[9px]">
                    <span className="text-[#68666a]">{label}</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-[#f4dfe1]"><i className={`block h-full rounded-full ${width} ${color}`} /></span>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute bottom-[12%] right-[6%] z-10 rounded-xl bg-white px-3 py-2 text-[#29272a] shadow-lg sm:right-[7%] sm:px-4 sm:py-2.5">
              <p className="text-[8px] text-[#858388] sm:text-[9px]">Total mentions</p>
              <strong className="mt-0.5 block text-base leading-none sm:text-xl">{mentions}</strong>
              <span className="mt-1 block text-[8px] font-semibold text-primary sm:text-[9px]">▲ 212% vs last week</span>
            </div>
            
          </div>
          <div className="border-t-[3px] border-primary bg-[#f7f7f8] px-4 py-3 sm:px-5 sm:py-4">
            <p className="text-[9px] font-medium uppercase tracking-wide text-[#8b898c]">BINOKULAR.NET</p>
            <p className="mt-1 line-clamp-1 font-heading text-sm font-semibold sm:text-base">{title}</p>
            <p className="mt-1 line-clamp-1 text-xs leading-5 text-[#69676b]">{description}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#69676b]">{id ? 'Bagikan ke' : 'Share to'}</p>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {networks.map(({name, icon}) => (
            <button key={name} type="button" onClick={() => share(name)} className="group flex min-w-0 flex-col items-center gap-1 text-[10px] text-[#373539]">
              <span className="grid size-9 place-items-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-hover sm:size-10">
                {icon === 'whatsapp' ? <WhatsAppIcon className="size-4" /> : icon === 'linkedin' ? <Linkedin className="size-4" /> : icon === 'x' ? <X className="size-4" /> : icon === 'facebook' ? <Facebook className="size-4 fill-current" /> : <Mail className="size-4" />}
              </span>
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <div className="flex h-10 min-w-0 flex-1 items-center rounded-xl border border-[#e3e3e5] bg-[#f7f7f8] px-3 text-xs text-[#757378]">
            <Link2 className="mr-2 size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{displayUrl}</span>
          </div>
          <Button onClick={copyLink} className="h-10 shrink-0 px-3 text-xs sm:px-4">
            <Link2 aria-hidden="true" /> {copied ? (id ? 'Tersalin!' : 'Copied!') : (id ? 'Salin' : 'Copy link')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

