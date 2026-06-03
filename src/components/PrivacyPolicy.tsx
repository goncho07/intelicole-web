import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicy({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies') => void }) {
  return (
    <div className="bg-white dark:bg-[#0A0F1C] min-h-screen pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => setView('home')}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand dark:hover:text-brand-light transition-colors mb-8 font-medium"
        >
          <ArrowLeft size={20} />
          Volver al inicio
        </button>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <h1 className="text-3xl md:text-4xl font-bold text-[#202741] dark:text-white mb-4">
            Términos de Uso, Política de Privacidad y Eliminación de Datos de InteliCole
          </h1>
          <p className="text-slate-500 mb-8 font-medium">Última actualización: 29 de mayo de 2026</p>

          <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
            ¡Hola ☺, bienvenido a la Política de Privacidad y Términos de Uso de INTELICOLE!
          </p>

          <p className="text-slate-700 dark:text-slate-300 mb-6">
            InteliCole se interesa en la privacidad del VISITANTE, la INSTITUCIÓN EDUCATIVA y de los USUARIOS AUTORIZADOS; por ende, estamos totalmente comprometidos con la protección de su información personal y con su correcto uso, en cumplimiento de la ley N° 29733, Ley de Protección de Datos Personales, su reglamento y sus modificaciones, que regulan el tratamiento de datos personales en nuestro país (Perú). Esta política describe cómo podemos recopilar y utilizar la información, así como los derechos y las opciones disponibles para nuestros usuarios con respecto a dicha información.
          </p>

          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Le recomendamos encarecidamente que lea esta política y se asegure de comprenderla completamente antes de acceder a o utilizar cualquiera de nuestros servicios.
          </p>

          <div className="bg-brand/5 dark:bg-brand/10 border-l-4 border-brand p-4 rounded-r-lg mb-8">
            <h3 className="text-brand dark:text-brand-light font-bold mb-2">#FacilitoconInteliCole</h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm">
              El presente documento describe nuestras prácticas de privacidad y términos de uso. Es menester precisar que, con el solo acceso y al aceptar nuestras políticas, nos brinda su consentimiento para tratar sus datos personales con fines académicos y de gestión.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">1. Aceptación de los Términos y Uso del Sistema</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Al acceder y utilizar este Sistema de Asistencia de InteliCole, usted acepta estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, no podrá utilizar el servicio.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            El sistema está diseñado exclusivamente para el uso del personal autorizado (docentes, auxiliares, directivos y padres de familia) de instituciones educativas, tales como la I.E. 6049 Ricardo Palma. Está estrictamente prohibido:
          </p>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Compartir credenciales de acceso.</li>
            <li>Intentar vulnerar la seguridad del sistema.</li>
            <li>Hacer uso indebido de la información contenida.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">2. ¿Qué información recopilamos?</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Antes, debemos definir bajo qué modalidad se puede acceder y/o usar InteliCole:
          </p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>VISITANTE:</strong> Persona que visita la web de InteliCole con el fin de requerir información comercial o técnica.</li>
            <li><strong>INSTITUCIÓN EDUCATIVA:</strong> Entidad que adquiere los servicios de InteliCole para la gestión de su comunidad.</li>
            <li><strong>USUARIO AUTORIZADO (Activo):</strong> Son los docentes, auxiliares, directivos, estudiantes y padres de familia que son autorizados por la Institución Educativa para acceder al sistema.</li>
          </ul>
          
          <h3 className="text-xl font-medium text-[#202741] dark:text-white mb-3">Privacidad y Datos Personales Recopilados:</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            InteliCole se compromete a proteger la privacidad de los usuarios. Los datos se cifran en tránsito de forma segura (HTTPS) y se utilizarán únicamente con fines académicos y de gestión de asistencia. Para el correcto funcionamiento de la plataforma y la aplicación móvil, recolectamos los siguientes datos:
          </p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>Información Personal:</strong> Nombre completo y dirección de correo electrónico para la autenticación y login.</li>
            <li><strong>Identificadores:</strong> ID del dispositivo móvil para el envío de notificaciones sobre el ingreso/salida de los alumnos.</li>
          </ul>

          <div className="bg-brand/5 dark:bg-brand/10 border-l-4 border-brand p-4 rounded-r-lg mb-8">
            <h3 className="text-brand dark:text-brand-light font-bold mb-2">#FacilitoconInteliCole</h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm">
              Recopilamos Información Personal básica (nombre, correo e ID de dispositivo) estrictamente necesaria para que la aplicación de asistencia y notificaciones funcione de manera segura.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">3. ¿Cómo recolectamos dicha información?</h2>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>A través del uso de los servicios:</strong> Cuando utiliza nuestros servicios, descarga y utiliza la aplicación móvil de InteliCole, o interactúa con el sistema de asistencia.</li>
            <li><strong>Información proporcionada voluntariamente:</strong> La Información Personal que nos proporciona cuando se registra, se autentica o se comunica con nosotros para soporte.</li>
            <li><strong>A través de la Institución Educativa:</strong> Recopilamos información proporcionada por las administraciones de los colegios (ej. I.E. 6049 Ricardo Palma) para habilitar las cuentas de los usuarios autorizados.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">4. ¿Por qué recolectamos dicha información?</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">Recopilamos dicha información para los siguientes fines:</p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Para operar el Sistema de Asistencia y enviar notificaciones en tiempo real sobre el ingreso/salida de los alumnos.</li>
            <li>Para garantizar que el uso del sistema se limite exclusivamente al personal autorizado.</li>
            <li>Para suministrar asistencia al cliente y soporte técnico.</li>
            <li>Para mejorar la seguridad de los datos y prevenir accesos no autorizados.</li>
            <li>Para cumplir con las leyes y normativas aplicables.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-8 italic">
            Recordar que los padres de familia y/o apoderados deben supervisar las actividades de los menores de edad en todo momento. InteliCole no será responsable por el mal uso de las credenciales por parte de los usuarios.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">5. ¿Dónde almacenamos su información?</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            La Información Personal procesada por InteliCole se mantiene asegurada en servidores que cumplen con los estándares de la industria tecnológica. Todos los datos se cifran en tránsito de forma segura (HTTPS). Mantenemos el compromiso de proteger su información conforme a las normativas de protección de datos aplicables en Perú y las exigencias de seguridad móvil.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">6. Compartir información personal con terceros</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            InteliCole no vende ni comercializa su Información Personal. Solo podemos compartir su información con terceros (o permitirles el acceso) en las siguientes instancias:
          </p>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>Servicios de infraestructura de terceros:</strong> Proveedores de alojamiento (hosting), envío de notificaciones push, y seguridad cibernética, quienes únicamente acceden a los datos para facilitar el funcionamiento de InteliCole.</li>
            <li><strong>Deberes legales:</strong> Si creemos de buena fe que la ley, un procedimiento judicial o una orden lo requiere.</li>
            <li><strong>Protección y seguridad:</strong> Para proteger los derechos, la propiedad o la seguridad personal de InteliCole y de la comunidad educativa.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">7. Procedimiento para la Eliminación de Cuentas y Datos</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            De acuerdo con las políticas de Google Play y las normativas de protección de datos, cualquier usuario tiene el derecho de solicitar la eliminación definitiva de su cuenta y sus datos asociados.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-4">Para solicitar la baja, el usuario debe:</p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Enviar un correo electrónico a: <strong>angelvega0724@gmail.com</strong>.</li>
            <li>Indicar en el asunto: <strong>Solicitud de eliminación de cuenta - InteliCole</strong>.</li>
            <li>Detallar su nombre completo y el correo electrónico con el que inicia sesión.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-6">
            El equipo técnico procesará la solicitud y borrará de forma permanente la cuenta, nombres, correos y registros de asistencia de los servidores en un plazo máximo de 48 horas.
          </p>

          <div className="bg-brand/5 dark:bg-brand/10 border-l-4 border-brand p-4 rounded-r-lg mb-8">
            <h3 className="text-brand dark:text-brand-light font-bold mb-2">#FacilitoconInteliCole</h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm">
              Usted tiene el control. Si desea que sus datos y cuenta sean eliminados permanentemente de nuestro sistema, solo envíe un correo y lo resolveremos en un máximo de 48 horas.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">8. Retención y Seguridad de la información</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Podemos conservar su Información Personal durante el tiempo que su cuenta esté activa en la institución educativa o cuando sea necesario para ofrecerle nuestros servicios. Hemos implementado medidas de seguridad (como el protocolo HTTPS) para proteger los datos; sin embargo, lo invitamos a proteger sus credenciales de acceso y no compartirlas con terceros.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">9. Propiedad Intelectual</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Todo el contenido, diseño y código de la plataforma y aplicaciones móviles son propiedad exclusiva de InteliCole. Queda estrictamente prohibida su reproducción total o parcial sin autorización expresa.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">10. Actualizaciones y Contacto</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Podemos actualizar estos Términos de Uso y Política de Privacidad según sea requerido por la ley o para reflejar cambios en nuestras prácticas.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Si tiene alguna pregunta, sugerencia o desea ejercer cualquiera de sus derechos, no dude en contactarnos. ¡Nos encantaría escucharlo!
          </p>
          
          <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-6 rounded-xl">
            <p className="text-slate-900 dark:text-white font-medium mb-1">Correo de contacto y soporte:</p>
            <a href="mailto:intelicolelocambiatodo@gmail.com" className="text-brand dark:text-brand-light hover:underline font-medium text-lg">
              intelicolelocambiatodo@gmail.com
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
