'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RussiaFlagIcon } from '@/src/utils/icons/RussiaFlagIcon';
import { UzbekistanFlagIcon } from '@/src/utils/icons/UzbekistanFlagIcon';
import { usePathname, useRouter } from '@/navigation';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (value: string) => {
    if (value === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: value });
    });
  };

  return (
    <Tabs value={locale} onValueChange={handleLanguageChange} aria-busy={isPending}>
      <TabsList>
        <TabsTrigger value='ru' className='cursor-pointer'>
          <RussiaFlagIcon /> RU
        </TabsTrigger>
        <TabsTrigger value='uz' className='cursor-pointer'>
          <UzbekistanFlagIcon /> UZ
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
