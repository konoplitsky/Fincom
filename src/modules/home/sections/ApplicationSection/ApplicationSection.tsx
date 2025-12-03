'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PhoneInput } from '@/components/ui/phone-input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TelegramIcon } from '@/src/utils/icons/TelegramIcon';
import { PhoneIcon } from '@/src/utils/icons/PhoneIcon';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/src/utils/hooks/useI18n';
import { useApplicationForm } from '@/src/modules/home/sections/ApplicationSection/hooks/useApplicationForm ';
import { useCreateRequestMutation } from '@/src/utils/api/hooks/useCreateRequestMutation';
import { toast } from 'sonner';
import { useScrollToElement } from '@/src/modules/home/sections/ApplicationSection/hooks/useScrollToElement';

export const ApplicationSection = () => {
  const { formatMessage } = useI18n();
  const { formData, setField, reset } = useApplicationForm();
  const [contactMethod, setContactMethod] = useState('phone');

  const { mutate, isPending } = useCreateRequestMutation();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const contactValue = contactMethod === 'phone' ? formData.phone : formData.telegram;

    if (!formData.name || !formData.city) return;
    if (!contactValue) return;

    mutate(
      {
        ...formData,
        phone: formData.phone,
        telegram: formData.telegram
      },
      {
        onSuccess: () => {
          toast.success(formatMessage('fincom_form_success'));
          reset();
        },
        onError: (error: unknown) => {
          const errorMessage =
            (error as { message?: string })?.message ?? formatMessage('fincom_form_error');
          toast.error(errorMessage);
        }
      }
    );
  };

  useScrollToElement('application-form');

  return (
    <section id='application-form' className='w-full bg-white py-24'>
      <div className='mx-auto max-w-4xl px-6'>
        <div className='mb-12 text-center'>
          <p className='text-sm uppercase tracking-[0.3em] text-foreground/50'>
            {formatMessage('fincom_form_label')}
          </p>
          <h2 className='mt-4 text-4xl font-semibold text-foreground md:text-5xl'>
            {formatMessage('fincom_form_title')}
          </h2>
          <p className='mt-4 text-lg text-foreground/70'>
            {formatMessage('fincom_form_description')}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-6 rounded-3xl border border-border bg-gray-50 p-8'
        >
          <div className='flex flex-col gap-4 md:flex-row'>
            <Input
              value={formData.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder={formatMessage('fincom_form_namePlaceholder')}
              className='h-12 w-full md:flex-1'
              disabled={isPending}
            />
            <PhoneInput
              defaultCountry='UZ'
              international
              value={formData.phone}
              onChange={(value) => setField('phone', value || '')}
              className='h-12 w-full md:flex-1'
              disabled={isPending}
            />
          </div>

          <Input
            value={formData.city}
            onChange={(e) => setField('city', e.target.value)}
            placeholder={formatMessage('fincom_form_cityPlaceholder')}
            className='h-12'
            disabled={isPending}
          />

          <div className='flex flex-col gap-4'>
            <Label>{formatMessage('fincom_form_contactMethod')}</Label>

            <Tabs value={contactMethod} onValueChange={setContactMethod}>
              <TabsList>
                <TabsTrigger value='phone'>
                  <PhoneIcon />
                  {formatMessage('fincom_form_contactPhone')}
                </TabsTrigger>
                <TabsTrigger value='telegram'>
                  <TelegramIcon />
                  {formatMessage('fincom_form_contactTelegram')}
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {contactMethod === 'telegram' && (
              <Input
                value={formData.telegram}
                onChange={(e) => setField('telegram', e.target.value)}
                className='h-12'
                placeholder={formatMessage('fincom_form_telegramPlaceholder')}
                disabled={isPending}
              />
            )}
            {contactMethod === 'phone' && (
              <PhoneInput
                defaultCountry='UZ'
                international
                value={formData.phone}
                onChange={(value) => setField('phone', value || '')}
                className='h-12'
                disabled={isPending}
              />
            )}

            <div className='flex justify-center pt-2'>
              <Button
                type='submit'
                size='lg'
                className='h-14 rounded-full px-12 text-lg font-medium cursor-pointer'
                disabled={isPending}
              >
                {isPending ? formatMessage('site_loading') : formatMessage('fincom_form_submit')}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
