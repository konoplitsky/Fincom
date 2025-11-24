'use client';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/src/utils/hooks/useI18n';

export const CalloutSection = () => {
  const { formatMessage } = useI18n();

  return (
    <section className='bg-primary/5 py-16'>
      <div className='mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center md:flex-row md:items-center md:text-left'>
        <div className='flex-1'>
          <p className='text-sm uppercase tracking-[0.3em] text-foreground/60'>
            {formatMessage('fincom_callout_label')}
          </p>
          <h3 className='mt-3 text-3xl font-semibold text-foreground'>
            {formatMessage('fincom_callout_title')}
          </h3>
        </div>
        <Button
          size='lg'
          className='h-14 rounded-full px-10 text-base font-medium md:self-start'
          asChild
        >
          <a href='#application-form'>{formatMessage('fincom_callout_getOffer')}</a>
        </Button>
      </div>
    </section>
  );
};
