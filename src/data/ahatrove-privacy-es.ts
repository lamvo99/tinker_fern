import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const ES_UI: AhatrovePolicyUi = {
  title: 'Política de Privacidad de AhaTrove',
  description:
    'Cómo AhaTrove guarda perfiles infantiles, progreso, notas y copias sin cuentas, anuncios ni rastreo; la red solo sirve para esta política y actualizaciones.',
  h1: 'Política de Privacidad de AhaTrove',
  eyebrow: 'AhaTrove · Privacidad',
  lede: 'Cómo AhaTrove almacena localmente los perfiles infantiles, el progreso de lectura, los diarios y los controles parentales, y las limitadas funciones de red usadas para esta página de política y las actualizaciones de la tienda.',
  meta: 'Fecha de entrada en vigor: 2 de enero de 2027 · Versión 1.1 · Se aplica a AhaTrove 2.3.0 para Android y Windows 10/11',
  notice: `<strong>De un vistazo.</strong> AhaTrove es una biblioteca de lectura y descubrimiento que prioriza el funcionamiento local para familias. Los perfiles infantiles, el progreso de lectura, las notas del diario, los resultados de los cuestionarios, las preferencias y los controles parentales permanecen en el almacenamiento privado de la aplicación en tu dispositivo. No hay cuentas, anuncios, analíticas ni SDK de rastreo. La aplicación usa internet únicamente para mostrar esta política de privacidad cuando se solicita y, cuando se instala desde una tienda, para que Google Play o Microsoft Store gestionen las actualizaciones de la aplicación. Un padre, madre o tutor puede eliminar perfiles o todos los datos familiares en cualquier momento.`,
  home: 'Inicio',
  privacy: 'Privacidad',
  current: 'Política de Privacidad de AhaTrove',
  breadcrumbAria: 'Ruta de navegación',
  tocTitle: 'En esta página',
  languageLabel: 'Idioma',
  printNote: 'Al imprimir se conserva el texto completo de la política.',
  morePolicies: `<strong>Más políticas.</strong> Consulta el <a href="/privacy/apps">directorio de privacidad de aplicaciones</a> para ver la política de cada aplicación de TinkerFern y XingZhuang, o lee la <a href="/privacy">política de privacidad del sitio web de TinkerFern</a>.`,
  allPolicies: 'Todas las políticas de privacidad de aplicaciones',
};

