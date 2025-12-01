'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { LanguageSwitcher } from '@/src/widgets/LanguageSwitcher';
import { useI18n } from '@/src/utils/hooks/useI18n';
import { MENU_ITEMS } from '@/src/utils/constants';
import { useRouter } from 'nextjs-toploader/app';

export function BurgerMenu() {
  const { formatMessage } = useI18n();
  const router = useRouter();

  const handleClick = (href: string) => {
    const element = document.querySelector(href);

    if (href === '#login') {
      router.push('/login');
    }

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='rounded-full bg-black/50 backdrop-blur-sm text-white cursor-pointer'
        >
          <Menu className='h-7 w-7' />
        </Button>
      </SheetTrigger>

      <SheetContent className='px-4 shadow-xl'>
        <SheetTitle>
          <VisuallyHidden>Меню навигации</VisuallyHidden>
        </SheetTitle>

        <nav className='flex flex-col gap-6 text-lg font-medium'>
          {MENU_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleClick(item.href)}
              className='text-left hover:text-black/70 cursor-pointer'
            >
              {formatMessage(`fincom_navigation_${item.key}`)}
            </button>
          ))}
        </nav>
        <div className='mt-6'>
          <LanguageSwitcher />
        </div>
      </SheetContent>
    </Sheet>
  );
}
