// Work process phases — Design Thinking en 3 fases
// Vinculado al Design System de Alejandro Valle (Light / Dark Mode tokens)

export const workPhases = [
    {
        id: 'entender',
        phaseNumber: '01',
        phase: 'Entender',
        dtStage: 'Empatizar · Definir',
        color: 'var(--wp-phase-1)',
        steps: [
            {
                stepNumber: '01',
                title: 'Claridad & Kick-off',
                description:
                    'Objetivos, restricciones de negocio y backlog de problemas antes de diseñar una sola pantalla.',
                deliverable: 'Brief & Alcance de Producto',
            },
            {
                stepNumber: '02',
                title: 'Investigación & Arquitectura',
                description:
                    'Inmersión en el modelo mental del usuario. Mapeo de flujos críticos y jerarquía de navegación.',
                deliverable: 'User Flow & Arquitectura UX',
            },
        ],
    },
    {
        id: 'disenar',
        phaseNumber: '02',
        phase: 'Diseñar',
        dtStage: 'Idear · Prototipar',
        color: 'var(--wp-phase-2)',
        steps: [
            {
                stepNumber: '03',
                title: 'Ideación & Wireframing',
                description:
                    'Exploración de layouts en baja fidelidad. Validación rápida de jerarquía sin el ruido del color.',
                deliverable: 'Wireframes Low-Fi Validados',
            },
            {
                stepNumber: '04',
                title: 'UI de Alta Fidelidad',
                description:
                    'Pantallas definitivas con sistema de tokens, componentes y lógica de micro-interacciones.',
                deliverable: 'UI Kit & Design System',
            },
        ],
    },
    {
        id: 'validar',
        phaseNumber: '03',
        phase: 'Validar & Entregar',
        dtStage: 'Testear · Iterar',
        color: 'var(--wp-phase-3)',
        steps: [
            {
                stepNumber: '05',
                title: 'Testeo & Iteración',
                description:
                    'Detección de fricciones con usuarios reales. Ciclos ágiles de feedback para pulir la experiencia.',
                deliverable: 'Iteración V1 → V2 con Métricas',
            },
            {
                stepNumber: '06',
                title: 'Handover Técnico',
                description:
                    'Tokens, variables, estados y specs documentados. Producción limpia lista para el equipo dev.',
                deliverable: 'Design Tokens listos para Devs',
            },
        ],
    },
];
