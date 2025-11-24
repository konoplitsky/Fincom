'use client';

import Image from 'next/image';
import { useI18n } from '@/src/utils/hooks/useI18n';
import { NumberTicker } from '@/components/ui/number-ticker';
import { STATS } from '@/src/utils/constants';

export const AboutSection = () => {
  const { formatMessage } = useI18n();

  return (
    <section
      id='about'
      className='mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-24 lg:flex-row'
    >
      <div className='flex-1 space-y-6'>
        <h2 className='text-3xl font-semibold md:text-4xl'>
          {formatMessage('fincom_about_title')}
        </h2>
        <div className='space-y-4'>
          <p className='text-lg text-foreground/70'>{formatMessage('fincom_about_paragraph1')}</p>
          <p className='text-lg text-foreground/70'>{formatMessage('fincom_about_paragraph2')}</p>
          <p className='text-lg text-foreground/70'>{formatMessage('fincom_about_paragraph3')}</p>
        </div>
        <div className='grid grid-cols-2 gap-6 text-foreground/80'>
          <div>
            <NumberTicker className='text-4xl font-semibold text-foreground' value={STATS.years} />
            <p className='text-sm uppercase tracking-wide text-foreground/60'>
              {formatMessage('fincom_about_years')}
            </p>
          </div>
          <div>
            <NumberTicker
              className='text-4xl font-semibold text-foreground'
              value={STATS.clients}
            />
            <p className='text-sm uppercase tracking-wide text-foreground/60'>
              {formatMessage('fincom_about_clients')}
            </p>
          </div>
        </div>
      </div>
      <div className='flex-1 overflow-hidden rounded-3xl border border-border bg-gray-50 p-1'>
        <div className='relative h-[360px] w-full overflow-hidden rounded-[24px] bg-gray-100'>
          <Image
            src='/aboutUs.jpg'
            alt={formatMessage('fincom_about_imageAlt')}
            fill
            className='object-cover'
          />
        </div>
      </div>
    </section>
  );
};
