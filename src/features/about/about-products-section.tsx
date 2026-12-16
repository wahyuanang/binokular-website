import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {useLocale} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {getAboutProducts} from '@/data/about';
import type {AboutContent} from '@/data/about';


export function AboutProductsSection({content}: {content: AboutContent}) {
  const aboutProducts = getAboutProducts(useLocale());
  return (
    <section className="pb-16 pt-4 sm:pb-24">
      <Container>
        <div className="grid gap-5 md:grid-cols-2 md:items-end">
          <div><span className="inline-flex rounded-full border border-line-strong px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">{content.productsEyebrow}</span><h2 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{content.productsTitle}</h2></div>
          <p className="max-w-xl text-lg leading-7 text-content-muted md:justify-self-end">{content.productsDescription}</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {aboutProducts.map((product) => (
            <article key={product.slug} className="overflow-hidden rounded-[22px] border border-palette-grey-light bg-white transition-shadow hover:shadow-lg">
              <Link href={`/product/${product.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <div className="relative h-40 overflow-hidden bg-surface-muted" style={{backgroundImage: product.gradient}}>
                  <Image src={product.visual} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/90 to-transparent" />
                </div>
                <div className="p-5">
                  <span className="inline-flex rounded-full border border-[#e4e1e2] bg-white px-3 py-1 text-sm font-semibold text-primary">{product.name}</span>
                  <p className="mt-3 min-h-10 text-sm leading-5 text-content-muted">{product.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">{content.exploreProduct} {product.name} <ArrowRight className="size-4" aria-hidden="true" /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
