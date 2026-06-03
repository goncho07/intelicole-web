import { ArrowLeft } from 'lucide-react';
import * as motion from 'motion/react-client';
import { Rocket, ShieldCheck, Stars, HeartAngle } from '@solar-icons/react';

export function About({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies' | 'about' | 'product') => void }) {
  return (
    <div className="bg-white dark:bg-[#0A0F1C] min-h-screen pt-12 pb-24 relative overflow-hidden">
      
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/5 dark:bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <button 
          onClick={() => { setView('home'); window.scrollTo(0,0); }}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-brand-light transition-colors mb-12 font-medium"
        >
          <ArrowLeft size={20} />
          Volver al inicio
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand dark:text-brand-light text-sm font-bold shadow-sm">
              <Stars size={20} variant="BoldDuotone" />
              <span>Nuestra Esencia</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#202741] dark:text-white leading-[1.1] mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-sky-500">Tecnología</span> gentil para colegios geniales.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
               Somos peruanos transformando la educación. Creamos herramientas tecnológicas súper robustas pero increíblemente fáciles de usar.
            </p>
            
            <div className="flex bg-[#F8F9FA] dark:bg-slate-800/50 p-6 rounded-3xl items-start gap-4 border border-slate-200 dark:border-slate-700">
              <div className="bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 p-3 rounded-2xl">
                <HeartAngle size={28} variant="BoldDuotone" />
              </div>
              <div>
                <h3 className="font-bold text-[#202741] dark:text-white text-lg mb-1">Cero Fricción</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Menos papeleo, más tiempo para lo que importa: educar con amor. Diseñamos con un nivel premium y minimalista puro.</p>
              </div>
            </div>

          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 to-sky-500/20 rounded-[3rem] transform rotate-3 scale-105 z-0 blur-xl"></div>
            <img 
              src="https://img.freepik.com/foto-gratis/ninos-felices-aula_23-2148888748.jpg?w=800" 
              alt="Estudiantes felices"
              className="relative z-10 w-full object-cover rounded-[3rem] shadow-2xl border-4 border-white dark:border-slate-800 aspect-[4/3]"
            />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-8 -left-8 bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-xl z-20 border border-slate-100 dark:border-slate-700 flex items-center gap-4"
            >
               <div className="bg-emerald-100 text-emerald-600 p-3 rounded-2xl">
                 <HeartAngle size={28} variant="BoldDuotone" />
               </div>
               <div>
                  <div className="text-2xl font-black text-[#202741] dark:text-white">100%</div>
                  <div className="text-slate-500 text-sm font-semibold">Integración</div>
               </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800/80 dark:to-slate-800 p-10 rounded-[2.5rem] border border-indigo-100 dark:border-slate-700/50 hover:shadow-xl transition-all"
          >
            <div className="bg-indigo-500 text-white w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
              <Rocket size={32} variant="BoldDuotone" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#202741] dark:text-white mb-4">Nuestra Misión</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium">
              Empoderar a toda la comunidad (directivos, profes y padres) con tecnología amigable. Eliminamos el estrés del control de asistencia para que la escuela sea un lugar siempre seguro y genial.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group bg-gradient-to-br from-sky-50 to-teal-50 dark:from-slate-800/80 dark:to-slate-800 p-10 rounded-[2.5rem] border border-sky-100 dark:border-slate-700/50 hover:shadow-xl transition-all"
          >
            <div className="bg-sky-500 text-white w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300">
              <ShieldCheck size={32} variant="BoldDuotone" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#202741] dark:text-white mb-4">Nuestra Visión</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium">
              Ser el estándar de oro en Perú y la región. Demostramos que un software y hardware de nivel industrial puede ser tan intuitivo, lindo y confiable que provoque usarlo todos los días.
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
