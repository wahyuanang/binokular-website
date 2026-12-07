type LocalizedContent = {en: unknown; id?: unknown};

/**
 * Content for the requested locale, falling back to English.
 * Use this for every `{en, id?}` object in `src/data`, never `content[locale === 'id' ? 'id' : 'en']`.
 */
export function getLocalized<C extends LocalizedContent>(content: C, locale: string): C['en'] | Exclude<C['id'], undefined> {
  const localized = (content as Record<string, unknown>)[locale];
  return (localized ?? content.en) as C['en'] | Exclude<C['id'], undefined>;
}
