import {socialMediaMonitoring} from '@/data/solutions/social-media-monitoring';
import {getSolutionContent, SolutionAudience, SolutionContact, SolutionHero, SolutionProcess, SolutionProducts, SolutionWhy} from './solution-detail-page';

export function SocialMediaMonitoringPage() {
  const content = getSolutionContent(socialMediaMonitoring);
  return <div className="overflow-hidden pb-20">
    <SolutionHero solution={socialMediaMonitoring} content={content} />
    <SolutionProcess solution={socialMediaMonitoring} content={content} />
    <SolutionWhy content={content} />
    <SolutionAudience content={content} />
    <SolutionProducts solution={socialMediaMonitoring} content={content} />
    <SolutionContact solution={socialMediaMonitoring} content={content} />
  </div>;
}
