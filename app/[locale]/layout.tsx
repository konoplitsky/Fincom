import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from 'next/font/google';
import { ReactNode } from 'react';
import { Providers } from '@/app/providers';
import { i18n, Locale } from '@/i18n-config';
import { getMessagesByLocale } from '@/src/utils/helpers/getMessagesByLocale';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Fincom — финансовый лизинг автомобилей',
  description:
    'Fincom — лизинговая компания группы ADM Global. Оставьте заявку и получите автомобиль в лизинг с индивидуальными условиями.'
};

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{
    locale: Locale;
  }>;
};

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!i18n.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessagesByLocale(locale);
  const timeZone = 'Asia/Tashkent';

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-foreground antialiased`}
      >
        <Providers i18n={{ locale, messages, timeZone }}>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
