import * as motion from 'motion/react-client';

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-brand-light -z-10 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-10 lg:pr-12"
          >
            <h2 className="text-4xl md:text-[56px] font-extrabold text-slate-900 tracking-tight leading-[1.05]">
              Lleva tu colegio al <span className="text-brand">siguiente nivel</span> digital
            </h2>
            <p className="text-xl text-slate-700 leading-relaxed font-semibold">
              Completa el formulario y un líder tecnológico te contactará para agendar una demostración en vivo de la plataforma InteliCole.
            </p>
            
            <div className="flex items-center gap-6 p-8 rounded-[2rem] bg-white border-2 border-slate-100 shadow-xl shadow-brand/5 mt-4">
              <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/School/3D/school_3d.png" alt="School" className="w-16 h-16 drop-shadow-md"/>
              <div>
                <p className="font-extrabold text-slate-900 text-[20px] mb-1">Diseñado para LATAM</p>
                <p className="text-brand-dark font-bold text-[16px]">Soporte local en Lima y migración asistida.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border-4 border-slate-50 relative"
          >
            <div className="absolute -top-6 -right-6">
              <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Envelope/3D/envelope_3d.png" alt="Mail" className="w-20 h-20 drop-shadow-xl z-20"/>
            </div>

            <h3 className="text-3xl font-extrabold text-slate-900 mb-10">Solicitud Comercial</h3>
            <form className="space-y-7" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3">
                <label htmlFor="school" className="font-bold text-slate-700 block text-[15px]">Nombre de la Institución</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                     <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/School/3D/school_3d.png" className="w-6 h-6 grayscale opacity-80" alt="I"/>
                  </div>
                  <input 
                    type="text" 
                    id="school"
                    className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand-muted transition-all outline-none text-slate-900 min-h-[60px] font-semibold text-lg"
                    placeholder="Colegio / Institución" 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label htmlFor="name" className="font-bold text-slate-700 block text-[15px]">Nombre del Directivo</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                     <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Person/3D/person_3d.png" className="w-6 h-6 grayscale opacity-80" alt="U"/>
                  </div>
                  <input 
                    type="text" 
                    id="name"
                    className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand-muted transition-all outline-none text-slate-900 min-h-[60px] font-semibold text-lg"
                    placeholder="Nombre completo" 
                    required 
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-7">
                <div className="space-y-3">
                  <label htmlFor="email" className="font-bold text-slate-700 block text-[15px]">Correo Institucional</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                       <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Envelope/3D/envelope_3d.png" className="w-6 h-6 grayscale opacity-80" alt="E"/>
                    </div>
                    <input 
                      type="email" 
                      id="email"
                      className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand-muted transition-all outline-none text-slate-900 min-h-[60px] font-semibold text-lg"
                      placeholder="correo@edu.pe" 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label htmlFor="phone" className="font-bold text-slate-700 block text-[15px]">WhatsApp</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                       <img src="https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Telephone%20receiver/3D/telephone_receiver_3d.png" className="w-6 h-6 grayscale opacity-80" alt="P"/>
                    </div>
                    <input 
                      type="tel" 
                      id="phone"
                      className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-slate-200 focus:border-brand focus:ring-4 focus:ring-brand-muted transition-all outline-none text-slate-900 min-h-[60px] font-semibold text-lg"
                      placeholder="999 999 999" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-2xl font-extrabold text-[17px] tracking-wide transition-all min-h-[64px] shadow-xl shadow-brand/30 mt-6 md:-mb-2"
              >
                Solicitar Demostración
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
