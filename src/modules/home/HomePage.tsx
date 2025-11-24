import { Header } from '../../widgets/Header/Header';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { OffersSection } from './sections/OffersSection';
import { WhySection } from './sections/WhySection';
import { ProgramsSection } from './sections/ProgramsSection';
import { CalloutSection } from './sections/CalloutSection';
import { ApplicationSection } from './sections/ApplicationSection';
import { ContactsSection } from './sections/ContactsSection';

export function HomePage() {
  return (
    <main className='flex flex-col bg-white text-foreground'>
      <Header />
      <HeroSection />
      <AboutSection />
      <OffersSection />
      <WhySection />
      <ProgramsSection />
      {/*<CalloutSection />*/}
      <ApplicationSection />
      <ContactsSection />
    </main>
  );
}
