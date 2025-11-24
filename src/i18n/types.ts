import type { AbstractIntlMessages } from 'next-intl';
import type { Locale } from '@/i18n-config';

export interface I18nProviderProps {
  locale: Locale;
  messages: AbstractIntlMessages;
  timeZone: string;
}
