import { useState } from 'react';
import * as motion from 'motion/react-client';
import { AltArrowDown, AltArrowUp } from '@solar-icons/react';

const faqs = [
  {
    question: "¿Qué es InteliCole?",
    answer: "InteliCole es la plataforma educativa integral diseñada para centralizar las áreas académicas, administrativas institucionales y de comunicación en los colegios privados de Lima y el Perú, modernizando toda la gestión escolar."
  },
  {
    question: "¿Cuánto cuesta InteliCole?",
    answer: "Ofrecemos planes adaptados al tamaño y necesidades específicas de cada institución médica. Contáctanos con nuestro asesor para brindarte la propuesta más conveniente y obtener un presupuesto detallado."
  },
  {
    question: "¿Qué áreas y módulos tiene la plataforma?",
    answer: "Nuestra plataforma abarca Área Administrativa (cobros, facturación electrónica), Área Académica (libreta de notas, asistencia, aulas virtuales), Área Social (comunicaciones, mensajería) y Área Institucional (expedientes, reportes)."
  },
  {
    question: "¿Cómo funciona su sincronización con plataformas de terceros?",
    answer: "El sistema se conecta e integra fácilmente con pasarelas de pago locales, herramientas contables y provee facilidades para la emisión electrónica según normativas actuales de SUNAT."
  },
  {
    question: "¿Cuentan con integraciones con otras plataformas o herramientas?",
    answer: "Nos mantenemos en constante evolución, ofreciendo integración con herramientas de Google Workspace, Microsoft y distintos recursos educativos necesarios para facilitar el día a día."
  }
];

export function FAQ() {
  const [openIndex, setIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#081325] transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[40px] text-[#202741] dark:text-white font-medium">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border-t border-slate-200 dark:border-white/10 last:border-b"
              >
                <button 
                  onClick={() => setIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-[17px] text-[#202741] dark:text-slate-200 font-medium pr-4">{faq.question}</span>
                  {isOpen ? (
                    <div className="text-slate-400 dark:text-slate-500 shrink-0"><AltArrowUp size={20} /></div>
                  ) : (
                    <div className="text-slate-400 dark:text-slate-500 shrink-0"><AltArrowDown size={20} /></div>
                  )}
                </button>
                
                {isOpen && (
                  <div className="pb-6 text-slate-600 dark:text-slate-400 text-[16px] leading-relaxed pr-8">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
