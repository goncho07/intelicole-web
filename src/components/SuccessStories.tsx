import * as motion from 'motion/react-client';

const stories = [
  {
    id: 1,
    school: "I.E 6049 Ricardo Palma",
    content: "«El sistema ha optimizado significativamente nuestra gestión administrativa y la comunicación con los padres de familia de la I.E 6049 Ricardo Palma. Una herramienta indispensable para la educación actual que ha transformado la manera en que operamos diariamente.»",
    director: "Hetwer Gummer",
    role: "Director",
    profilePic: "https://pbs.twimg.com/profile_images/571735493676810240/K90sSm9M_400x400.jpeg",
    isAccent: false
  },
  {
    id: 2,
    school: "Colegio Cruz Saco",
    content: "«InteliCole nos permitió dar el salto a la modernización digital. La plataforma nos ha facilitado la organización integral del colegio y nos ofrece una interfaz muy fácil de usar para todos los docentes.»",
    director: "Mariela Velazquez",
    role: "Directora",
    profilePic: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600",
    isAccent: false
  },
  {
    id: 3,
    school: "Colegio San José",
    content: "«Excelente gestión escolar y un soporte constante. Gracias a InteliCole hemos mejorado los tiempos de respuesta y ahora la comunidad escolar está más conectada que nunca.»",
    director: "Jonel Córdova",
    role: "Promotor",
    profilePic: "",
    isAccent: true
  }
];

export function SuccessStories() {
  return (
    <section className="py-24 bg-white dark:bg-[#081325] transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[32px] md:text-[44px] leading-tight mb-4 text-[#202741] dark:text-white"
          >
            <span className="font-extrabold">Simplificamos la gestión escolar</span>, los colegios lo confirman
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[22px] text-slate-500 dark:text-slate-400 italic font-light tracking-wide"
          >
            Llevamos tecnología accesible a todos los que buscan un cambio en su institución
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {stories.map((story, idx) => (
            <motion.div 
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-3xl overflow-hidden aspect-[4/5] flex flex-col justify-end p-8 ${
                story.isAccent 
                ? 'bg-[#EEFDB3] dark:bg-[#DBF28F]' 
                : 'bg-slate-900 shadow-md'
              }`}
            >
              {!story.isAccent && story.profilePic && (
                <>
                  <img src={story.profilePic} alt={story.director} className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1629]/95 via-[#0d1629]/40 to-transparent"></div>
                </>
              )}
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div></div>
                <div>
                  <p className={`text-[19px] mb-8 leading-snug ${story.isAccent ? 'text-[#1E2911] font-medium' : 'text-white font-medium'}`}>
                    {story.content}
                  </p>
                  <div>
                    <p className={`font-extrabold text-[15px] ${story.isAccent ? 'text-[#1E2911]' : 'text-white'}`}>
                      {story.director}
                    </p>
                    <p className={`text-[14px] leading-tight mt-1 ${story.isAccent ? 'text-[#1E2911]/80 font-medium' : 'text-white/80 font-medium'}`}>
                      {story.role} {story.school}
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
