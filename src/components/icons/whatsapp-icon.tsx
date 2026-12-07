import type {HTMLAttributes} from 'react';

export function WhatsAppIcon(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={`inline-block shrink-0 bg-current [mask-image:url('/images/elements/whatsapp.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] ${props.className ?? ''}`}
    >
    </span>
  );
}
