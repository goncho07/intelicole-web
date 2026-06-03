import { Book } from '@solar-icons/react';
import { Mail, Facebook, Instagram, Linkedin, Youtube, X } from 'lucide-react';
import { useState } from 'react';

export function Footer({ setView, isContactOpen, setIsContactOpen }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies' | 'about' | 'product') => void, isContactOpen: boolean, setIsContactOpen: (isOpen: boolean) => void }) {
  return (
    <footer className="bg-[#F8F8F9] dark:bg-[#080d19] text-slate-800 dark:text-slate-300 font-sans border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12 pt-16 pb-8">
        
        <div className="flex flex-col lg:flex-row justify-between mb-16 gap-12 lg:gap-8">
          
          {/* Left Column - Brand */}
          <div className="flex flex-col gap-6 lg:w-1/4">
            <div className="flex items-center gap-3">
               <div className="bg-brand p-2 rounded-xl">
                 <Book size={28} weight="BoldDuotone" color="currentColor" className="text-white" />
               </div>
              <span className="text-[26px] font-medium text-slate-900 dark:text-white tracking-tight">
                InteliCole
              </span>
            </div>
            
            <p className="text-slate-700 dark:text-slate-400 text-sm mt-2">
              Automatiza tu colegio, inspira la educación.
            </p>
          </div>

          {/* Middle Columns - Links */}
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
            
            <div className="flex flex-col gap-4">
              <span className="font-semibold text-slate-900 dark:text-white mb-2">Compañía</span>
              <button onClick={() => { setView('home'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Inicio</button>
              <button onClick={() => { setView('about'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Nosotros</button>
              <button onClick={() => { setView('product'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Producto</button>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-semibold text-slate-900 dark:text-white mb-2">Nuestros Módulos</span>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Aulas</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Asistencia</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Incidencias</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Citaciones</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Comunicados</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Reportes</a>
              <a href="#modulos" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Calendario</a>
            </div>
            
            <div className="flex flex-col gap-4">
              <span className="font-semibold text-slate-900 dark:text-white mb-2">Soporte y Legal</span>
              <button onClick={() => { setView('privacy'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Políticas de Privacidad</button>
              <button onClick={() => { setView('terms'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Términos y Condiciones</button>
              <button onClick={() => { setView('cookies'); window.scrollTo(0, 0); }} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Políticas de Cookies</button>
              <a href="https://forms.gle/oCQSY83QKAm14BDG9" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Libro de reclamaciones</a>
              <button onClick={() => setIsContactOpen(true)} className="text-left text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-white transition-colors">Contáctanos</button>
            </div>
            
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* App Badges */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-80 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-10"/>
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" className="h-10"/>
            </a>
            <div className="flex items-center justify-center bg-black dark:bg-white text-white dark:text-black px-2.5 py-1.5 rounded-lg text-[10px] font-semibold h-10 gap-1.5 hover:opacity-80 cursor-pointer transition-opacity">
               <span><svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M11.66 21H12.35L19.29 17L19.5 7L12 3H11.5L4 7L4.5 17L12 21M12 22C11.75 22 11.5 22 11.33 21.84L3.83 17.5C3.33 17.2 3.1 16.63 3.1 16L3 7.82C3 7.2 3.29 6.64 3.79 6.35L11.29 2L12 1.6C12.33 1.5 12.66 1.5 13 1.6L20.5 6V6.36C21 6.65 21.29 7.21 21.29 7.83V16L21.1 17.5C20.61 17.2 20.35 16.62 20.35 16L20.25 21.83C20.08 22 19.82 22 19.57 22H12Z"/></svg></span>
               <div className="flex flex-col items-start leading-none gap-0.5">
                  <span className="text-[8px] font-normal">EXPLORE IT ON</span>
                  <span className="text-sm">AppGallery</span>
               </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <a href="#" className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-full hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors">
                <Facebook size={16} className="fill-current" strokeWidth={1} />
              </a>
              <a href="#" className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-full hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors">
                <Youtube size={16} strokeWidth={1.5} />
              </a>
              <a href="#" className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-full hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors">
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a href="#" className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-full hover:bg-brand dark:hover:bg-brand hover:text-white transition-colors">
                <Linkedin size={16} className="fill-current" strokeWidth={1} />
              </a>
            </div>
            
            <p className="text-slate-600 dark:text-slate-500 text-sm">Copyright © 2026 InteliCole</p>
          </div>

        </div>

      </div>

      {isContactOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md p-6 sm:p-8 relative shadow-2xl border border-slate-100 dark:border-slate-800 transition-all">
            <button 
              onClick={() => setIsContactOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <h3 className="text-2xl font-semibold mb-2 text-slate-900 dark:text-white">Contáctanos</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
              Déjanos tus datos y nos comunicaremos contigo lo más pronto posible.
            </p>
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setIsContactOpen(false); }}>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">Nombres completos</label>
                <input type="text" required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="Ej. Juan Pérez" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">Correo electrónico</label>
                <input type="email" required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="correo@ejemplo.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">Teléfono / Celular</label>
                <input type="tel" defaultValue="+51 " required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="+51 000 000 000" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">Mensaje (Opcional)</label>
                <textarea rows={3} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm resize-none" placeholder="¿Cómo podemos ayudarte?"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand text-white font-medium py-3 rounded-xl mt-2 hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
