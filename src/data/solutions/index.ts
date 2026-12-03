import {digitalResearch} from './digital-research';
import {newsMonitoring} from './news-monitoring';
import {socialMediaMonitoring} from './social-media-monitoring';

export {solutionsOverview} from './overview';
export {solutionContent, solutionHeroElements} from './shared-content';
export type {SolutionContent, SolutionPageData, SolutionProduct} from '@/types/solution';

export const solutionPages = {
  'news-monitoring': newsMonitoring,
  'social-media-monitoring': socialMediaMonitoring,
  'digital-research': digitalResearch,
} as const;

export type SolutionSlug = keyof typeof solutionPages;
export type Solution = (typeof solutionPages)[SolutionSlug];
