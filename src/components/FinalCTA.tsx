import * as motion from 'motion/react-client';

export function FinalCTA() {
  return (
    <section className="relative pt-32 pb-32 overflow-hidden bg-brand/10 dark:bg-brand-dark/20 transition-colors duration-300">
      {/* Top Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[100px] md:h-[150px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white dark:fill-[#0A1220]"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-dark dark:text-brand-light font-bold mb-4 block uppercase tracking-wider text-sm">
              Solicita tu Demo Gratis
            </span>
            <h2 className="text-4xl md:text-[56px] font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
              Asesoría personalizada 1-a-1 con nuestros Expertos
            </h2>
            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 font-medium mb-10">
              Explora todas las funcionalidades, resuelve tus dudas y descubre cómo InteliCole puede transformar la gestión de tu institución educativa de forma inmediata.
            </p>
            
            <button className="bg-brand hover:bg-brand-dark hover:scale-105 active:scale-95 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-brand/20 transition-all">
              Agendar Demo Gratuita
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative max-w-[450px] w-full aspect-square bg-brand/20 dark:bg-brand/10 rounded-full flex items-end justify-center overflow-hidden border-[12px] border-white/50 dark:border-white/5 shadow-2xl backdrop-blur-sm">
               <img 
                 src="https://images.unsplash.com/photo-1549479633-91c6e4e08da4?auto=format&fit=crop&q=80&w=800" 
                 alt="Soporte y Ventas" 
                 className="w-[90%] h-auto object-cover object-top relative z-10 drop-shadow-2xl translate-y-8"
               />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
