import {digitalResearch} from '@/data/solutions/digital-research';
import {getSolutionContent, SolutionAudience, SolutionContact, SolutionHero, SolutionProcess, SolutionProducts, SolutionWhy} from './solution-detail-page';

export function DigitalResearchPage() {
  const content = getSolutionContent(digitalResearch);
  return <div className="overflow-hidden pb-20">
    <SolutionHero solution={digitalResearch} content={content} />
    <SolutionProcess solution={digitalResearch} content={content} />
    <SolutionWhy content={content} />
    <SolutionAudience content={content} />
    <SolutionProducts solution={digitalResearch} content={content} />
    <SolutionContact solution={digitalResearch} content={content} />
  </div>;
}
