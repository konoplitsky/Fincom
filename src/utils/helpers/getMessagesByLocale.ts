import type { AbstractIntlMessages } from 'next-intl';
import { Locale } from '@/i18n-config';

export const getMessagesByLocale = async (locale: Locale): Promise<AbstractIntlMessages> => {
  const messages = await import(`@/static/locales/${locale}.json`);
  return messages.default;
};
