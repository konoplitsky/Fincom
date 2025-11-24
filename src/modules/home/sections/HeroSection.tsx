'use client';

import Image from 'next/image';
import { useI18n } from '@/src/utils/hooks/useI18n';

export const HeroSection = () => {
  const { formatMessage } = useI18n();

  return (
    <section
      id='hero'
      className='relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-black'
    >
      <Image
        src='/main.jpg'
        alt={formatMessage('fincom_hero_imageAlt')}
        fill
        priority
        className='object-cover object-center'
      />

      <div className='absolute inset-0 bg-black/70' />

      <div className='absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white'>
        <h1 className='max-w-4xl text-4xl font-semibold leading-tight md:text-5xl lg:text-[56px]'>
          {formatMessage('fincom_hero_title')}
        </h1>
      </div>
    </section>
  );
};
