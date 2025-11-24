'use client';

import { forwardRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PhoneInput } from '@/components/ui/phone-input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TelegramIcon } from '@/src/utils/icons/TelegramIcon';
import { PhoneIcon } from '@/src/utils/icons/PhoneIcon';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/src/utils/hooks/useI18n';

export const ApplicationSection = forwardRef<HTMLDivElement>((_props, ref) => {
  const { formatMessage: t } = useI18n();
  const [contactMethod, setContactMethod] = useState('phone');

  return (
    <section ref={ref} id='application-form' className='w-full bg-white py-24'>
      <div className='mx-auto max-w-4xl px-6'>
        <div className='mb-12 text-center'>
          <p className='text-sm uppercase tracking-[0.3em] text-foreground/50'>
            {t('fincom_form_label')}
          </p>
          <h2 className='mt-4 text-4xl font-semibold text-foreground md:text-5xl'>
            {t('fincom_form_title')}
          </h2>
          <p className='mt-4 text-lg text-foreground/70'>{t('fincom_form_description')}</p>
        </div>

        <form className='flex flex-col gap-6 rounded-3xl border border-border bg-gray-50 p-8'>
          <div className='flex flex-col gap-4 md:flex-row'>
            <Input
              id='name'
              placeholder={t('fincom_form_namePlaceholder')}
              className='h-12 w-full md:flex-1'
              required
            />
            <PhoneInput defaultCountry='UZ' international className='h-12 w-full md:flex-1' />
          </div>

          <Input id='city' placeholder={t('fincom_form_cityPlaceholder')} className='h-12' />

          <div className='flex flex-col gap-4'>
            <Label>{t('fincom_form_contactMethod')}</Label>

            <Tabs value={contactMethod} onValueChange={setContactMethod}>
              <TabsList>
                <TabsTrigger value='phone'>
                  <PhoneIcon />
                  {t('fincom_form_contactPhone')}
                </TabsTrigger>
                <TabsTrigger value='telegram'>
                  <TelegramIcon />
                  {t('fincom_form_contactTelegram')}
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {contactMethod === 'telegram' && (
              <Input className='h-12' placeholder={t('fincom_form_telegramPlaceholder')} />
            )}
            {contactMethod === 'phone' && (
              <PhoneInput defaultCountry='UZ' international className='h-12' />
            )}

            <div className='flex justify-center pt-2'>
              <Button
                type='submit'
                size='lg'
                className='h-14 rounded-full px-12 text-lg font-medium'
              >
                {t('fincom_form_submit')}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
});

ApplicationSection.displayName = 'ApplicationSection';
