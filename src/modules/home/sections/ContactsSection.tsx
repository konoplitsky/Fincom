'use client';

import dynamic from 'next/dynamic';
import { useI18n } from '@/src/utils/hooks/useI18n';
import { CONTACTS } from '@/src/utils/constants';

const YandexMap = dynamic(
  () => import('../../../widgets/YandexMap/YandexMap').then((mod) => mod.YandexMap),
  {
    ssr: false,
    loading: () => <div className='h-full w-full bg-gray-200' />
  }
);

export function ContactsSection() {
  const { formatMessage } = useI18n();

  return (
    <section id='contacts' className='w-full bg-white'>
      <div className='flex w-full flex-col gap-8 md:gap-12'>
        <div className='flex flex-col lg:h-[640px] lg:flex-row xl:h-[740px]'>
          <div className='relative h-[350px] flex-1 touch-none md:h-[450px] lg:h-auto lg:w-3/5'>
            <div className='pointer-events-none absolute inset-0' style={{ touchAction: 'none' }} />
            <YandexMap />
          </div>

          <div className='w-full bg-[var(--color-foreground)] p-6 md:p-10 lg:w-2/5 lg:p-12 xl:p-16 flex flex-col justify-center'>
            <h3 className='mb-6 text-xl font-semibold text-white md:mb-8 md:text-2xl lg:mb-10 lg:text-3xl'>
              {formatMessage('fincom_contacts_contactsTitle')}:
            </h3>

            <div className='flex flex-col gap-4 text-white md:gap-6 lg:gap-8'>
              <div>
                <p className='text-sm md:text-base lg:text-lg'>
                  {formatMessage('fincom_contacts_address')}:{' '}
                  {formatMessage('fincom_contacts_addressValue')}
                </p>
              </div>
              <div>
                <p className='text-sm md:text-base lg:text-lg'>
                  {formatMessage('fincom_contacts_schedule')}:{' '}
                  {formatMessage('fincom_contacts_scheduleValue')}
                </p>
              </div>
              <div>
                <p className='mb-2 text-sm md:text-base lg:text-lg md:mb-3'>
                  {formatMessage('fincom_contacts_phones')}:
                </p>
                <div className='flex flex-col gap-1 md:gap-2'>
                  {CONTACTS.phones.map((phone) => (
                    <a
                      key={phone.href}
                      className='text-sm text-white hover:underline md:text-base lg:text-lg'
                      href={phone.href}
                    >
                      • {phone.label.replace('+998 ', '')}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
