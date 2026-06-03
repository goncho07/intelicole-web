import * as motion from 'motion/react-client';
import { PlayCircle } from '@solar-icons/react';
import { useState } from 'react';
import { DemoModal } from './DemoModal';

export function Hero() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
      <section className="relative pt-32 pb-32 md:pt-48 md:pb-40 bg-brand dark:bg-[#050B14] rounded-b-[40px] md:rounded-b-[80px] shadow-sm transition-colors duration-300 overflow-hidden">

        
        {/* School Objects Background */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none" 
          style={{ 
            backgroundImage: 'url("https://drive.google.com/thumbnail?id=1YtB-_20YkXTr22HGicBZ_Y82oAzUwDwZ&sz=w1200")', 
            backgroundSize: '1000px', 
            backgroundPosition: 'center', 
            backgroundRepeat: 'repeat' 
          }}
        ></div>
        
        {/* Soft Decorative Curves */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
          <svg className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] text-white/20 dark:text-white/5 opacity-40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="none" stroke="currentColor" strokeWidth="4" d="M42.2,-70.7C55.4,-61.8,67.1,-50.2,76.5,-36.5C85.8,-22.8,92.8,-7,90.4,8C88,23.1,76.2,37.3,64.1,49.8C52.1,62.3,39.9,73.1,24.8,78.2C9.7,83.4,-8.2,82.8,-24.1,77.3C-40,71.8,-53.7,61.4,-66.1,49.6C-78.5,37.8,-89.6,24.7,-93.6,9.5C-97.6,-5.7,-94.5,-23,-85.4,-37.2C-76.3,-51.4,-61.2,-62.5,-46.6,-71C-32,-79.5,-16,-85.4,-0.4,-84.9C15.2,-84.3,30.4,-77.2,42.2,-70.7Z" transform="translate(100 100)" />
          </svg>
          <svg className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] text-white/20 dark:text-white/5 opacity-40" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="none" stroke="currentColor" strokeWidth="6" d="M38.8,-63.3C52.2,-54.6,66.4,-47.9,76.3,-36.9C86.2,-25.9,91.8,-10.6,90.4,4.2C89.1,19,80.8,33.3,71,46.1C61.2,58.9,49.9,70.2,35.6,76C21.4,81.8,4.1,82.1,-11.3,78.2C-26.6,74.3,-40,66.1,-51.7,55.4C-63.4,44.7,-73.4,31.4,-77.4,16.5C-81.4,1.6,-79.4,-14.9,-71.8,-28.9C-64.2,-42.9,-51.1,-54.4,-37.3,-62.9C-23.5,-71.4,-9,-76.9,2.8,-80.6C14.6,-84.3,25.4,-72,38.8,-63.3Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-8 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-[68px] font-extrabold text-white leading-[1.1] tracking-tight mb-6 mt-4">
                Optimiza la gestión <br className="hidden lg:block"/>
                de tu colegio
              </h1>
              
              <p className="text-lg md:text-xl text-white/90 font-medium leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                Digitaliza los procesos diarios de tu institución y mantén toda la información organizada, segura y siempre disponible.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => setIsDemoOpen(true)}
                  className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 hover:scale-105 active:scale-95 text-white pr-8 pl-5 py-3 rounded-full text-lg transition-all flex items-center justify-center gap-3 group border-none shadow-none"
                >
                  <PlayCircle size={44} weight="BoldDuotone" color="currentColor" />
                  Solicita tu Demo
                </button>
              </div>
            </motion.div>

            {/* Visual representation */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block w-[115%] -mr-[15%] mt-8 lg:mt-0"
            >
              <div className="relative w-full z-10">
                <img src={`https://drive.google.com/thumbnail?id=1RGxiXfAmFU5tErRR4j6slwjdPDd3zKjN&sz=w1600`} alt="Sistema de gestión" className="w-full h-auto" />
              </div>
            </motion.div>

          </div>
        </div>

        <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      </section>
  );
}
