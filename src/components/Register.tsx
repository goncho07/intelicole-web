import { useState } from 'react';
import * as motion from 'motion/react-client';

export function Register({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies') => void }) {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white dark:bg-[#0A0F1C] flex max-h-[calc(100vh-80px)] overflow-hidden">
      
      {/* LEFT SIDE: Content */}
      <div className="hidden lg:flex w-1/2 bg-slate-50 dark:bg-[#111A30] flex-col justify-center items-center p-12 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-xl w-full"
        >
          <div className="flex gap-4 mb-10 overflow-hidden rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1629] p-6">
             {/* Mock apps visual */}
             <div className="flex-1 w-1/3 aspect-[9/16] border-2 border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden relative bg-slate-50 dark:bg-slate-800">
               <div className="h-6 border-b border-slate-100 dark:border-slate-700 font-medium text-[10px] flex items-center px-2">Noticias</div>
               <div className="p-2 flex flex-col gap-2">
                 <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
                 <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
               </div>
             </div>
             <div className="flex-1 w-1/3 aspect-[9/16] border-2 border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden relative bg-slate-50 dark:bg-slate-800">
               <div className="h-6 border-b border-slate-100 dark:border-slate-700 font-medium text-[10px] flex items-center px-2">Chat</div>
               <div className="p-2 flex flex-col gap-2">
                 <div className="h-8 bg-brand/20 dark:bg-brand/40 rounded-full w-3/4"></div>
                 <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4 ml-auto"></div>
                 <div className="h-8 bg-brand/20 dark:bg-brand/40 rounded-full w-full"></div>
               </div>
             </div>
             <div className="flex-1 w-1/3 aspect-[9/16] border-2 border-slate-100 dark:border-slate-700 rounded-xl overflow-hidden relative bg-slate-50 dark:bg-slate-800">
               <div className="h-6 border-b border-slate-100 dark:border-slate-700 font-medium text-[10px] flex items-center px-2">Agenda</div>
               <div className="p-2 flex flex-col gap-2">
                 <div className="h-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-md"></div>
                 <div className="h-16 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/50 rounded-md"></div>
               </div>
             </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
            Chat, Noticias, Agenda, Perfil y Apps
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Comunica a todo tu colegio y a tus padres de familia, dentro de una misma plataforma.
          </p>
          
          <ul className="space-y-4">
            {[
              "Chat, grupos, agenda y comunicados.",
              "Noticias, comentarios e interacciones.",
              "De fácil acceso por roles y usuarios.",
              "Incluye ubicación de hogar en el mapa."
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-800 dark:text-slate-200 font-medium">
                <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* RIGHT SIDE: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 md:p-16 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-[40px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Crea tu cuenta.
            </h2>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-between mb-10 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-slate-200 dark:bg-slate-700 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center gap-2 bg-white dark:bg-[#0A0F1C] px-2 text-brand">
              <div className="w-6 h-6 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center text-xs font-bold">1</div>
              <span className="text-[11px] font-bold">Personal</span>
            </div>
            
            <div className="relative z-10 flex flex-col items-center gap-2 bg-white dark:bg-[#0A0F1C] px-2 text-slate-400">
              <div className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-slate-400 flex items-center justify-center text-xs font-bold">2</div>
              <span className="text-[11px] font-bold">Institucional</span>
            </div>
            
            <div className="relative z-10 flex flex-col items-center gap-2 bg-white dark:bg-[#0A0F1C] px-2 text-slate-400">
              <div className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0A0F1C] text-slate-400 flex items-center justify-center text-xs font-bold">3</div>
              <span className="text-[11px] font-bold">Validación</span>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Nombre completo *</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A30] focus:outline-none focus:border-brand transition-colors text-slate-900 dark:text-white"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Ingresa tu correo institucional *</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-900 dark:border-white bg-white dark:bg-[#111A30] focus:outline-none focus:border-brand transition-colors text-slate-900 dark:text-white shadow-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Cargo *</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A30] focus:outline-none focus:border-brand transition-colors text-slate-900 dark:text-white appearance-none">
                  <option>Dueño(a)</option>
                  <option>Director(a)</option>
                  <option>Promotor(a)</option>
                  <option>Administrador(a)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Tel. o celular</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A30] focus:outline-none focus:border-brand transition-colors text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <input type="checkbox" id="terms" className="w-5 h-5 rounded border-gray-300 text-brand focus:ring-brand" />
              <label htmlFor="terms" className="text-sm text-slate-600 dark:text-slate-400">
                Acepto las <a href="#" className="underline hover:text-brand">políticas, los términos y condiciones.</a>
              </label>
            </div>

            <div className="pt-8 flex justify-end">
              <button className="px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 hover:border-slate-900 dark:hover:border-white text-slate-900 dark:text-white font-bold transition-all flex items-center gap-2 group">
                Siguiente
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </motion.div>
      </div>

    </div>
  );
}
