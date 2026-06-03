import * as motion from 'motion/react-client';
import { AltArrowRight } from '@solar-icons/react';

export function SupportCTA({ onContactClick }: { onContactClick: () => void }) {
  return (
    <section className="bg-slate-50 dark:bg-[#081325] py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#EEFDB3] dark:bg-[#2A311A] rounded-[32px] overflow-hidden flex flex-col md:flex-row items-center relative shadow-sm">
          
          {/* Decorative background shape */}
          <div className="absolute left-10 lg:left-32 scale-150 md:scale-100 opacity-10 md:opacity-100 pointer-events-none -translate-x-10">
             {/* A big cool shape similar to the 'e' in smiledu */}
             <svg width="300" height="300" viewBox="0 0 100 100" className="text-black dark:text-black/50" fill="currentColor">
                <path d="M50 10 L80 90 L20 90 Z" opacity="0.1"/>
                <path d="M40 20 A 30 30 0 0 1 80 50 A 30 30 0 0 1 40 80 A 30 30 0 0 1 10 50 A 30 30 0 0 1 40 20 Z" fill="none" stroke="currentColor" strokeWidth="15"/>
             </svg>
          </div>

          <div className="w-full md:w-[45%] h-[350px] md:h-[450px] relative mt-10 md:mt-0 flex justify-center items-end px-10">
            {/* Image (Using a transparent PNG style photo or a nice cutout) */}
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
              alt="Asesora de InteliCole" 
              className="relative z-10 w-full max-w-[320px] object-cover h-[90%] md:h-[110%] rounded-t-3xl"
              style={{ objectPosition: 'top', clipPath: 'inset(0 0 0 0)' }}
            />
          </div>

          <div className="w-full md:w-[55%] p-10 md:p-16 relative z-20">
            <h2 className="text-[28px] md:text-[36px] font-medium text-black dark:text-white leading-[1.2] mb-8">
              <span className="font-extrabold text-black dark:text-white">Conversa con un asesor</span> y descubre la plataforma <span className="font-extrabold text-black dark:text-white">ideal</span> para tu colegio
            </h2>
            
            <button 
              onClick={onContactClick}
              className="bg-black text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 px-8 py-3.5 rounded-full font-bold flex items-center justify-center gap-3 transition-colors mb-4 text-[16px] group shadow-sm inline-flex"
            >
              Solicitar una llamada 
              <AltArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
