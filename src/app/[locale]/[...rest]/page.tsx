import {notFound} from 'next/navigation';

/** Catches unknown paths under a locale so they render `[locale]/not-found.tsx` with navbar and footer. */
export default function CatchAllPage() {
  notFound();
}
