// Work process steps data with tangible deliverables & visual artifacts
export const workSteps = [
    {
        title: 'Claridad & Kick-off',
        subtitle: 'Alineación & Definición',
        description:
            'Alineación inicial para definir objetivos, analizar restricciones reales de negocio y trazar la dirección estratégica del producto antes de diseñar.',
        deliverable: 'Brief de Producto & Alcance',
        deliverableDesc: 'Documento de alineación de objetivos, restricciones de negocio y backlog de problemas a resolver.',
        artifactImage: '/workprocess brief.webp',
        artifactCaption: 'Kick-off de requerimientos y alineación de producto',
        tags: ['Objetivos', 'Restricciones', 'Backlog'],
    },
    {
        title: 'Investigación & Arquitectura',
        subtitle: 'Sitemap & User Flows',
        description:
            'Inmersión en el modelo mental de los usuarios. Mapeo de flujos críticos de interacción y jerarquía de navegación para no dejar cabos sueltos.',
        deliverable: 'User Flow & Mapa de Navegación',
        deliverableDesc: 'Estructuración lógica de caminos críticos para optimizar pasos y reducir fricción.',
        artifactImage: '/tienda-tecno-user-flow.webp',
        artifactCaption: 'User flow validando caminos y puntos de decisión',
        tags: ['User Flows', 'Sitemap', 'Arquitectura'],
    },
    {
        title: 'Ideación & Wireframing',
        subtitle: 'Estructura en Baja Fidelidad',
        description:
            'Exploración ágil de layouts y jerarquías de contenido. Validación rápida de la distribución de componentes sin distraer con colores o estilos finales.',
        deliverable: 'Wireframes en Baja Fidelidad',
        deliverableDesc: 'Esqueletos interactivos testeables para alinear expectativas con desarrolladores y stakeholders.',
        artifactImage: '/1-Home-baja-fidelidad.webp',
        artifactCaption: 'Wireframe en baja fidelidad testeando disposición y jerarquía',
        tags: ['Wireframes', 'Layout', 'Baja Fidelidad'],
    },
    {
        title: 'Testeo & Iteración',
        subtitle: 'Validación y Refinamiento',
        description:
            'Detección de fricciones operativas y sobrecarga cognitiva. Ciclos de feedback para simplificar flujos y pulir la experiencia de punta a punta.',
        deliverable: 'Evolución de Pantallas (V1 → V2)',
        deliverableDesc: 'Depuración sistemática de densidad visual y mejora de usabilidad basada en feedback real.',
        artifactImage: '/smartock-dashboard-v2.webp',
        artifactCaption: 'Iteración de dashboard reduciendo fricción y ruido visual',
        tags: ['Usabilidad', 'Iteración', 'Feedback'],
    },
    {
        title: 'Entrega & Handover Técnico',
        subtitle: 'Design System & Producción',
        description:
            'Preparación y documentación exhaustiva para desarrollo: variables de color, tokens, estados interactivos y componentes listos para producción.',
        deliverable: 'UI en Alta & Tokens para Devs',
        deliverableDesc: 'Componentes y pantallas listas en producción garantizando fidelidad entre diseño y código.',
        artifactImage: '/smartock-dashboard-v3.webp',
        artifactCaption: 'Producto final en alta fidelidad y operando en producción',
        tags: ['Design System', 'Tokens', 'Handover Dev'],
    },
];

