import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SuccessStories } from './components/SuccessStories';
import { Benefits } from './components/Benefits';
import { Modules } from './components/Modules';
import { FAQ } from './components/FAQ';
import { SupportCTA } from './components/SupportCTA';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { SchoolSearch } from './components/SchoolSearch';
import { Register } from './components/Register';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { Terms } from './components/Terms';
import { Cookies } from './components/Cookies';
import { About } from './components/About';
import { Product } from './components/Product';

export default function App() {
  const [view, setView] = useState<'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies' | 'about' | 'product'>('home');
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0F1C] font-sans text-slate-900 dark:text-slate-100 selection:bg-brand/20 relative transition-colors duration-300">
      <div className="fixed inset-0 z-50 pointer-events-none mix-blend-overlay opacity-[0.12] dark:opacity-[0.16]">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="n" x="0" y="0">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#n)" />
        </svg>
      </div>
      <Header setView={setView} />
      
      <main className="relative z-10 pt-20">
        {view === 'home' && (
          <>
            <Hero />
            <Benefits />
            <Modules />
            <SuccessStories />
            <SupportCTA onContactClick={() => setIsContactOpen(true)} />
            <FAQ />
          </>
        )}
        {view === 'search' && <SchoolSearch setView={setView} />}
        {view === 'register' && <Register setView={setView} />}
        {view === 'privacy' && <PrivacyPolicy setView={setView} />}
        {view === 'terms' && <Terms setView={setView} />}
        {view === 'cookies' && <Cookies setView={setView} />}
        {view === 'about' && <About setView={setView} />}
        {view === 'product' && <Product setView={setView} />}
      </main>

      {view !== 'search' && view !== 'register' && <Footer setView={setView} isContactOpen={isContactOpen} setIsContactOpen={setIsContactOpen} />}
    </div>
  );
}

