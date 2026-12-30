import type { Project } from "@/types/types";

export const proyectos: Project[] = [
  {
    id: "seguilo-app",
    inProgress: true,
    date: "2026 - 2027",
    title: "Seguilo",
    description:
      "PWA de control logístico. Diseño y desarrollo desde cero del frontend de un sistema de seguimiento de paquetería: recepciones, entregas y devoluciones, con escaneo de códigos QR y confirmación por lotes.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 7",
      "PWA",
      "Tailwind",
      "shadcn/ui",
      "TanStack Table",
      "React Hook Form + Zod",
      "Cloudflare Workers",
    ],
    images: [
      "/projects/seguilo-app/01.jpeg",
      "/projects/seguilo-app/02.jpeg",
      "/projects/seguilo-app/03.jpeg",
      "/projects/seguilo-app/04.jpeg",
    ],
    imageAspect: "portrait",
    caseStudy: {
      context:
        "Una asociación de distribuidores de diarios y revistas mueve paquetería todos los días entre distribuidoras, vendedores y clientes. Cada paquete pasa por varios estados (recepción, envío, entrega, devolución) y cada paso tiene que quedar registrado.\n\nLa plataforma original, una app React Native de 2020 sobre un backend PHP legacy, cumplía su función, pero la experiencia de uso había quedado atrás. El objetivo: rehacer el frontend desde cero, sobre un backend que no se podía reescribir y sin interrumpir la operación.",
      role: ["Arquitectura", "Diseño UI/UX", "Frontend", "Deploy"],
      architecture: {
        summary:
          "Una PWA servida desde un Cloudflare Worker, que además funciona como proxy hacia la API legacy. El backend y la base de datos siguieron igual: la adaptación al sistema existente quedó resuelta en el borde y en el cliente, sin tocar la lógica de negocio.",
        layers: [
          {
            name: "Cliente",
            items: [
              "PWA React + TypeScript",
              "Escaneo QR",
              "Confirmación por lotes",
            ],
          },
          {
            name: "Edge",
            items: ["Cloudflare Worker", "Sirve la PWA", "Proxy a la API"],
          },
          { name: "Backend", items: ["API PHP legacy", "Servidor on-premise"] },
          { name: "Datos", items: ["MySQL"] },
        ],
      },
      decisions: [
        {
          title: "PWA con Vite en lugar de app nativa o Next.js",
          description:
            "Una PWA se instala en el celular sin pasar por las tiendas y se actualiza sola en cada deploy. El backend ya existía y la app se usa detrás de un login, sin necesidad de SEO ni de renderizado en servidor: Next.js habría sido sobreingeniería.",
        },
        {
          title: "Un Cloudflare Worker como capa intermedia",
          description:
            "El Worker sirve la app y redirige las llamadas a la API bajo el mismo dominio. Así se evitan los problemas de CORS y el frontend se despliega de forma independiente del backend.",
        },
        {
          title: "Adaptar el frontend a la API, no al revés",
          description:
            "La API legacy no siempre responde de forma consistente. En lugar de frenar el proyecto esperando cambios en el backend, armé en el frontend una capa de adaptación que normaliza respuestas y errores, para que las pantallas trabajen siempre con datos consistentes.",
        },
        {
          title: "Escaneo QR inspirado en billeteras virtuales",
          description:
            "Tomé como referencia el flujo de escaneo de las billeteras virtuales que los usuarios ya usan todos los días: un patrón conocido, rápido y sin curva de aprendizaje. Si no hay cámara, el código se puede tipear.",
        },
        {
          title: "Dos modos: de a uno o por lotes",
          description:
            "Con código, se escanea y se confirma cada paquete. Sin código, se elige el mes, se seleccionan varias filas de la tabla y se confirman todas juntas. Así se cubren tanto la operación en la calle como la carga masiva.",
        },
        {
          title: "Mobile-first y a prueba de mala señal",
          description:
            "El uso principal es desde el celular, en plena operación, pero también funciona en desktop. Las confirmaciones se abren como drawer en el celular y como diálogo en desktop. La app avisa cuando no hay conexión y nunca cachea la API: en logística, una confirmación falsa es peor que un error.",
        },
      ],
      challenge:
        "La interfaz. Tenía que verse moderna y, al mismo tiempo, ser rápida y directa para quien la usa todo el día. Una pantalla confusa o un paso de más genera frustración, y un usuario frustrado deja de usar la herramienta. Cada flujo se pensó para resolver la tarea con la menor cantidad de pasos posible.",
      results: [
        "Procesamiento de paquetes más rápido.",
        "Mayor confianza de los usuarios en la plataforma.",
        "Frontend nuevo en producción sin interrumpir la operación.",
        "Documentación técnica del sistema: arquitectura, infraestructura y contratos de la API, que también sirve al equipo de backend.",
      ],
      ai: "Usé IA para ejecutar el plan, no para definirlo. Yo establecí cómo debía verse la app, qué hacer ante cada acción importante y cómo reaccionar ante errores.\n\nTrabajo con un flujo definido: un modelo para investigar y planificar, otro para escribir el código, y un documento de contexto del proyecto para que cualquier agente o dev nuevo entienda el sistema antes de tocarlo.",
    },
  },
  {
    id: "materiales-escolares",
    date: "2026",
    title: "Materiales escolares",
    description:
      "Plataforma del Ministerio de Educación de la Ciudad de Buenos Aires para gestionar la provisión de materiales de estudio a escuelas: etapas de solicitud, catálogos, pedidos, entregas y reclamos. Primero modernicé el sistema heredado; después lo reescribí desde cero.",
    technologies: [
      "React 19",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "Docker",
      "Apache",
      "Vitest",
      "shadcn/ui",
      "Recharts",
      "Tailwind",
    ],
    images: [
      "/projects/materiales-escolares/01.png",
      "/projects/materiales-escolares/02.jpeg",
      "/projects/materiales-escolares/03.jpeg",
      "/projects/materiales-escolares/04.jpeg",
      "/projects/materiales-escolares/05.jpeg",
      "/projects/materiales-escolares/06.png",
      "/projects/materiales-escolares/07.png",
      "/projects/materiales-escolares/08.png",
      "/projects/materiales-escolares/09.png",
      "/projects/materiales-escolares/10.png",
      "/projects/materiales-escolares/11.png",
      "/projects/materiales-escolares/12.png",
      "/projects/materiales-escolares/13.png",
      "/projects/materiales-escolares/14.png",
      "/projects/materiales-escolares/15.png",
    ],
    imagesNote:
      "Algunas capturas se tomaron con herramientas de página completa del navegador, por lo que ciertos elementos fijos de la interfaz pueden verse levemente distintos a como aparecen en uso real.",
    caseStudy: {
      context:
        "El ministerio define etapas y ofertas de materiales, las escuelas hacen sus pedidos y el equipo gestiona entregas y reclamos. El sistema original lo había desarrollado otro equipo en 2021, en Laravel.\n\nEl trabajo tuvo dos etapas. Primero lo modernicé: renové el frontend con React e Inertia sobre el backend existente y armé el entorno de desarrollo con Docker. Después lo reescribí desde cero con un stack nuevo, de punta a punta, migrando todos los datos históricos del sistema anterior.",
      role: [
        "Arquitectura",
        "Diseño UI/UX",
        "Frontend",
        "Backend",
        "Base de datos",
        "Deploy",
        "Testing",
      ],
      architecture: {
        summary:
          "Dos accesos sobre la misma API: el backoffice del ministerio, con login de Google y roles, y el portal de escuelas, que ingresan desde la plataforma educativa de la Ciudad. Apache sirve el frontend y deriva las llamadas a una API NestJS. La API y la base de datos corren en contenedores Docker dentro de una VM.",
        layers: [
          {
            name: "Cliente",
            items: [
              "React + TanStack Router",
              "Backoffice",
              "Portal de escuelas",
            ],
          },
          {
            name: "Servidor web",
            items: ["Apache", "Sirve el front", "Proxy a la API"],
          },
          { name: "API", items: ["NestJS + TypeORM", "Docker"] },
          { name: "Datos", items: ["PostgreSQL", "Docker"] },
        ],
      },
      decisions: [
        {
          title: "Reescribir en lugar de seguir parchando",
          description:
            "El sistema heredado tenía mucha deuda técnica y código muerto. Se podía arreglar, pero estimé que hacerlo llevaría el mismo tiempo que rehacerlo. Reescribir con NestJS, TypeORM y PostgreSQL permitió rediseñar desde cero el modelo de datos, los permisos y la seguridad, en lugar de heredar los problemas.",
        },
        {
          title: "Migración de datos sin margen de error",
          description:
            "Un script migra todo el histórico de MySQL a PostgreSQL en una sola transacción: conserva ids, fechas y borrados lógicos, se niega a correr si el destino tiene datos y controla tabla por tabla lo cargado. Si algo no coincide, deshace todo. Las reglas de traducción las acordé antes con mi líder técnico.",
        },
        {
          title: "Ingreso de escuelas sin usuarios propios",
          description:
            "Las escuelas no tienen usuario en el sistema: ingresan desde la plataforma educativa de la Ciudad, que valida su identidad. Diseñé la integración para que la escuela no se pueda cambiar desde el navegador y para que su sesión quede separada de la del backoffice.",
        },
        {
          title: "El padrón oficial como fuente de datos",
          description:
            "Importé el padrón de establecimientos de la Ciudad para autocompletar el alta de escuelas y completar datos faltantes del sistema anterior, sin pisar lo ya cargado. El proceso genera un reporte con las inconsistencias para revisar a mano.",
        },
        {
          title: "Deploy seguro y con vuelta atrás",
          description:
            "Un solo script actualiza el front, el back o ambos. El front se compila aparte y solo reemplaza al anterior si el build sale bien; el anterior queda guardado para volver atrás. El back aplica las migraciones pendientes y verifica que la API responda.",
        },
        {
          title: "Tests en las reglas de negocio",
          description:
            "Cada módulo (pedidos, reclamos, etapas, permisos, ingreso de escuelas, migración) tiene tests con Vitest, además de pruebas end-to-end de la API. En un sistema que usan escuelas de toda la Ciudad, un error en una regla de negocio se multiplica.",
        },
      ],
      challenge:
        "Migrar el histórico de datos. Años de escuelas, pedidos y reclamos tenían que pasar de una base a otra sin que se perdiera nada en el camino, y el modelo nuevo no era igual al anterior. Por eso la migración se diseñó para fallar entera antes que a medias: se ensaya en modo simulación, se verifica tabla por tabla y, si algo no cierra, no se escribe nada.",
      results: [
        "Sistema reescrito de punta a punta: backoffice, portal de escuelas, API, base de datos e infraestructura.",
        "Migración de todo el histórico validada con los datos reales.",
        "Deploy reproducible en un comando, con vuelta atrás.",
        "Documentación técnica del entorno local, la migración, el padrón y la integración con la plataforma educativa.",
      ],
      ai: "La IA ejecuta; las decisiones las tomo yo. Definí la arquitectura, el modelo de datos, las reglas de migración y los permisos. La IA escribió el código siguiendo ese plan, y las reglas críticas quedaron cubiertas con tests.",
    },
  },
  {
    id: "escuelas-verdes",
    date: "2026",
    title: "Escuelas Verdes",
    description:
      "Plataforma del Ministerio de Educación de la Ciudad de Buenos Aires para el reconocimiento de escuelas sustentables. Migré el frontend del sistema heredado a React: la página de inicio, el formulario de postulación docente por pasos y el backoffice.",
    technologies: [
      "React",
      "Inertia.js",
      "TypeScript",
      "Laravel",
      "PHP",
      "MySQL",
      "shadcn/ui",
      "Recharts",
      "Tailwind",
      "React Hook Form + Zod",
      "TanStack Table",
    ],
    href: "https://escuelasverdes.bue.edu.ar/",
  },
  {
    id: "cambacua-backoffice",
    date: "2024 - 2026",
    title: "Cambacuá Backoffice",
    description:
      "Sistema de gestión para una marca de alquiler temporario de departamentos: reservas de punta a punta (alta, check-in, pago, check-out y limpieza), cobros en varias monedas, reportes y permisos por rol.",
    technologies: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Auth.js",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "React Hook Form + Zod",
      "shadcn/ui",
      "Tailwind",
      "Recharts",
      "jsPDF",
      "Vitest",
      "Vercel",
    ],
    images: [
      "/projects/cambacua-backoffice/01.png",
      "/projects/cambacua-backoffice/02.png",
      "/projects/cambacua-backoffice/03.png",
      "/projects/cambacua-backoffice/04.png",
      "/projects/cambacua-backoffice/05.png",
      "/projects/cambacua-backoffice/06.png",
      "/projects/cambacua-backoffice/07.png",
      "/projects/cambacua-backoffice/08.png",
      "/projects/cambacua-backoffice/09.png",
      "/projects/cambacua-backoffice/10.png",
      "/projects/cambacua-backoffice/11.png",
      "/projects/cambacua-backoffice/12.png",
      "/projects/cambacua-backoffice/13.png",
      "/projects/cambacua-backoffice/14.png",
      "/projects/cambacua-backoffice/15.png",
      "/projects/cambacua-backoffice/16.png",
      "/projects/cambacua-backoffice/17.png",
      "/projects/cambacua-backoffice/18.png",
      "/projects/cambacua-backoffice/19.png",
      "/projects/cambacua-backoffice/20.png",
      "/projects/cambacua-backoffice/21.png",
    ],
    caseStudy: {
      context:
        "Cambacuá es una marca de alquiler temporario de departamentos. Su equipo necesitaba centralizar la operación diaria: reservas que llegan desde distintas plataformas, check-in con documentación del huésped, cobros en pesos, dólares o euros con distintos medios de pago, check-out, limpieza y reportes para administración.\n\nHasta entonces todo se llevaba en planillas de Excel llenas de fórmulas, que generaban errores económicos todo el tiempo. Relevé la operación directamente con el cliente, diseñé y desarrollé el sistema completo como freelance y, ya entregado, lo amplié con mejoras puntuales a pedido.",
      role: [
        "Relevamiento",
        "Arquitectura",
        "Diseño UI/UX",
        "Frontend",
        "Backend",
        "Base de datos",
        "Deploy",
        "Testing",
      ],
      architecture: {
        summary:
          "Una app Next.js en Vercel. El navegador nunca habla directo con la base de datos: todo pasa por el servidor, donde un middleware valida la sesión, que el usuario esté activo y su rol antes de cada página o llamada a la API. Supabase aporta PostgreSQL y el almacenamiento privado de la documentación.",
        layers: [
          {
            name: "Cliente",
            items: [
              "React + TanStack Query",
              "Formularios por etapas",
              "Tablas y reportes",
            ],
          },
          {
            name: "Servidor (Next.js)",
            items: [
              "Server Components",
              "API Routes",
              "Middleware de sesión y roles",
            ],
          },
          {
            name: "Datos (Supabase)",
            items: ["PostgreSQL", "Storage privado"],
          },
          {
            name: "Servicios",
            items: ["Login con Google", "Cotización del dólar"],
          },
        ],
      },
      decisions: [
        {
          title: "Todo el acceso a datos pasa por el servidor",
          description:
            "El navegador no tiene acceso a la base de datos. Cada lectura y escritura pasa por la API, que valida sesión, usuario activo y rol en cada pedido. La base suma una segunda barrera propia: si algo fallara en la app, igual no queda expuesta.",
        },
        {
          title: "Una sola fuente de verdad para el dinero",
          description:
            "El total de una reserva depende de la moneda, el medio de pago, la cotización del día y la plataforma de origen. Todo ese cálculo vive en una sola función, que usan el formulario, el recibo y el total guardado. Así nunca hay dos números distintos para la misma reserva.",
        },
        {
          title: "La reserva sigue la operación real",
          description:
            "La carga se divide en tres etapas que coinciden con el trabajo del equipo: alta de la reserva, check-in y pago, y check-out y limpieza. Cada etapa valida solo lo que corresponde a ese momento, y el estado de la reserva define qué se puede hacer después.",
        },
        {
          title: "Tablas en el navegador, con números",
          description:
            "Evalué pasar las tablas a paginación en el servidor y lo descarté: con el volumen actual de reservas, filtrar y ordenar en el navegador es más rápido y más simple. Dejé definido a partir de qué volumen conviene revisarlo y cuál sería el primer paso.",
        },
        {
          title: "Actualización periódica en lugar de tiempo real",
          description:
            "Reemplacé las suscripciones en tiempo real por consultas periódicas. Para un equipo chico, unos segundos de demora no cambian nada, y a cambio el navegador ya no necesita conexión directa con la base de datos.",
        },
        {
          title: "Documentación de huéspedes con vencimiento",
          description:
            "Los documentos de identidad se guardan en un almacenamiento privado y se ven solo con links temporales. Además, sumé una herramienta para eliminar la documentación de más de seis meses: menos datos sensibles guardados y menos espacio ocupado.",
        },
      ],
      results: [
        "Más de 1.000 reservas gestionadas desde el sistema.",
        "Cobros calculados por el sistema, sin los errores de las planillas anteriores.",
        "Más de 1.100 tests automatizados sobre cálculos de dinero, fechas, permisos y API.",
        "Recibos en PDF y reportes en CSV listos para administración.",
        "Acceso a datos y documentación solo a través del servidor, según el rol de cada usuario.",
      ],
      challenge:
        "La fórmula de cobros. El total depende de la moneda, el medio de pago, quién cobra, la plataforma de origen y la cotización del día, y cada combinación tiene su propia regla. La armé a mano, antes de usar IA: primero en pseudocódigo, caso por caso, y después la fui refinando. Hoy la recorre una matriz de tests que cubre todas las combinaciones.",
      ai: "La pieza más crítica del sistema, la fórmula de cobros, es trabajo mío anterior a la IA. Más adelante usé IA para mejorarla y validarla, pero la lógica sigue siendo mayormente mía. En el resto del proyecto, igual que en los demás: la IA ejecuta y las decisiones las tomo yo.",
    },
  },
  {
    id: "orientacion-vocacional",
    date: "2024",
    title: "Orientación Vocacional",
    description:
      "Proyecto desarrollado para el Ministerio de Educación de la Ciudad de Buenos Aires, diseñado para ayudar a las personas a descubrir sus áreas de interés, qué estudiar y dónde hacerlo. Implementación de maqueta, animaciones y comportamiento de componentes UI.",
    technologies: ["React", "CSS", "Motion", "UI/UX"],
    href: "https://orientacionvocacional.bue.edu.ar/",
  },
  {
    id: "prana-estudio",
    date: "2022",
    title: "Prana estudio",
    description:
      "Maquetado y desarrollo de la web de Prana estudio de diseño. El sitio oficial se rediseñó a fines de 2026: este enlace muestra la versión que desarrollé.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    href: "https://prana-estudio.vercel.app/",
  },
  // {
  //   id: "ecommerce",
  //   date: "2022",
  //   title: "Ecommerce",
  //   description:
  //     "Tienda de puntos utilizando herramientas modernas para la gestión de productos y carrito de compras.",
  //   technologies: ["React", "Firebase", "HTML", "CSS", "JS"],
  //   href: "https://ecommerce-react-two.vercel.app/",
  // },
  // {
  //   id: "personal-argentina",
  //   date: "2022",
  //   title: "Personal Argentina",
  //   description:
  //     "Practica de maquetado y desarrollo de la Web de Personal Argentina. Implementación de lógica de negocio y manejo de datos en tiempo real.",
  //   technologies: ["React", "Bootstrap 5", "SASS", "Firebase"],
  //   href: "https://personal-argentina.vercel.app/",
  // },
  {
    id: "unidiversidad",
    date: "2021",
    title: "Unidiversidad",
    description:
      "Maquetado de la Web de Unidiversidad. Primer proyecto implementando librerías modernas de frontend.",
    technologies: ["React", "Bootstrap 5", "HTML", "CSS"],
    href: "https://www.unidiversidad.com.ar/",
  },
];
