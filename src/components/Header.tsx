import { useState, useEffect } from 'react';
import { Book, Sun, Moon } from '@solar-icons/react';

export function Header({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies' | 'about' | 'product') => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial theme from document class
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300 font-sans bg-white dark:bg-[#0A0F1C] shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left side nav: Brand + Links */}
          <div className="flex items-center gap-12">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => setView('home')}
            >
              <div className="bg-brand p-2.5 rounded-xl">
                 <Book size={24} weight="BoldDuotone" color="currentColor" className="text-white" />
              </div>
              <span className="text-[32px] font-extrabold text-brand tracking-tight leading-none">
                InteliCole
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex gap-8 items-center">
              <button onClick={() => setView('product')} className="text-slate-600 dark:text-slate-300 hover:text-brand dark:hover:text-white font-medium transition-colors text-[15px] flex items-center gap-2">Producto</button>
              <button onClick={() => setView('about')} className="text-slate-600 dark:text-slate-300 hover:text-brand dark:hover:text-white font-medium transition-colors text-[15px] flex items-center gap-2">Nosotros</button>
              <button onClick={() => setView('home')} className="text-slate-600 dark:text-slate-300 hover:text-brand dark:hover:text-white font-medium transition-colors text-[15px] flex items-center gap-2">Comunidad</button>
            </nav>
          </div>

          {/* Right side nav: Auth & Theme */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-full transition-colors flex items-center justify-center ${scrolled ? 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10' : 'text-slate-600 dark:text-slate-400 hover:bg-black/5 dark:hover:bg-white/10'}`}
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun size={24} weight="BoldDuotone" color="currentColor" /> : <Moon size={24} weight="BoldDuotone" color="currentColor" />}
            </button>
            <button onClick={() => setView('search')} className="text-brand dark:text-brand-light hover:text-brand-dark dark:hover:text-white px-6 py-3 font-bold transition-colors flex items-center justify-center text-[16px]">
              Iniciar Sesión
            </button>
            <button onClick={() => setView('register')} className="bg-brand hover:bg-brand-dark text-white px-8 py-3 rounded-full font-bold transition-colors flex items-center justify-center text-[16px] shadow-sm">
              Regístrate Ahora
            </button>
          </div>

          {/* Mobile Menu Button & Theme */}
          <div className="lg:hidden flex items-center gap-2">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 bg-white/80 dark:bg-white/5 shadow-sm min-h-[48px] min-w-[48px] flex items-center justify-center"
            >
              {isDark ? <Sun size={24} weight="BoldDuotone" color="currentColor" /> : <Moon size={24} weight="BoldDuotone" color="currentColor" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menú"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                {isMenuOpen ?
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> :
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-white/5 bg-white dark:bg-[#0A0F1C] shadow-2xl absolute w-full left-0 top-[100%] max-h-[calc(100vh-80px)] overflow-auto z-50">
          <div className="px-6 py-8 flex flex-col gap-6">
            <button className="text-slate-800 text-left dark:text-white font-bold py-2 text-xl" onClick={() => { setView('product'); setIsMenuOpen(false); window.scrollTo(0, 0); }}>Producto</button>
            <button className="text-slate-800 text-left dark:text-white font-bold py-2 text-xl" onClick={() => { setView('about'); setIsMenuOpen(false); window.scrollTo(0, 0); }}>Nosotros</button>
            <button className="text-slate-800 text-left dark:text-white font-bold py-2 text-xl" onClick={() => { setView('home'); setIsMenuOpen(false); window.scrollTo(0, 0); }}>Comunidad</button>
            <hr className="my-4 border-slate-100 dark:border-white/5" />
            <button 
              className="flex items-center justify-center border-2 border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-bold py-4 rounded-xl text-lg min-h-[56px] w-full" 
              onClick={() => { setView('search'); setIsMenuOpen(false); }}
            >
              Iniciar Sesión
            </button>
            <button 
              className="bg-accent text-white py-4 rounded-xl font-bold shadow-lg mt-2 text-center text-lg w-full flex justify-center min-h-[56px] items-center" 
              onClick={() => { setView('register'); setIsMenuOpen(false); }}
            >
              Regístrate Ahora
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
