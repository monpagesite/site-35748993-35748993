import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { LoanCalculatorSection } from './components/LoanCalculatorSection';
import { FeaturedListingsSection } from './components/FeaturedListingsSection';
import { TrustSignalsSection } from './components/TrustSignalsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <LoanCalculatorSection />
        <FeaturedListingsSection />
        <TrustSignalsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
