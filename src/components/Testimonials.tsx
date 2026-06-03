import * as motion from 'motion/react-client';

const testimonials = [
  {
    content: "«InteliCole está alineada con nuestra filosofía de innovación y mejora continua.»",
    author: "Mariela Velazquez",
    role: "Líder de Innovación Colegio Cruz Saco",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600",
    isAccent: false
  },
  {
    content: "«InteliCole facilitó la organización y digitalización de toda nuestra institución de forma increíble.»",
    author: "Vaneza Urueta",
    role: "Colegio Smiley Kids",
    image: "https://images.unsplash.com/photo-1508214751196-bfd1406cb993?auto=format&fit=crop&q=80&w=600",
    isAccent: false
  },
  {
    content: "«InteliCole es sin duda una de las plataformas educativas más completas del mercado actual.»",
    author: "Fernando Armas",
    role: "Promotor Kinder King",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    isAccent: false
  },
  {
    content: "«InteliCole ofrece una excelente gestión escolar y un soporte constante. Totalmente recomendados para modernizar la administración escolar.»",
    author: "Jonel Córdova",
    role: "Promotor Colegio San José",
    image: "",
    isAccent: true
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-[#081325] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-[32px] md:text-[44px] leading-tight mb-4 text-[#202741] dark:text-white">
            <span className="font-extrabold">Simplificamos la gestión escolar</span>, los colegios lo confirman
          </h2>
          <p className="text-[22px] text-slate-500 dark:text-slate-400 italic font-light tracking-wide">
            Llevamos tecnología accesible a todos los que buscan un cambio en su institución
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-3xl overflow-hidden aspect-[4/5] flex flex-col justify-end p-8 ${
                testimonial.isAccent 
                ? 'bg-[#EEFDB3] dark:bg-[#DBF28F]' 
                : 'bg-slate-900 shadow-md'
              }`}
            >
              {!testimonial.isAccent && testimonial.image && (
                <>
                  <img src={testimonial.image} alt={testimonial.author} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1629]/95 via-[#0d1629]/40 to-transparent"></div>
                </>
              )}
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div></div>
                <div>
                  <p className={`text-[19px] mb-8 leading-snug ${testimonial.isAccent ? 'text-[#1E2911] font-medium' : 'text-white font-medium'}`}>
                    {testimonial.content}
                  </p>
                  <div>
                    <p className={`font-extrabold text-[15px] ${testimonial.isAccent ? 'text-[#1E2911]' : 'text-white'}`}>
                      {testimonial.author}
                    </p>
                    <p className={`text-[14px] leading-tight mt-1 ${testimonial.isAccent ? 'text-[#1E2911]/80 font-medium' : 'text-white/80 font-medium'}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
