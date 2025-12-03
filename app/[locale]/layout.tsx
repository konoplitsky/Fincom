import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from 'next/font/google';
import { ReactNode } from 'react';
import { Providers } from '@/app/providers';
import { i18n, Locale } from '@/i18n-config';
import { getMessagesByLocale } from '@/src/utils/helpers/getMessagesByLocale';
import { Toaster } from '@/components/ui/sonner';
import Script from 'next/script';
import NextTopLoader from 'nextjs-toploader';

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
      <head>
        {/* Facebook Pixel */}
        <Script id='fb-pixel' strategy='afterInteractive'>
          {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '864778032904438'); 
        fbq('track', 'PageView');
      `}
        </Script>

        <noscript>
          <img
            height='1'
            width='1'
            style={{ display: 'none' }}
            src='https://www.facebook.com/tr?id=864778032904438&ev=PageView&noscript=1'
            alt=''
          />
        </noscript>

        <Script
          id='yandex-metrika'
          strategy='afterInteractive'
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {
                  if (document.scripts[j].src === r) { return; }
                }
                k=e.createElement(t),a=e.getElementsByTagName(t)[0];
                k.async=1;
                k.src=r;
                a.parentNode.insertBefore(k,a);
              })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=105590459', 'ym');

              ym(105590459, 'init', {
                ssr: true,
                webvisor: true,
                clickmap: true,
                ecommerce: "dataLayer",
                accurateTrackBounce: true,
                trackLinks: true
              });
            `
          }}
        />

        <noscript>
          <div>
            <img
              src='https://mc.yandex.ru/watch/105590459'
              style={{ position: 'absolute', left: '-9999px' }}
              alt=''
            />
          </div>
        </noscript>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-foreground antialiased`}
      >
        <Providers i18n={{ locale, messages, timeZone }}>
          <NextTopLoader color='#000000' />
          {children}
          <Toaster richColors />
        </Providers>
      </body>
    </html>
  );
}