export const ES_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Introducción y alcance',
    html: p(
      `AhaTrove es una biblioteca de descubrimiento y lectura infantil que prioriza el funcionamiento local para Android y Windows. Un padre, madre o tutor crea perfiles infantiles locales, elige contenidos y rutinas adaptados a la edad, y el niño lee paquetes de conocimiento seleccionados, completa actividades breves y lleva un diario privado. Esta Política de Privacidad explica qué almacena AhaTrove en tu dispositivo, cuándo utiliza la aplicación una conexión de red y qué opciones tienen los padres sobre los datos familiares.`,
      `AhaTrove es publicado por <strong>${SITE.legalName}</strong> bajo la marca TinkerFern. Esta política se aplica a la versión 2.3.0 de la aplicación AhaTrove para Android y Windows 10/11. Es independiente del sitio web de TinkerFern; las visitas al sitio web y el alojamiento de esta página de política se rigen por la <a href="/privacy">política de privacidad del sitio web de TinkerFern</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Identificación de la aplicación y del editor',
    html: table(
      'Identificación de la aplicación y del editor de AhaTrove',
      ['Elemento', 'Detalles'],
      [
        [
          'Aplicación',
          'AhaTrove &mdash; biblioteca de descubrimiento y lectura infantil que prioriza el funcionamiento local',
        ],
        ['ID de la aplicación (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Versión cubierta', '2.3.0'],
        ['Plataformas', 'Android y Windows 10/11 de escritorio'],
        ['Editor', SITE.legalName],
        [
          'Sitio web que aloja esta política',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Contacto de privacidad', mail],
        ['Fecha de entrada en vigor', '2 de enero de 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Información que AhaTrove almacena en tu dispositivo',
    html:
      p(
        `Toda la información siguiente se almacena localmente en el almacenamiento privado de la aplicación en el dispositivo (una base de datos SQLite local y archivos privados). AhaTrove no tiene cuentas de usuario, sincronización en la nube, servidor del editor, publicidad ni analíticas.`,
      ) +
      table(
        'Información almacenada por AhaTrove',
        ['Datos', 'Cómo se usan', '¿Sale del dispositivo?'],
        [
          [
            'Nombre visible del niño (elegido por el padre o la madre), franja de edad (7&ndash;9 o 10&ndash;12), nivel de lectura e intereses',
            'Se almacena en la base de datos SQLite local para saludos, cambio de perfil y selección de contenido adecuado a la edad.',
            'No',
          ],
          [
            'Preferencias por perfil y controles parentales',
            'Tamaño de texto, interlineado, lectura nocturna, voz de lectura en voz alta, sugerencias de vocabulario, movimiento reducido, color del avatar, contenido permitido y ajustes de rutina almacenados localmente.',
            'No',
          ],
          [
            'Progreso de lectura, artículos guardados, notas del diario y resultados de cuestionarios',
            'Puntos de reanudación, entradas guardadas de la biblioteca, reflexiones escritas por el niño y resúmenes breves de cuestionarios almacenados localmente para el perfil.',
            'No',
          ],
          [
            'Actividad de lectura',
            'Segundos de lectura en primer plano por día local, usados solo para el resumen de lectura para padres.',
            'No',
          ],
          [
            'PIN parental y código de recuperación',
            'Solo se almacenan hashes PBKDF2-HMAC-SHA256 con sal, sales, recuentos de iteraciones y contadores de intentos fallidos; nunca el PIN ni el código de recuperación en texto plano.',
            'No',
          ],
          [
            'Preferencias de la aplicación, estado de la sesión del control parental y ajustes del dispositivo',
            'Idioma de la aplicación, tema nocturno, recordatorios de descanso visual, clave de voz preferida, plazos de bloqueo y otros ajustes almacenados localmente.',
            'No',
          ],
          [
            'Paquetes de contenido, ilustraciones, fotografías y registros de aprendizaje',
            'El contenido y los medios aprobados se almacenan localmente para que la biblioteca funcione sin conexión. Los metadatos de los paquetes instalados y las copias de seguridad se conservan en el dispositivo.',
            'No',
          ],
          [
            'Instantáneas de seguridad y copias de seguridad',
            'Las instantáneas de seguridad previas a la restauración se conservan en el almacenamiento privado de la aplicación. Las exportaciones y copias de seguridad solo se crean cuando un padre, madre o tutor lo decide.',
            'Solo mediante una acción explícita del padre, la madre o el tutor',
          ],
        ],
      ) +
      p(
        `AhaTrove no solicita fecha de nacimiento exacta, dirección de casa, ubicación, contactos, fotos, grabaciones de micrófono, identificador de publicidad, dirección de correo electrónico ni cuenta. Los padres eligen el nombre visible y, si lo prefieren, deben evitar nombres completos reales.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Privacidad infantil y controles parentales',
    html: p(
      `AhaTrove está diseñado para uso familiar con un padre, madre o tutor al mando. Los perfiles, los controles de contenido, los ajustes de rutina, la exportación y eliminación de datos y el enlace a la política de privacidad están detrás de un control parental protegido con PIN. La experiencia infantil no contiene publicidad, funciones sociales, mensajería, perfiles públicos, enlaces externos en modo infantil ni compras dentro de la aplicación.`,
      `La lectura en voz alta utiliza el motor de voz del sistema operativo del dispositivo. AhaTrove no graba al niño, no crea un perfil de voz ni envía datos de voz al editor. Los padres pueden decidir si existe un perfil infantil, qué puede leer y cuándo aparecen los recordatorios opcionales. AhaTrove no recopila a sabiendas información personal de niños para el editor, porque los datos familiares solo se almacenan en el dispositivo y no se transmiten al editor.`,
      `Si eres padre, madre o tutor y tienes alguna pregunta sobre los datos de un niño, ponte en contacto con nosotros en la Sección 15. Como no conservamos una copia en servidor de los datos familiares, puedes revisarlos, exportarlos o eliminarlos directamente en la aplicación.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Almacenamiento local, uso sin conexión y actividad de red',
    html: p(
      `AhaTrove está diseñado para funcionar sin conexión. La biblioteca, la búsqueda, el diario, los cuestionarios, las experiencias de descubrimiento y las funciones para padres funcionan con la red desactivada y no requieren conexión. La aplicación no contiene ningún servidor operado por el editor, SDK de analíticas, SDK de informes de fallos ni SDK de publicidad.`,
      `Para mostrar esta Política de Privacidad dentro de la aplicación, la versión de Android declara el permiso estándar <code>INTERNET</code>. Este permiso se usa únicamente cuando un padre, madre o tutor abre el elemento Política de Privacidad en el Rincón de Padres protegido con PIN, que carga esta página de política desde <code>www.tinkerfern.work</code> en un WebView integrado. El WebView está restringido a páginas de TinkerFern; la aplicación no envía perfiles infantiles, diarios, progreso de lectura, copias de seguridad ni otros datos familiares al sitio web ni al editor. No se realiza ninguna solicitud de red al iniciar la aplicación ni durante las actividades de lectura del niño.`,
      `Cuando se carga la página de política, el proveedor de alojamiento (Vercel) y TinkerFern reciben metadatos estándar de la solicitud, como la dirección IP, el user-agent del navegador o de la aplicación, la URL solicitada y la marca de tiempo, tal como se describe en la <a href="/privacy">política de privacidad del sitio web de TinkerFern</a>. Esta página no carga scripts de publicidad ni de seguimiento de terceros. En Windows, la misma página se muestra con el entorno de ejecución Microsoft Edge WebView2, que procesa los metadatos estándar de la solicitud conforme a la declaración de privacidad de Microsoft.`,
      `Los paquetes de contenido y las copias de seguridad solo se importan o guardan mediante el selector de archivos del sistema operativo. AhaTrove valida los paquetes de contenido y las copias de seguridad importados antes de usarlos y rechaza las rutas de archivo no seguras.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. Distribución de la aplicación y actualizaciones de la tienda',
    html: p(
      `Cuando AhaTrove se instala desde Google Play, la aplicación incluye Google Play In-App Updates (Play Core) para que un padre, madre o tutor pueda buscar e instalar las actualizaciones disponibles a través de Google Play. La disponibilidad de actualizaciones, la descarga, la instalación y los diagnósticos relacionados los gestionan Google Play y Google Play services conforme a la <a href="https://policies.google.com/privacy">Política de Privacidad de Google</a>. La aplicación no envía datos familiares, perfiles infantiles ni diarios a Google para las comprobaciones de actualizaciones. Cuando AhaTrove se instala desde Microsoft Store o como paquete de escritorio firmado, las actualizaciones las gestiona Microsoft Store o el instalador de paquetes del sistema operativo conforme a la declaración de privacidad de Microsoft. Las instalaciones directas no se actualizan de forma silenciosa.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Lectura en voz alta y conversión de texto a voz',
    html: p(
      `La lectura en voz alta envía el texto del artículo seleccionado para leer al motor de conversión de texto a voz del sistema operativo del dispositivo (Android TextToSpeech o síntesis de voz de Windows). Según el dispositivo y el motor de voz instalado que haya elegido el propietario del dispositivo, ese motor puede procesar el texto localmente o usar su propio servicio de voz. AhaTrove no graba audio, no guarda un historial de audio ni sube datos de voz al editor. La disponibilidad de voces depende de las voces instaladas en el dispositivo.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Permisos y funciones del dispositivo',
    html: ul(
      `<strong>Internet (Android):</strong> se usa solo para el WebView integrado que muestra esta página de Política de Privacidad y para la función de actualización de Google Play descrita en la Sección 6.`,
      `<strong>Notificaciones (Android):</strong> se solicitan solo después de que un padre, madre o tutor active el recordatorio diario de lectura opcional (desactivado de forma predeterminada). Los recordatorios se programan localmente, sin servidor de notificaciones push.`,
      `<strong>Recibir arranque completado (Android):</strong> solo en el manifiesto, se usa para restaurar el recordatorio local opcional de los padres tras reiniciar el dispositivo.`,
      `<strong>Vibración (Android):</strong> respuesta háptica opcional para interacciones de la aplicación y notificaciones.`,
      `<strong>Consulta del servicio de texto a voz (Android):</strong> solo en el manifiesto, se usa para conectar con el motor de voz del dispositivo para la lectura en voz alta.`,
      `<strong>Windows:</strong> usa las funciones de voz, notificaciones y WebView2 del sistema operativo; no se solicitan permisos adicionales de la aplicación.`,
      `AhaTrove no solicita permisos de almacenamiento ni acceso a cámara, micrófono, ubicación o contactos. Los archivos se eligen solo mediante el selector de archivos del sistema.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Copias de seguridad, exportaciones y cifrado con frase de contraseña',
    html: p(
      `Un padre, madre o tutor puede exportar o hacer una copia de seguridad de los datos familiares en la ubicación que elija. Los archivos de copia de seguridad y exportación solo salen de la aplicación cuando el padre, la madre o el tutor los guarda o comparte explícitamente; AhaTrove nunca los sube. El cifrado opcional con frase de contraseña protege el contenido de la copia de seguridad mediante derivación de claves PBKDF2-HMAC-SHA256 y AES-256-GCM. Si se pierde la frase de contraseña, el editor y AhaTrove no pueden recuperar la copia de seguridad cifrada. AhaTrove no mantiene una copia en la nube de los datos de tu familia. Los archivos externos de copia de seguridad y exportación quedan bajo el control de los padres y deben guardarse de forma segura.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Conservación y eliminación',
    html: p(
      `Los datos familiares permanecen en el almacenamiento privado de la aplicación hasta que un padre, madre o tutor los elimine. En el Rincón de Padres protegido con PIN puedes eliminar un perfil infantil, todos los perfiles o todos los datos familiares y ajustes, incluido el hash del PIN parental y las instantáneas de seguridad de la aplicación. Eliminar un perfil borra su progreso, diario, elementos guardados, resultados de cuestionarios y recursos personales. Los archivos externos de copia de seguridad o exportación están fuera del control de la aplicación y no se eliminan al eliminar datos dentro de la aplicación. Desinstalar AhaTrove o borrar el almacenamiento de la aplicación elimina los datos privados de la aplicación según el comportamiento del sistema operativo.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Seguridad',
    html: p(
      `AhaTrove se basa en el almacenamiento privado de la aplicación, la cuenta del dispositivo, el bloqueo de pantalla y el aislamiento del sistema operativo (sandbox). Los PIN parentales y códigos de recuperación se almacenan solo como hashes PBKDF2 con sal, y la sesión parental existe solo en memoria, con tiempo de espera por inactividad y bloqueo de nuevo al pasar a segundo plano. Los paquetes de contenido y las copias de seguridad se validan antes de usarse. AhaTrove no escribe nombres de niños, notas ni ajustes sensibles en registros ni informes de fallos. Las copias de seguridad no se cifran a menos que el padre, la madre o el tutor establezcan una frase de contraseña; protege tu dispositivo y los archivos de copia de seguridad guardados. Ningún método de almacenamiento es completamente seguro, así que mantén a salvo tu dispositivo y tus copias de seguridad.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Servicios y enlaces de terceros',
    html: p(
      `AhaTrove no vende, alquila ni comparte información personal y no incluye SDK de publicidad, analíticas, atribución ni informes de fallos. Las interacciones limitadas con terceros son:`,
      `<strong>Google Play / Google Play services</strong> para la instalación, las actualizaciones dentro de la aplicación y los diagnósticos de la tienda, regidos por la <a href="https://policies.google.com/privacy">Política de Privacidad de Google</a>; <strong>TinkerFern y Vercel</strong> para alojar esta página de política, regidos por la <a href="/privacy">política de privacidad del sitio web de TinkerFern</a>; <strong>Microsoft Store y Microsoft Edge WebView2</strong> en Windows, regidos por la <a href="https://privacy.microsoft.com/privacystatement">declaración de privacidad de Microsoft</a>; y el <strong>motor de texto a voz</strong> del dispositivo.`,
      `Esta página de política puede contener enlaces a sitios externos, como las páginas de políticas de Google o Microsoft. Esos sitios tienen sus propias prácticas de privacidad. AhaTrove no abre enlaces externos en modo infantil; el WebView integrado permanece en páginas de TinkerFern y los enlaces a otros hosts no se cargan dentro de la aplicación.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Tus opciones y derechos',
    html: p(
      `Los padres, madres y tutores pueden revisar, editar y eliminar los datos del perfil en cualquier momento en el área para padres, exportar una copia portable y elegir si los recordatorios, la lectura en voz alta y el contenido avanzado están disponibles. Según dónde vivas (por ejemplo, en virtud del GDPR, el UK GDPR, la CCPA/CPRA, la LGPD o leyes similares), puedes tener derecho a acceder, corregir, eliminar, portar, restringir u oponerte al tratamiento de información personal y a reclamar ante una autoridad de control. Dado que AhaTrove almacena los datos familiares solo en tu dispositivo y el editor no conserva ninguna copia en servidor, esas opciones se ejercen directamente en la aplicación o desinstalando la aplicación. El editor no vende información personal ni la comparte para publicidad conductual entre contextos.`,
      `Si te pones en contacto con soporte por correo electrónico, recibimos tu dirección de correo y el contenido de tu mensaje, los usamos solo para responder a tu solicitud y los conservamos solo durante el tiempo necesario o exigido por ley. No incluyas datos personales de un niño en los correos de soporte.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Cambios en esta Política de Privacidad',
    html: p(
      `Podemos actualizar esta política cuando AhaTrove cambie sus funciones, paquetes de contenido, permisos o tratamiento de datos. La política revisada se publicará en esta página con una nueva fecha de entrada en vigor y un nuevo número de versión, y el enlace a la privacidad dentro de la aplicación abrirá la versión actual. AhaTrove no tiene cuenta ni lista de correo, así que revisa esta página periódicamente.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Información de contacto',
    html: p(
      `Para preguntas o solicitudes de privacidad sobre AhaTrove, escribe a ${mail} o usa la <a href="/contact">página de contacto de TinkerFern</a>. Incluye el nombre de la aplicación y la plataforma para que podamos responder con precisión.`,
      `AhaTrove se publica con el nombre <strong>${SITE.legalName}</strong>, y esta política está alojada por TinkerFern en <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. Esta política describe la implementación de AhaTrove 2.3.0 y no constituye asesoramiento legal.`,
    ),
  },
];
