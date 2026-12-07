'use client';

import {Share2} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useCopyToClipboard} from '@/hooks/use-copy-to-clipboard';

export function CareerRoleShareButton({label, copiedLabel}: {label: string; copiedLabel: string}) {
  const {copied, copy} = useCopyToClipboard({fallbackPrompt: label, resetMs: 1800});

  async function share() {
    const shareData = {title: document.title, url: window.location.href};
    if (navigator.share) {
      try { await navigator.share(shareData); } catch { /* The user may dismiss the native share sheet. */ }
      return;
    }
    await copy(shareData.url);
  }

  return <Button variant="outline-primary" size="xl" onClick={share}><Share2 aria-hidden="true" />{copied ? copiedLabel : label}</Button>;
}
