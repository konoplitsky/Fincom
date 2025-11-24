'use client';

import { CheckIcon } from 'lucide-react';
import { useI18n } from '@/src/utils/hooks/useI18n';
import { Card, CardContent } from '@/components/ui/card';

export const WhySection = () => {
  const { formatMessage } = useI18n();

  const reasons = [
    {
      id: 'partners',
      title: formatMessage('fincom_why_partners_title'),
      description: formatMessage('fincom_why_partners_description')
    },
    {
      id: 'fast',
      title: formatMessage('fincom_why_fast_title'),
      description: formatMessage('fincom_why_fast_description')
    },
    {
      id: 'personal',
      title: formatMessage('fincom_why_personal_title'),
      description: formatMessage('fincom_why_personal_description')
    },
    {
      id: 'clients',
      title: formatMessage('fincom_why_clients_title'),
      description: formatMessage('fincom_why_clients_description')
    },
    {
      id: 'transparency',
      title: formatMessage('fincom_why_transparency_title'),
      description: formatMessage('fincom_why_transparency_description')
    }
  ];

  return (
    <section id='why' className='mx-auto w-full max-w-5xl px-6 py-24'>
      <h2 className='text-center text-3xl font-semibold md:text-4xl'>
        {formatMessage('fincom_why_label')}
      </h2>
      <div className='mt-12 space-y-8'>
        {reasons.map((reason) => (
          <Card key={reason.id} className='rounded-2xl'>
            <CardContent className='flex items-start gap-4 p-6'>
              <CheckIcon className='h-8 w-8 shrink-0 text-primary' />
              <div>
                <h3 className='text-xl font-semibold'>{reason.title}</h3>
                <p className='mt-2 text-foreground/70'>{reason.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
