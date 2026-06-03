import { ArrowLeft } from 'lucide-react';

export function Cookies({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies') => void }) {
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
          <h1 className="text-3xl md:text-4xl font-bold text-[#202741] dark:text-white mb-8">
            Política de Cookies de InteliCole
          </h1>

          <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
            ¡Hola ☺, bienvenido a la Política de Cookies de InteliCole!
          </p>

          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Nuestra Política de Cookies tiene por finalidad informarte de forma clara y completa sobre el funcionamiento y la finalidad de las cookies que se utilizan en la página web y en el Sistema Integral de Asistencia Escolar de InteliCole (en adelante, la "Plataforma"). En caso desees obtener mayor información sobre el uso de cookies en nuestro sistema, puedes remitir un correo electrónico a <strong>angelvega0724@gmail.com</strong>.
          </p>

          <div className="bg-brand/5 dark:bg-brand/10 border-l-4 border-brand p-4 rounded-r-lg mb-8">
            <h3 className="text-brand dark:text-brand-light font-bold mb-2">#FacilitoconInteliCole</h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm">
              Este documento explica qué son las cookies, para qué las usamos y cómo puedes gestionarlas. Al navegar en nuestra plataforma, aceptas el uso de cookies para mejorar tu experiencia, pero siempre tienes el control para desactivarlas si así lo prefieres.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">1. ¿Qué son las Cookies?</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Una cookie es un pequeño archivo de texto que se descarga en tu equipo terminal o dispositivo (ordenador, tablet o teléfono móvil) con la finalidad de almacenar datos que podrán ser actualizados y recuperados por la entidad responsable de su instalación.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Nuestra Plataforma utiliza “cookies” con la finalidad principal de recabar información acerca de su funcionamiento y el uso que le dan nuestros usuarios (instituciones educativas, docentes, padres de familia, etc.).
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Nosotros no almacenamos información sensible de identificación personal como tu dirección exacta, contraseñas, o los datos de tu tarjeta de crédito/débito en las cookies que utilizamos.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">2. Finalidad</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Las cookies pueden recabar información sobre tus visitas a nuestra Plataforma, la frecuencia y duración de estas, las páginas visionadas y el tiempo que has estado navegando. Te informamos de que podemos utilizar cookies con la finalidad de:
          </p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Identificar problemas técnicos para mejorar y optimizar nuestra Plataforma.</li>
            <li>Facilitar tu navegación en nuestro sistema (por ejemplo, mantener tu sesión activa sin tener que iniciar sesión a cada momento).</li>
            <li>Proporcionarte una mejor y más rápida experiencia en su uso.</li>
            <li>Distinguirte de otros usuarios y resguardar la seguridad de tu cuenta.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Asimismo, solicitamos tu consentimiento para utilizar cookies que nos permitan obtener más información acerca de tus preferencias y personalizar nuestra Plataforma para ajustarla a tus necesidades.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">3. Clases de cookies</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">Nuestra Plataforma utiliza cookies propias y de terceros con diferentes finalidades. Concretamente:</p>
          
          <h3 className="text-xl font-medium text-[#202741] dark:text-white mb-3">A. Cookies propias</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Son aquellas enviadas a tu dispositivo y gestionadas exclusivamente por INTELICOLE para el correcto y seguro funcionamiento de la Plataforma. Estas cookies permanecen en tu navegador y nos permiten identificarte como usuario recurrente, controlar tu sesión de usuario tras el login, recordar la configuración de tus preferencias, y reconocerte para ofrecerte los módulos correspondientes a tu rol (administrador, docente, apoderado).
          </p>

          <h3 className="text-xl font-medium text-[#202741] dark:text-white mb-3">B. Cookies de terceros</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Las cookies de terceros son aquellas establecidas por un dominio diferente al de nuestra Plataforma, operadas por proveedores de servicios tecnológicos aliados. En InteliCole utilizamos principalmente:
          </p>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-4">
            <li><strong>Cookies Técnicas y de Infraestructura:</strong> Te permiten navegar a través de la Plataforma y utilizar los servicios en ella disponibles de manera segura. Nos ayudan a controlar la comunicación de datos, proteger los servidores en la nube, acelerar la carga de la página y garantizar la conexión cifrada (ej. servicios de alojamiento y seguridad web).</li>
            <li><strong>Cookies Analíticas:</strong> Utilizamos herramientas como Google Analytics, un servicio de análisis web de Google que nos permite entender cómo interactúan los usuarios con la Plataforma. Habilita cookies para recopilar información de forma anónima (como el origen del tráfico) y elaborar informes de tendencias de uso sin identificar personalmente a los usuarios individuales.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">4. Consentimiento y Gestión de Cookies</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Al navegar y continuar en nuestra Plataforma, estarás consintiendo el uso de las cookies antes enunciadas en las condiciones contenidas en la presente Política de Cookies.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Te informamos de que, dado que algunas cookies no son estrictamente necesarias para el uso básico de nuestra web informativa, puedes bloquearlas o deshabilitarlas a través de la configuración de tu navegador. Si las bloqueas o deshabilitas, podrás seguir usando nuestra Plataforma, aunque el uso de algunos de los servicios internos de gestión escolar podrá verse limitado, requerir inicios de sesión constantes y, por tanto, tu experiencia será menos satisfactoria.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Si deseas revocar tu consentimiento informado respecto a nuestra política de cookies, deberás eliminarlas en tu dispositivo a través de la configuración de tu navegador de internet. A continuación, te dejamos los enlaces de los distintos navegadores que informan sobre cómo gestionar las cookies:
          </p>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>Google Chrome</strong></li>
            <li><strong>Mozilla Firefox</strong></li>
            <li><strong>Microsoft Edge / Explorer</strong></li>
            <li><strong>Apple Safari</strong></li>
            <li><strong>Opera</strong></li>
          </ul>

          <p className="text-slate-700 dark:text-slate-300 italic">
            Te recomendamos revisar esta política cada vez que accedas a nuestra Plataforma con el objetivo de estar adecuadamente informado sobre posibles cambios o actualizaciones tecnológicas.
          </p>

        </div>
      </div>
    </div>
  );
}
