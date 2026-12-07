/**
 * Copy for pages whose final design is not implemented yet (rendered with PageScaffold).
 * Replace each entry with real page data/components when the page is built.
 */
export type PlaceholderPage = {
  metaTitle: string;
  eyebrow: string;
  title: string;
  description: string;
};

export const placeholderPages = {
  about: {
    metaTitle: 'About Us | Binokular',
    eyebrow: 'About Binokular',
    title: 'Understand the conversation. Move with clarity.',
    description: "The company overview page is ready for Binokular's story, mission, and team information.",
  },
  clients: {
    metaTitle: 'Clients | Binokular',
    eyebrow: 'Our Clients',
    title: 'Trusted by teams across industries',
    description: 'A dedicated space for client stories, testimonials, and the organizations working with Binokular.',
  },
  careers: {
    metaTitle: 'Careers | Binokular',
    eyebrow: 'Careers',
    title: 'Build clearer perspectives with us',
    description: 'The careers page is ready for open roles, team culture, and candidate information.',
  },
  insight: {
    metaTitle: 'Insight | Binokular',
    eyebrow: 'Insight',
    title: 'Ideas and perspectives for better decisions',
    description: 'The insight listing page is ready for analysis articles, press releases, and editorial content.',
  },
  trial: {
    metaTitle: 'Request a Trial | Binokular',
    eyebrow: 'Request a Trial',
    title: 'See Binokular in action',
    description: 'The trial submission page is ready for the request form and trial follow-up details.',
  },
} satisfies Record<string, PlaceholderPage>;
