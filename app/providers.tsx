'use client';

import { ReactNode } from 'react';
import { I18nProviderProps } from '@/src/i18n/types';
import { NextIntlClientProvider } from 'next-intl';

interface ProvidersProps {
  children: ReactNode;
  i18n: I18nProviderProps;
}

export const Providers = ({ children, i18n }: ProvidersProps) => {
  return <NextIntlClientProvider {...i18n}>{children}</NextIntlClientProvider>;
};
