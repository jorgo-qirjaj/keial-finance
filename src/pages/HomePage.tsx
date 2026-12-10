import { Language } from '../types';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Calculator } from '../components/Calculator';
import { Deadlines } from '../components/Deadlines';
import { Contact } from '../components/Contact';

export function HomePage({ language }: { language: Language }) {
  return (
    <>
      <Hero language={language} />
      <Services language={language} />
      <About language={language} />
      <Calculator language={language} />
      <Deadlines language={language} />
      <Contact language={language} />
    </>
  );
}
