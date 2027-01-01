import { useCallback, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { handleSectionLinks, travelTo } from './lib/curtain';
import { Curtain } from './components/Curtain';
import { ScrollProgress } from './components/Motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export default function App() {
  useLenis();

  useEffect(() => {
    document.addEventListener('click', handleSectionLinks);
    return () => document.removeEventListener('click', handleSectionLinks);
  }, []);

  const scrollToBooking = useCallback(() => {
    void travelTo('booking');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-cream dark:bg-onyx text-ink dark:text-cream antialiased selection:bg-gold selection:text-cream transition-colors duration-500">
      <Curtain />
      <ScrollProgress />
      <Navbar onBook={scrollToBooking} />
      <Hero onBook={scrollToBooking} />
      <Marquee />
      <Services onBook={scrollToBooking} onScrollToBooking={scrollToBooking} />
      <BeforeAfter />
      <Portfolio />
      <About />
      <Team />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
    </MotionConfig>
  );
}
