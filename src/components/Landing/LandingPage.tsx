import React from 'react';
import { Header } from '../Header';
import { HeroSection } from './HeroSection';
import { WhyChooseUs } from './WhyChooseUs';
import { OurServices } from './OurServices';
import { DebitCardSuite } from './DebitCardSuite';
import { GlobalLocations } from './GlobalLocations';
import { ContactSection } from './ContactSection';
import { Footer } from '../Footer';
import { AuthModals } from '../AuthModals';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WhyChooseUs />
        <OurServices />
        <DebitCardSuite />
        <GlobalLocations />
        <ContactSection />
      </main>
      <Footer />
      <AuthModals />
    </div>
  );
};
