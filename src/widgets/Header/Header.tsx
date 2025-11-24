import { BurgerMenu } from '@/src/widgets/Header/components/BurgerMenu';

export function Header() {
  return (
    <header className='fixed left-0 top-0 z-50 flex w-full items-center justify-end px-6 py-4'>
      <BurgerMenu />
    </header>
  );
}
