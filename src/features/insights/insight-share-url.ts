export type ShareNetwork = 'WhatsApp' | 'LinkedIn' | 'X' | 'Facebook' | 'Email';

/** Opens the share target for the current page. Client-only: reads `window.location`. */
export function openShareWindow(network: ShareNetwork, title: string) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(title);
  const destinations: Record<ShareNetwork, string> = {
    WhatsApp: `https://wa.me/?text=${text}%20${url}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    X: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    Email: `mailto:?subject=${text}&body=${url}`,
  };
  if (network === 'Email') window.open(destinations[network], '_self');
  else window.open(destinations[network], '_blank', 'noopener,noreferrer');
}
