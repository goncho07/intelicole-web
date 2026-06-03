import { ArrowLeft } from 'lucide-react';

export function Terms({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies') => void }) {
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
            Términos y Condiciones de Uso
          </h1>

          <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
            ¡Hola ☺, bienvenido a los términos y condiciones de InteliCole!
          </p>

          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Somos INTELICOLE SOLUCIONES TECNOLÓGICAS Y GESTIÓN EDUCATIVA S.A.C.S. (en adelante, “INTELICOLE”) y te presentamos nuestro Sistema Integral de Asistencia Escolar y gestión educativa (en adelante, “la Plataforma” o “InteliCole”). Nuestra plataforma opera con el fin de beneficiar a las instituciones educativas que opten por un mejor desarrollo interno y control de sus procesos. Somos una solución tecnológica amigable, segura y de vanguardia que integra, a través de la web, kioscos de asistencia y aplicaciones móviles, las áreas académicas y administrativas para lograr una gestión ordenada y de calidad.
          </p>

          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Te agradecemos que uses nuestros productos y servicios (en adelante, los “Servicios”). El uso de nuestros Servicios implica la aceptación de estas condiciones, por lo que te recomendamos que las leas detenidamente. Cualquier persona que haga uso de los Servicios declara y reconoce que ha leído y acepta todos y cada uno de los términos descritos a continuación, así como reconoce que INTELICOLE brinda un servicio tecnológico en estricto y no tiene ningún vínculo o responsabilidad directa con el servicio educativo brindado por la institución.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">1. Terminología</h2>
          <ul className="list-disc pl-6 mb-8 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>INTELICOLE:</strong> Es una persona jurídica de derecho privado constituida según la ley peruana (INTELICOLE SOLUCIONES TECNOLÓGICAS Y GESTIÓN EDUCATIVA S.A.C.S.), domiciliada en la ciudad de Lima, Perú, cuya actividad principal es la elaboración, mantenimiento y comercialización de sistemas informáticos y plataformas de gestión educativa.</li>
            <li><strong>VISITANTE:</strong> Persona jurídica o natural que visita InteliCole con el único fin de requerir información comercial o técnica.</li>
            <li><strong>INSTITUCIÓN EDUCATIVA (CLIENTE):</strong> Persona jurídica (colegio, instituto, etc., como la I.E. 6049 Ricardo Palma) que adquiere los Servicios de InteliCole. Podrá hacer uso de la plataforma en la medida que se encuentre debidamente representada por una persona natural con poderes suficientes para contratar según las leyes peruanas. La Institución Educativa asume la responsabilidad del uso de la plataforma por su sola y única cuenta y riesgo. Los planes, módulos específicos (asistencia por kiosco, notificaciones móviles, gestión académica) y horas de soporte técnico (onboarding) se definirán en la propuesta comercial o contrato específico firmado entre INTELICOLE y la INSTITUCIÓN EDUCATIVA.</li>
            <li><strong>USUARIO AUTORIZADO (ACTIVO):</strong> Son los docentes, auxiliares, directivos, estudiantes, padres de familia y/o cualquier otra persona autorizada por la INSTITUCIÓN EDUCATIVA para acceder al sistema.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">2. ¿Qué es InteliCole?</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            InteliCole es un Sistema Integral de Asistencia Escolar y gestión que le permite a la INSTITUCIÓN EDUCATIVA administrar de manera eficiente sus procesos. Esto incluye el registro de asistencia mediante hardware especializado (kioscos), notificaciones en tiempo real a padres de familia a través de aplicaciones móviles, y módulos administrativos para la comunidad educativa.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            InteliCole cuenta con la facilidad de ser un sistema Web y Móvil. Recomendamos utilizar conectividad a internet estable y navegadores actualizados para optimizar el rendimiento. INTELICOLE no se responsabiliza por fallas de conexión o dispositivos de hardware obsoletos ajenos a nuestra provisión.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">3. Adquisición de los Servicios y uso de InteliCole</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Para adquirir los Servicios es necesario aceptar estas condiciones. El registro se verificará completando el alta de la institución. La INSTITUCIÓN EDUCATIVA se compromete a asumir totalmente la responsabilidad que proceda del uso de las cuentas administradoras y de la confidencialidad de las claves. Dicha clave es de uso exclusivo, y su entrega a terceros no involucra responsabilidad alguna por parte de INTELICOLE.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Hacemos esfuerzos razonables para asegurar que InteliCole sea siempre accesible; sin embargo, no podemos asumir responsabilidad por la indisponibilidad causada por fuerza mayor, problemas de proveedores de nube, cortes de energía eléctrica o caídas de red local en los colegios.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">4. Registro y Credenciales</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            La INSTITUCIÓN EDUCATIVA gestionará los accesos de sus USUARIOS AUTORIZADOS. A fin de poder crear el usuario, se requerirá información básica (nombre, correo, ID de dispositivo). INTELICOLE no se responsabiliza de la mala gestión de credenciales por parte de los administradores del colegio.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">5. Medios de Pago y Facturación</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">La contraprestación por el uso de la licencia de InteliCole se realizará según lo estipulado en la propuesta comercial aceptada por la INSTITUCIÓN EDUCATIVA (mensual o anual).</p>
          <ul className="list-disc pl-6 mb-4 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Los pagos deberán realizarse en las fechas acordadas (depósito bancario o transferencia a las cuentas oficiales de la empresa).</li>
            <li>El plazo máximo de pago se indicará en el comprobante. De no realizarse el pago oportuno, INTELICOLE queda facultada para suspender temporalmente el acceso a la plataforma y las notificaciones móviles hasta la regularización de la deuda, sin lugar a reclamo.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Para solicitar la baja del servicio, la INSTITUCIÓN EDUCATIVA deberá notificarlo con treinta (30) días calendario de anticipación al correo de contacto.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">6. Privacidad y Datos Personales</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Toda información personal facilitada a InteliCole será tratada exclusivamente con fines de gestión académica y control de asistencia, cifrada en tránsito de forma segura (HTTPS).<br />
            De acuerdo con la Ley N° 29733 (Ley de Protección de Datos Personales), la INSTITUCIÓN EDUCATIVA y sus USUARIOS AUTORIZADOS autorizan a INTELICOLE a recolectar y almacenar sus datos para el funcionamiento de la app (envío de notificaciones de ingreso/salida). INTELICOLE declara que los datos serán tratados con total confidencialidad.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Cualquier usuario puede solicitar la eliminación definitiva de su cuenta y registros enviando un correo a <strong>angelvega0724@gmail.com</strong>, solicitud que será procesada en un plazo máximo de 48 horas.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">7. Licencia de uso</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            INTELICOLE le otorga a la INSTITUCIÓN EDUCATIVA una licencia limitada no exclusiva, no transferible y no sub-licenciable para el uso del software de gestión y asistencia.
          </p>
          <p className="text-slate-700 dark:text-slate-300 mb-2">Queda estrictamente prohibido:</p>
          <ul className="list-disc pl-6 mb-4 text-slate-700 dark:text-slate-300 space-y-2">
            <li>Reproducir, duplicar, copiar, vender, revender o explotar la plataforma, el código fuente o el diseño de las interfaces y kioscos.</li>
            <li>Realizar ingeniería inversa o alterar InteliCole.</li>
            <li>Crear una plataforma derivada con similares características utilizando el know-how adquirido durante el uso del sistema.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Cualquier incumplimiento supondrá la anulación inmediata de la licencia de uso, sin perjuicio de las acciones legales pertinentes.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">8. Derechos de Autoría y Propiedad Intelectual</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Todo el código, diseño (UI/UX), aplicaciones móviles y arquitecturas de InteliCole son propiedad exclusiva de INTELICOLE SOLUCIONES TECNOLÓGICAS Y GESTIÓN EDUCATIVA S.A.C.S. y están protegidos por la legislación sobre derechos de autor. La INSTITUCIÓN EDUCATIVA no tendrá ningún derecho, título o interés sobre la propiedad intelectual del software.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">9. Seguridad y Responsabilidad del Usuario</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            La INSTITUCIÓN EDUCATIVA será responsable de implementar políticas internas para prevenir accesos no autorizados. Si sospecha que una contraseña ha sido vulnerada, deberá bloquear al usuario y notificarlo a nuestro soporte. INTELICOLE no se responsabiliza por la exactitud de la información cargada por los administradores del colegio ni por los actos que cometan los usuarios dentro de la plataforma.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">10. Delimitación de Responsabilidad</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">INTELICOLE, sus accionistas, directores y empleados no serán responsables de daños directos, indirectos o incidentales resultantes de:</p>
          <ul className="list-disc pl-6 mb-4 text-slate-700 dark:text-slate-300 space-y-2">
            <li>El uso o imposibilidad de usar el sistema.</li>
            <li>Pérdida de datos por mala manipulación del usuario.</li>
            <li>Decisiones administrativas tomadas por el colegio (ej. restringir accesos a estudiantes), las cuales son de entera y exclusiva responsabilidad legal de la INSTITUCIÓN EDUCATIVA.</li>
          </ul>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            INTELICOLE solo provee la herramienta tecnológica; no asume ninguna responsabilidad sobre la prestación del servicio educativo.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">11. De la Inexistencia de Vínculo Laboral</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Las Partes dejan expresamente establecido que este acuerdo es de naturaleza comercial/civil y no genera relación de subordinación ni dependencia laboral entre el personal de INTELICOLE y la INSTITUCIÓN EDUCATIVA, o viceversa.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">12. Modificación y Actualización de Versiones</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            INTELICOLE podrá modificar, actualizar o realizar mantenimientos a la plataforma para mejorar la experiencia (nuevas versiones de la app, mejoras en la lectura de QR, actualizaciones de servidores). Nos esforzaremos por notificar cualquier mantenimiento programado que requiera suspensión temporal del servicio.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">13. Comunicaciones Electrónicas</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Al utilizar InteliCole, los usuarios otorgan su consentimiento para recibir comunicaciones electrónicas, notificaciones push (app móvil) y correos electrónicos relacionados con el funcionamiento del servicio y alertas de asistencia.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">14. Legislación Aplicable y Resolución de Disputas</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Estos Términos y Condiciones se rigen y serán interpretados de acuerdo con la legislación peruana. Cualquier disputa que surja se someterá a los jueces y tribunales del distrito judicial de Lima, renunciando las partes al fuero de sus domicilios.
          </p>

          <h2 className="text-2xl font-semibold text-[#202741] dark:text-white mt-10 mb-4">15. Contacto y Eliminación de Datos</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            Para cualquier consulta, requerimiento de soporte o solicitud de eliminación de cuentas y datos (conforme a las políticas de Google Play y la ley peruana), por favor contáctenos a:
          </p>
          <ul className="list-disc pl-6 mb-6 text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>Correo electrónico:</strong> <a>angelvega0724@gmail.com</a></li>
            <li><strong>Asunto para baja de datos:</strong> Solicitud de eliminación de cuenta - InteliCole.</li>
          </ul>
          
          <p className="text-slate-700 dark:text-slate-300 italic">
            INTELICOLE se reserva el derecho de actualizar y/o modificar estos Términos y Condiciones en cualquier momento. Al acceder y utilizar nuestros Servicios, usted acepta estar obligado a cumplir con la versión más reciente de este acuerdo.
          </p>

        </div>
      </div>
    </div>
  );
}
