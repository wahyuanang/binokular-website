import {getAboutContent} from '@/data/about';
import {AboutCtaSection} from './about-cta-section';
import {AboutHero} from './about-hero';
import {AboutLeadershipSection} from './about-leadership-section';
import {AboutDocumentationSection} from './about-documentation-section';
import {AboutProductsSection} from './about-products-section';
import {AboutStorySection} from './about-story-section';

export function AboutPage({locale}: {locale: string}) {
  const content = getAboutContent(locale);

  return (
    <>
      <AboutHero content={content} />
      <AboutStorySection content={content} />
      <AboutProductsSection content={content} />
      <AboutLeadershipSection content={content} />
      <AboutDocumentationSection content={content} />
      <AboutCtaSection content={content} />
    </>
  );
}
