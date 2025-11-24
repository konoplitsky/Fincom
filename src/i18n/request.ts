import { getRequestConfig } from 'next-intl/server';
import { i18n, Locale } from '@/i18n-config';
import { getMessagesByLocale } from '@/src/utils/helpers/getMessagesByLocale';

export default getRequestConfig(async ({ locale }) => {
  const currentLocale = (locale ?? i18n.defaultLocale) as Locale;

  return {
    locale: currentLocale,
    messages: await getMessagesByLocale(currentLocale)
  };
});
