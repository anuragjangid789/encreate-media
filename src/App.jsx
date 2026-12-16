import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import OpeningCanvas from './components/sections/OpeningCanvas';
import Hero from './components/sections/Hero';
import MarqueeBand from './components/sections/MarqueeBand';
import About from './components/sections/About';
import Services from './components/sections/Services';
import CreativeProcess from './components/sections/CreativeProcess';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Industries from './components/sections/Industries';
import Philosophy from './components/sections/Philosophy';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';

export default function App() {
  useLenis();
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-cream text-charcoal dark:bg-[#0E0E0E] dark:text-cream flex flex-col">
      <Navbar />
      <main className="flex-1">
        <OpeningCanvas />
        <Hero />
        <MarqueeBand />
        <About />
        <Services onSelectService={setSelectedService} />
        <CreativeProcess />
        <WhyChooseUs />
        <Industries />
        <Philosophy />
        <FAQ />
        <Contact selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
