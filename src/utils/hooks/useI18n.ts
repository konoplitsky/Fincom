'use client';

import { useTranslations } from 'next-intl';
import type ru from '@/static/locales/ru.json';

type Messages = typeof ru;
type TranslationKey = keyof Messages & string;
type TranslationValues = Parameters<ReturnType<typeof useTranslations>>[1];

export const useI18n = () => {
  const translate = useTranslations();

  const formatMessage = (key: TranslationKey, values?: TranslationValues): string => {
    return translate(key, values);
  };

  return {
    formatMessage
  };
};
