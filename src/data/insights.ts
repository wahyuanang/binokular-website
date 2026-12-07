/** Insight categories. The slug is used in `/insight/<slug>`. */
export const insightCategories = [
  {slug: 'analysis', title: 'Analysis'},
  {slug: 'press-release', title: 'Press Release'},
] as const;

export type InsightCategory = (typeof insightCategories)[number];

export function getInsightCategory(slug: string): InsightCategory | undefined {
  return insightCategories.find((category) => category.slug === slug);
}

/** Placeholder copy for the category page until the real design is built. */
export const insightCategoryPlaceholder = {
  eyebrow: 'Insight',
  description: (title: string) => `The ${title.toLowerCase()} detail template is ready for article content and publishing metadata.`,
};
