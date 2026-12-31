import { useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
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
  const { theme, mounted } = useTheme();

  const scrollToBooking = useCallback(() => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  if (!mounted) return null;

  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.classList.toggle('light', theme === 'light');

  return (
    <div className="min-h-screen bg-cream text-ink antialiased selection:bg-gold selection:text-cream transition-colors duration-500">
      <Navbar onBook={scrollToBooking} />
      <Hero onBook={scrollToBooking} />
      <Marquee />
      <Services onBook={() => {}} onScrollToBooking={scrollToBooking} />
      <BeforeAfter />
      <Portfolio />
      <About />
      <Team />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}
