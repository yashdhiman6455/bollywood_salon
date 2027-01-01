import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { useLenis } from './hooks/useLenis';
import { services } from './data/salon';
import { Navbar } from './components/Navbar';
import { Story } from './components/Story';
import { LookBuilder } from './components/LookBuilder';
import { Work } from './components/Work';
import { Tools } from './components/Tools';
import { Loader } from './components/Loader';
import { Passage } from './components/Passage';
import { House } from './components/House';
import { Team } from './components/Team';
import { Quotes } from './components/Quotes';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggle } = useTheme();
  const [service, setService] = useState(services[0].title);
  const [look, setLook] = useState('');
  const [loaded, setLoaded] = useState(false);
  useLenis();

  const bookLook = useCallback((name: string, forService: string) => {
    setLook(name);
    setService(forService);
  }, []);

  const finishLoading = useCallback(() => setLoaded(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={finishLoading} />
      <Passage />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Story onBook={setService} started={loaded} />
        <Tools />
        <LookBuilder onBook={bookLook} />
        <Work />
        <House />
        <Team />
        <Quotes />
        <Booking service={service} onService={setService} look={look} onClearLook={() => setLook('')} />
      </main>
      <Footer />
    </MotionConfig>
  );
}
