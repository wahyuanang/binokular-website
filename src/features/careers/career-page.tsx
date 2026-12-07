import {getCareerContent} from '@/data/careers';
import {CareerHero} from './career-hero';
import {CareerOpenApplicationSection} from './career-open-application-section';
import {CareerRolesSection} from './career-roles-section';

export function CareerPage({locale}: {locale: string}) {
  const content = getCareerContent(locale);

  return (
    <>
      <CareerHero content={content} />
      <CareerRolesSection content={content} />
      <CareerOpenApplicationSection content={content} />
    </>
  );
}
