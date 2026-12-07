import Image from 'next/image';
import {Container} from '@/components/layout/container';
import {clientLogos, type ClientPageContent} from '@/data/clients';


export function ClientLogosSection({content}: {content: ClientPageContent}) {
  return (
    <section className="bg-white pb-16 sm:pb-24">
      <Container>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {clientLogos.map((client) => <div key={client.name} className="flex h-28 items-center justify-center rounded-[20px] border border-palette-grey-light bg-white px-6 py-5 sm:h-32"><Image src={client.image} alt={client.name} width={180} height={72} className="max-h-12 w-full object-contain grayscale opacity-70 transition-opacity hover:opacity-100" /></div>)}
        </div>
        <p className="mt-5 text-sm text-content-faint">{content.moreClients}</p>
      </Container>
    </section>
  );
}
