import { useEffect, useState } from 'react';
import * as motion from 'motion/react-client';
import { Book, UserRounded, DangerCircle, CalendarAdd, Bell, PieChart, CalendarDate } from '@solar-icons/react';

const modulesList = [
  { id: 'aulas', name: "Aulas", icon: Book, color: "text-blue-500", bg: "bg-blue-100/50 dark:bg-blue-500/20" },
  { id: 'asistencia', name: "Asistencia", icon: UserRounded, color: "text-emerald-500", bg: "bg-emerald-100/50 dark:bg-emerald-500/20" },
  { id: 'incidencias', name: "Incidencias", icon: DangerCircle, color: "text-red-500", bg: "bg-red-100/50 dark:bg-red-500/20" },
  { id: 'citaciones', name: "Citaciones", icon: CalendarAdd, color: "text-purple-500", bg: "bg-purple-100/50 dark:bg-purple-500/20" },
  { id: 'comunicados', name: "Comunicados", icon: Bell, color: "text-amber-500", bg: "bg-amber-100/50 dark:bg-amber-500/20" },
  { id: 'reportes', name: "Reportes", icon: PieChart, color: "text-cyan-500", bg: "bg-cyan-100/50 dark:bg-cyan-500/20" },
  { id: 'calendario', name: "Calendario", icon: CalendarDate, color: "text-indigo-500", bg: "bg-indigo-100/50 dark:bg-indigo-500/20" },
];

