import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Sparkles, ArrowRightLeft } from 'lucide-react';
import { useVisitor } from '../context/VisitorContext';

const INTENT_CONFIG = {
    job: {
        roleLabel: 'Reclutador / Equipo',
        roleIcon: '🏢',
        bubbleAccent: '#FF5C28',
        sections: {
            projects: (name) =>
                `Mirá${name ? ` ${name}` : ''}, como tu interés es sumar talento al equipo, ordené los casos priorizando arquitectura de información, sistemas de diseño escalables y hand-off técnico listo para desarrolladores.`,
            about: (name) =>
                `Más allá de las herramientas,${name ? ` ${name}` : ''}, acá te cuento cómo me integro en equipos interdisciplinarios, mi formación técnica y cómo facilito la sincronía con ingeniería.`,
            process: (name) =>
                `Este es mi flujo de trabajo en producto:${name ? ` ${name}` : ''}, desde la investigación inicial hasta la documentación de tokens y pruebas de usabilidad antes del release.`,
            contact: (name) =>
                `¿Te parece que podemos hacer buen match con tu equipo,${name ? ` ${name}` : ''}? Hablemos de los desafíos que tienen por delante.`
        }
    },
    freelance: {
        roleLabel: 'Cliente / Proyecto',
        roleIcon: '💼',
        bubbleAccent: '#FFB347',
        sections: {
            projects: (name) =>
                `¡Hola${name ? ` ${name}` : ''}! Para ayudarte a visualizar cómo podemos llevar tu idea al mercado, destaqué los proyectos donde trabajé de punta a punta: desde el modelo de negocio hasta interfaces que convierten.`,
            about: (name) =>
                `${name ? `${name}, t` : 'T'}e cuento cómo trabajo como partner estratégico: me enfoco en que cada peso y cada decisión de diseño responda a los objetivos comerciales de tu negocio.`,
            process: (name) =>
                `Así convertimos tu requerimiento en una solución tangible,${name ? ` ${name}` : ''}: con validaciones constantes, entregables claros y sin sorpresas de presupuesto.`,
            contact: (name) =>
                `¿Tenés una idea o producto que querés lanzar o rediseñar,${name ? ` ${name}` : ''}? Charlemos y evaluamos juntos el alcance.`
        }
    },
    explore: {
        roleLabel: 'Exploración Libre',
        roleIcon: '🚀',
        bubbleAccent: '#1A3350',
        sections: {
            projects: (name) =>
                `¡Te doy la bienvenida a mis casos de estudio${name ? `, ${name}` : ''}! Te invito a explorar los desafíos reales, las decisiones descartadas y el razonamiento detrás de cada pantalla.`,
            about: (name) =>
                `Un recorrido por mi camino profesional${name ? `, ${name}` : ''}: de la carrera de Comunicación al diseño de sistemas complejos y código.`,
            process: (name) =>
                `${name ? `${name}, e` : 'E'}sta es la metodología de 4 fases que utilizo para transformar problemas difusos en experiencias intuitivas y medibles.`,
            contact: (name) =>
                `Gracias por recorrer mi trabajo${name ? `, ${name}` : ''}. Si te resonó mi enfoque, siempre estoy abierto a intercambiar ideas o conectar.`
        }
    }
};

const SectionVoiceNote = ({ sectionId, style = {} }) => {
    const { name, intent, setIntent } = useVisitor();

    const currentIntent = intent || 'explore';
    const config = INTENT_CONFIG[currentIntent] || INTENT_CONFIG.explore;
    const textGenerator = config.sections[sectionId] || config.sections.projects;
    const narrativeText = textGenerator(name);

    const handleCycleIntent = () => {
        const intents = ['job', 'freelance', 'explore'];
        const nextIndex = (intents.indexOf(currentIntent) + 1) % intents.length;
        setIntent(intents[nextIndex]);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
                maxWidth: '860px',
                margin: '0 auto var(--space-8) auto',
                padding: '16px 22px',
                borderRadius: '24px',
                backgroundColor: 'var(--surface-color)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1.5px solid var(--border-inactive)',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.08), 0 0 18px var(--accent-glow)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                position: 'relative',
                ...style
            }}
        >
            {/* Avatar de Ale con badge de estado */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
                <img
                    src="/ale-valle-selfie.webp"
                    alt="Alejandro Valle"
                    style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--accent-primary)',
                        display: 'block'
                    }}
                />
                <span
                    title="Alejandro conectado"
                    style={{
                        position: 'absolute',
                        bottom: '0px',
                        right: '0px',
                        width: '12px',
                        height: '12px',
                        backgroundColor: 'var(--status-online)',
                        border: '2px solid var(--online-border)',
                        borderRadius: '50%'
                    }}
                />
            </div>

            {/* Contenido conversacional */}
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '6px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                            fontSize: '0.78rem',
                            fontWeight: 'var(--fw-black)',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            color: 'var(--text-color)'
                        }}>
                            Alejandro Valle
                        </span>
                        <span style={{
                            fontSize: '0.7rem',
                            fontWeight: 'var(--fw-bold)',
                            padding: '3px 9px',
                            borderRadius: 'var(--radius-pill)',
                            backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                            color: 'var(--accent-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}>
                            <Sparkles size={11} />
                            Foco: {config.roleIcon} {config.roleLabel}
                        </span>
                    </div>

                    {/* Botón para cambiar perspectiva en el momento */}
                    <button
                        onClick={handleCycleIntent}
                        type="button"
                        aria-label="Cambiar perspectiva de visualización"
                        title="Cambiar perspectiva de navegación"
                        style={{
                            background: 'var(--control-bg)',
                            border: '1px solid var(--border-inactive)',
                            borderRadius: 'var(--radius-pill)',
                            padding: '4px 11px',
                            fontSize: '0.7rem',
                            fontWeight: 'var(--fw-bold)',
                            color: 'var(--text-color)',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            transition: 'all 0.2s ease',
                            opacity: 0.9
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.borderColor = 'var(--accent-primary)';
                            e.currentTarget.style.color = 'var(--accent-primary)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.opacity = '0.75';
                            e.currentTarget.style.borderColor = 'var(--border-inactive)';
                            e.currentTarget.style.color = 'var(--text-color)';
                        }}
                    >
                        <ArrowRightLeft size={10} />
                        Cambiar perspectiva
                    </button>
                </div>

                <p style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    lineHeight: 1.5,
                    color: 'var(--text-color)',
                    fontWeight: 'var(--fw-medium)',
                    opacity: 0.95
                }}>
                    "{narrativeText}"
                </p>
            </div>
        </motion.div>
    );
};

export default SectionVoiceNote;
