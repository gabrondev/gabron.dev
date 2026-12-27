export const LOCALES = ['pt-BR', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export type Localized<T> = Readonly<Record<Locale, T>>;
