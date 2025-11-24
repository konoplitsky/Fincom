export const i18n = {
  locales: ['ru', 'uz'],
  defaultLocale: 'ru'
};

export type I18nConfig = typeof i18n;
export type Locale = I18nConfig['locales'][number];
