import type {Locale} from '@/types';
import type {Solution, SolutionContent, SolutionSlug, SolutionsOverviewContent} from '@/types/solution';
import {digitalResearch} from './digital-research';
import {newsMonitoring} from './news-monitoring';
import {solutionsOverview} from './overview';
import {socialMediaMonitoring} from './social-media-monitoring';

export {defaultSolutionDetails, solutionHeroElements} from './shared-content';

export const solutions: Record<SolutionSlug, Solution> = {
  'news-monitoring': newsMonitoring,
  'social-media-monitoring': socialMediaMonitoring,
  'digital-research': digitalResearch,
};

export const solutionSlugs = Object.keys(solutions) as SolutionSlug[];

export function getSolution(slug: string): Solution | undefined {
  return solutions[slug as SolutionSlug];
}

/** Content for the requested locale, falling back to English. */
export function getSolutionContent(solution: Solution, locale: string): SolutionContent {
  return solution.content[locale as Locale] ?? solution.content.en;
}

/** `/solutions` overview text for the requested locale, falling back to English. */
export function getSolutionsOverview(locale: string): SolutionsOverviewContent {
  return solutionsOverview[locale as Locale] ?? solutionsOverview.en;
}
