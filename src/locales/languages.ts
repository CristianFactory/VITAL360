export const supportedLanguages = ["es", "en", "fr", "eu", "de", "pt"] as const;
export type Language = (typeof supportedLanguages)[number];
export const defaultLanguage: Language = "es";