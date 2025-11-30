export const MENU_ITEMS: Array<{
  key: 'home' | 'about' | 'offers' | 'why' | 'programs' | 'contacts' | 'login';
  href: string;
}> = [
  { key: 'home', href: '#hero' },
  { key: 'about', href: '#about' },
  { key: 'offers', href: '#offers' },
  { key: 'why', href: '#why' },
  { key: 'programs', href: '#programs' },
  { key: 'contacts', href: '#contacts' },
  { key: 'login', href: '#login' }
] as const;
