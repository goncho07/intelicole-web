import * as motion from 'motion/react-client';
import { ClockCircle, Layers, Bolt, GraphUp } from '@solar-icons/react';

const benefits = [
  {
    title: "Ahorra Tiempo",
    desc: "Ahorra hasta 80 horas de trabajo administrativo mensual en tu colegio.",
    icon: ClockCircle,
    color: "text-blue-600",
    bg: "bg-blue-100"
  },
  {
    title: "Solución Todo en Uno",
    desc: "Mantén el control de todas las operaciones de tu colegio en cualquier momento y lugar.",
    icon: Layers,
    color: "text-red-500",
    bg: "bg-red-100"
  },
  {
    title: "Mejora los Flujos",
    desc: "Optimiza tareas y mejora la colaboración entre docentes, padres y directivos.",
    icon: Bolt,
    color: "text-amber-500",
    bg: "bg-amber-100"
  },
  {
    title: "Mayores Ingresos",
    desc: "Mejores recursos y gestión eficiente conducen a un incremento en la retención y facturación.",
    icon: GraphUp,
    color: "text-emerald-500",
    bg: "bg-emerald-100"
  }
];

export function Benefits() {
  return (
    <section className="relative py-12 bg-surface dark:bg-[#0A1220] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#112A46] dark:text-white shrink-0">
            ¿Por qué InteliCole?
          </h2>

          <div className="flex flex-wrap justify-center lg:justify-end gap-4 md:gap-6 w-full">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className={`flex items-center gap-3 px-6 py-4 rounded-full ${benefit.bg} dark:bg-white/5 border border-transparent dark:border-white/10`}
                >
                  <Icon size={32} weight="BoldDuotone" className={benefit.color} />
                  <h3 className={`text-xl font-extrabold ${benefit.color} dark:text-white whitespace-nowrap`}>
                    {benefit.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
