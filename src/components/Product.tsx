import { ArrowLeft } from 'lucide-react';
import * as motion from 'motion/react-client';
import { Smartphone, ServerSquare, Database, ShieldUser, ChatRoundDots, Stars } from '@solar-icons/react';

export function Product({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies' | 'about' | 'product') => void }) {
  const features = [
    {
      icon: <Smartphone size={32} variant="BoldDuotone" />,
      title: "Plataforma Web y App",
      description: "Suite completa. Web para el colegio con panel administrativo, y App móvil para que los padres estén siempre conectados.",
      colors: "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
      bgBase: "bg-[#F8FBFF] dark:bg-slate-800/40 border-blue-100 dark:border-blue-500/10"
    },
    {
      icon: <ServerSquare size={32} variant="BoldDuotone" />,
      title: "Módulos Kioscos",
      description: "Kioscos físicos súper resistentes para un registro rápido al entrar y salir, cero aglomeraciones.",
      colors: "bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400",
      bgBase: "bg-[#FCF8FF] dark:bg-slate-800/40 border-purple-100 dark:border-purple-500/10"
    },
    {
      icon: <Database size={32} variant="BoldDuotone" />,
      title: "Tecnología Offline",
      description: "¿Se fue el internet? ¡No pasa nada! Los kioscos funcionan local y sincronizan solitos al volver el WiFi.",
      colors: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400",
      bgBase: "bg-[#F5FDFA] dark:bg-slate-800/40 border-emerald-100 dark:border-emerald-500/10"
    },
    {
      icon: <ShieldUser size={32} variant="BoldDuotone" />,
      title: "Identidad Múltiple",
      description: "Fotochecks QR, tarjetas NFC o Reconocimiento Facial IA. ¡El colegio elige cómo ingresar!",
      colors: "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
      bgBase: "bg-[#FFFBF5] dark:bg-slate-800/40 border-amber-100 dark:border-amber-500/10"
    },
    {
      icon: <ChatRoundDots size={32} variant="BoldDuotone" />,
      title: "Alertas vía WhatsApp",
      description: "Mensaje directo al celular de mamá o papá en el segundo exacto que el alumno ingresa al colegio.",
      colors: "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400",
      bgBase: "bg-[#F6fDF6] dark:bg-slate-800/40 border-green-100 dark:border-green-500/10"
    }
  ];

  return (
    <div className="bg-white dark:bg-[#0A0F1C] min-h-screen pt-12 pb-24 relative overflow-hidden">
      
      {/* Decorative background blobs */}
      <div className="absolute top-40 left-0 w-[400px] h-[400px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl -translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-40 right-0 w-[500px] h-[500px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <button 
          onClick={() => { setView('home'); window.scrollTo(0,0); }}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-brand-light transition-colors mb-12 font-medium"
        >
          <ArrowLeft size={20} />
          Volver al inicio
        </button>

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand dark:text-brand-light text-sm font-bold mb-6 shadow-sm"
          >
            <Stars size={20} variant="BoldDuotone" />
            <span>El Ecosistema Completo</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#202741] dark:text-white leading-[1.1] mb-6"
          >
            Magia en el software,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">poder en el hardware.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium"
          >
            Módulos físicos indestructibles, reconocimiento ultra-rápido y apps que mantienen informadas a las familias en tiempo real. 
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 rounded-[2.5rem] border hover:shadow-xl transition-all duration-300 group ${feature.bgBase}`}
            >
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ${feature.colors}`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#202741] dark:text-white mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] overflow-hidden relative min-h-[300px] shadow-xl group border border-slate-200 dark:border-slate-700/50"
          >
             <img 
              src="https://img.freepik.com/foto-gratis/maestro-ayudando-al-alumno-escuela_23-2148888746.jpg?w=800" 
              alt="Educación interactiva"
              className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
               <h3 className="text-white font-bold text-2xl mb-2 items-center gap-2 flex">
                 Todo fluye. <Stars size={24} variant="BoldDuotone" />
               </h3>
               <p className="text-white/90 text-sm font-medium">Menos filas y papelería, más espacios para educar con tranquilidad.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