const moduleData = {
  aulas: {
    title: "Gestión de Aulas y Cursos",
    desc: "Organiza el material de estudio, planifica las sesiones y administra a los estudiantes de cada grado con total facilidad.",
    areas: ["Área Académica"],
    profiles: ["Directivos", "Docentes", "Auxiliares"],
    features: [
      { title: "Creación y configuración de secciones", img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200" },
      { title: "Asignación de docentes por curso", img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1200" },
      { title: "Publicación de material didáctico", img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1200" },
      { title: "Foros y tareas por aula", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  asistencia: {
    title: "Control de Asistencia",
    desc: "Lleva el registro diario de tardanzas y faltas con alertas en tiempo real para mantener informados a los apoderados.",
    areas: ["Área Académica", "Área Administrativa"],
    profiles: ["Directivos", "Docentes", "Auxiliares"],
    features: [
      { title: "Toma de asistencia rápida por docente", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200" },
      { title: "Justificación de inasistencias online", img: "https://images.unsplash.com/photo-1450101499163-c8848c66cb85?auto=format&fit=crop&q=80&w=1200" },
      { title: "Reporte de tardanzas al padre", img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1200" },
      { title: "Estadísticas visuales de asistencia", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  incidencias: {
    title: "Registro de Incidencias",
    desc: "Anota el comportamiento y situaciones puntuales de los alumnos de manera confidencial, permitiendo un seguimiento integral.",
    areas: ["Área Social", "Área Académica"],
    profiles: ["Directivos", "Docentes", "Auxiliares"],
    features: [
      { title: "Registro de méritos y deméritos", img: "https://images.unsplash.com/photo-1450101499163-c8848c66cb85?auto=format&fit=crop&q=80&w=1200" },
      { title: "Notificaciones estructuradas a padres", img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1200" },
      { title: "Seguimiento psicológico / tutorial", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1200" },
      { title: "Reportes conductuales por alumno", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  citaciones: {
    title: "Citaciones y Reuniones",
    desc: "Agenda reuniones fácilmente con los apoderados y mantén un registro de los acuerdos firmados.",
    areas: ["Área Social", "Área Institucional"],
    profiles: ["Directivos", "Docentes", "Auxiliares", "Apoderados"],
    features: [
      { title: "Programación de citas virtuales o físicas", img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=1200" },
      { title: "Confirmación de asistencia online", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200" },
      { title: "Registro de actas y acuerdos logrados", img: "https://images.unsplash.com/photo-1450101499163-c8848c66cb85?auto=format&fit=crop&q=80&w=1200" },
      { title: "Recordatorios automáticos vía App", img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  comunicados: {
    title: "Comunicados Oficiales",
    desc: "Envía comunicados y archivos a toda la comunidad educativa. Con control de lectura y notificaciones inmediatas.",
    areas: ["Área Social", "Área Institucional"],
    profiles: ["Directivos", "Docentes", "Apoderados"],
    features: [
      { title: "Muro de noticias institucional", img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200" },
      { title: "Envío de circulares con firma de lectura", img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200" },
      { title: "Segmentación por grados o secciones", img: "https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=1200" },
      { title: "Mensajería directa y privada", img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  reportes: {
    title: "Reportes Inteligentes",
    desc: "Toma decisiones basadas en datos. Genera al instante información académica, conductual y financiera del colegio.",
    areas: ["Área Administrativa", "Área Académica"],
    profiles: ["Directivos", "Docentes"],
    features: [
      { title: "Libretas de notas automatizadas", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200" },
      { title: "Reporte de ingresos, pensiones y moras", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" },
      { title: "Estadísticas de matrícula por nivel", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" },
      { title: "Exportación de data consolidada", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200" }
    ]
  },
  calendario: {
    title: "Calendario de Actividades",
    desc: "Centraliza los eventos importantes, exámenes y actividades extracurriculares en un espacio visible por todos.",
    areas: ["Área Institucional", "Área Académica"],
    profiles: ["Directivos", "Docentes", "Auxiliares", "Apoderados"],
    features: [
      { title: "Cronograma de actividades por grado", img: "https://images.unsplash.com/photo-1506784951209-4519210c85c2?auto=format&fit=crop&q=80&w=1200" },
      { title: "Visualización de fechas cívicas", img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1200" },
      { title: "Rol de evaluaciones programadas", img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=1200" },
      { title: "Sincronización con eventos móviles", img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=1200" }
    ]
  }
};

export function Modules() {
  const [activeTab, setActiveTab] = useState<keyof typeof moduleData>('aulas');
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  // Reset active module index when tab changes
  useEffect(() => {
    setActiveFeatureIdx(0);
  }, [activeTab]);

  return (
    <section className="py-24 bg-white dark:bg-[#081325]" id="modulos">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[40px] leading-tight mb-4 tracking-tight">
            Nuestros <span className="font-extrabold text-[#202741] dark:text-white">Módulos</span> al detalle
          </h2>
          <p className="text-[17px] text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Descubre las características de cada módulo en nuestra plataforma y conoce exactamente cómo benefician a cada perfil de tu escuela.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
          
          {/* Sidebar / List (Left side) */}
          <div className="w-full lg:w-[280px] shrink-0 flex flex-col gap-2.5 lg:sticky lg:top-24">
            {modulesList.map((module) => (
              <button 
                onClick={() => setActiveTab(module.id as keyof typeof moduleData)}
                key={module.name} 
                className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border transition-all ${
                  activeTab === module.id 
                    ? 'bg-white shadow-[0_4px_20px_rgb(0,0,0,0.04)] border-[#0044CC]/20 dark:bg-slate-800 dark:border-[#3366FF]/30' 
                    : 'bg-slate-50/50 border-transparent hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${module.bg} ${module.color}`}>
                    <module.icon size={20} weight={activeTab === module.id ? "Bold" : "BoldDuotone"} color="currentColor" />
                  </div>
                  <span className={`text-[15px] font-bold ${
                    activeTab === module.id 
                      ? 'text-[#202741] dark:text-white' 
                      : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {module.name}
                  </span>
                </div>
                {activeTab === module.id && (
                  <motion.div layoutId="active-module-indicator">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#0044CC] dark:text-[#3366FF]">
                      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* Content (Right side) */}
          <div className="flex-1 w-full bg-[#FAFAFA] dark:bg-[#111A30] rounded-[32px] p-6 lg:p-8 border border-slate-100 dark:border-white/5">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              {/* Main Image View */}
              <div className="w-full relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-900 aspect-[16/9] md:aspect-[2/1] lg:aspect-[21/9] flex flex-col">
                {/* Mockup browser bar */}
                <div className="h-10 shrink-0 border-b border-slate-100 dark:border-slate-800 flex items-center px-4 md:px-5 gap-2 bg-slate-50 dark:bg-slate-900 w-full">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700/80"></div>
                  
                  {/* Pseudo URL bar */}
                  <div className="ml-4 flex-1 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded max-w-sm flex items-center px-3 opacity-80">
                      <span className="text-[10px] text-slate-500 font-mono tracking-tight">app.intelicole.com/dashboard/{activeTab}</span>
                  </div>
                </div>
                
                <div className="flex-1 w-full relative bg-slate-100 dark:bg-slate-900/50">
                  <motion.img 
                    key={`${activeTab}-${activeFeatureIdx}`}
                    initial={{ opacity: 0, filter: 'blur(8px)', scale: 1.02 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    src={moduleData[activeTab].features[activeFeatureIdx].img} 
                    alt={moduleData[activeTab].features[activeFeatureIdx].title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Soft overlay gradient */}
                  <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] pointer-events-none"></div>
                </div>
              </div>
              
              {/* Feature Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                {moduleData[activeTab].features.map((feature, idx) => {
                  const isActive = activeFeatureIdx === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveFeatureIdx(idx)}
                      className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-left transition-all duration-200 border ${
                        isActive 
                          ? 'bg-white border-[#0044CC]/20 shadow-[0_2px_15px_rgb(0,0,0,0.04)] dark:bg-slate-800 dark:border-[#0044CC]/40' 
                          : 'bg-transparent border-slate-200/60 hover:bg-white hover:border-[#0044CC]/10 hover:shadow-sm dark:border-slate-700/60 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                        isActive 
                          ? 'bg-[#0044CC] border-[#0044CC] text-white dark:bg-[#3366FF] dark:border-[#3366FF] dark:text-white' 
                          : 'border-slate-300 text-transparent dark:border-slate-600'
                      }`}>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-[15px] ${isActive ? 'font-semibold text-[#202741] dark:text-white' : 'font-medium text-slate-600 dark:text-slate-400'}`}>
                        {feature.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
