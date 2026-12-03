import {newsMonitoring} from '@/data/solutions/news-monitoring';
import {getSolutionContent, SolutionAudience, SolutionContact, SolutionHero, SolutionProcess, SolutionProducts, SolutionWhy} from './solution-detail-page';

export function NewsMonitoringPage() {
  const content = getSolutionContent(newsMonitoring);
  return <div className="overflow-hidden pb-20">
    <SolutionHero solution={newsMonitoring} content={content} />
    <SolutionProcess solution={newsMonitoring} content={content} />
    <SolutionWhy content={content} />
    <SolutionAudience content={content} />
    <SolutionProducts solution={newsMonitoring} content={content} />
    <SolutionContact solution={newsMonitoring} content={content} />
  </div>;
}
