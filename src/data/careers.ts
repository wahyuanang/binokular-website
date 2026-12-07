/** Open roles. The slug is used in `/about-us/career/<slug>`. */
export const careerRoles = [
  {slug: 'media-analyst', title: 'Media Analyst'},
  {slug: 'product-designer', title: 'Product Designer'},
  {slug: 'software-engineer', title: 'Software Engineer'},
] as const;

export type CareerRole = (typeof careerRoles)[number];

export function getCareerRole(slug: string): CareerRole | undefined {
  return careerRoles.find((role) => role.slug === slug);
}

/** Placeholder copy for the role detail page until the real design is built. */
export const careerRolePlaceholder = {
  eyebrow: 'Careers · Open role',
  description: 'The role detail template is ready for responsibilities, qualifications, and application instructions.',
};
