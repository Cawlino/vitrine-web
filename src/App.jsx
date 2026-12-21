import React from 'react';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { About } from './components/About';
import { LeadBriefingSection } from './components/LeadBriefingSection';
import { Footer } from './components/Footer';
import { Services } from './components/Services';

function App() {
  return (
    <main className="relative z-10 w-full overflow-hidden">
      <Hero />
      <Services />
      <Showcase />
      <About />
      <LeadBriefingSection locale="pt" />
      <Footer locale="pt" currentPath="/" />
    </main>
  );
}

export default App;
