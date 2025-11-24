'use client';

import { useI18n } from '@/src/utils/hooks/useI18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const OffersSection = () => {
  const { formatMessage } = useI18n();

  const offers = [
    {
      id: 'quality',
      title: formatMessage('fincom_offers_quality_title'),
      description: formatMessage('fincom_offers_quality_description')
    },
    {
      id: 'individual',
      title: formatMessage('fincom_offers_individual_title'),
      description: formatMessage('fincom_offers_individual_description')
    },
    {
      id: 'support',
      title: formatMessage('fincom_offers_support_title'),
      description: formatMessage('fincom_offers_support_description')
    },
    {
      id: 'insurance',
      title: formatMessage('fincom_offers_insurance_title'),
      description: formatMessage('fincom_offers_insurance_description')
    },
    {
      id: 'fastDelivery',
      title: formatMessage('fincom_offers_fastDelivery_title'),
      description: formatMessage('fincom_offers_fastDelivery_description')
    },
    {
      id: 'noRestrictions',
      title: formatMessage('fincom_offers_noRestrictions_title'),
      description: formatMessage('fincom_offers_noRestrictions_description')
    }
  ];

  return (
    <section id='offers' className='w-full bg-gray-50 py-24'>
      <div className='mx-auto max-w-6xl px-6'>
        <p className='text-center text-sm uppercase tracking-[0.3em] text-foreground/50'>
          {formatMessage('fincom_offers_label')}
        </p>
        <h2 className='mt-4 text-center text-3xl font-semibold md:text-4xl'>
          {formatMessage('fincom_offers_title')}
        </h2>
        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {offers.map((offer, index) => (
            <Card key={offer.id} className='rounded-2xl'>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-foreground/40'>-{index + 1}-</span>
                </div>
                <CardTitle className='mt-4 text-2xl'>{offer.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-foreground/70'>{offer.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
