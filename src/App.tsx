import { useEffect, useState } from 'react';
import { PortalFieldCollection } from '@designcodeio/threeui';
import '@designcodeio/threeui/style.css';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import SplashCursor from './components/SplashCursor';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-300 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="portal-background" aria-label="Portal field background">
        <PortalFieldCollection
          speed={1.00}
          size={1.00}
          length={1.00}
          density={1.00}
          opacity={1.00}
          hue={0}
          saturation={1.00}
          brightness={1.00}
        />
      </div>
      <div className="relative z-10">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Skills />
      <Experience />
      <Contact />
      <SplashCursor
        rainbow
        size={1.55}
        force={1}
        swirl={3}
        trail={1}
        clickSplash
      />
      </div>
    </div>
  );
}
