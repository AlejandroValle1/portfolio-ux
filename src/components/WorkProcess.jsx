import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

import { usePerformance }  from '../context/PerformanceContext';
import { workPhases }      from '../data/workPhases';
import SectionVoiceNote    from './SectionVoiceNote';
import PhaseCard           from './WorkProcess/PhaseCard';
import IterationLoop       from './WorkProcess/IterationLoop';

/**
 * PhaseSplineConnector — Conector orgánico en "S" con animación continua de avance.
 *
 * Movimientos dinámicos continuos:
 * - Trazo punteado que fluye de forma continua de izquierda a derecha (Fase N → Fase N+1).
 * - Punta de flecha (→) con desplazamiento rítmico hacia adelante indicando progreso activo.
 */
const PhaseSplineConnector = ({ color, index }) => (
    <div
        aria-hidden="true"
        style={{
            width: '38px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'stretch',
            position: 'relative',
            minHeight: '340px',
        }}
    >
        <svg
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
            viewBox="0 0 38 360"
            preserveAspectRatio="none"
        >
            {/* Trazo 1: Línea guía de base */}
            <path
                d="M 0,255 L 14,255 Q 20,255 20,245 L 20,115 Q 20,105 26,105 L 34,105"
                fill="none"
                stroke={color}
                strokeWidth="1.6"
                strokeOpacity="0.22"
            />

            {/* Trazo 2: Flujo activo continuo que viaja de izquierda a derecha por la S */}
            <motion.path
                d="M 0,255 L 14,255 Q 20,255 20,245 L 20,115 Q 20,105 26,105 L 34,105"
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeDasharray="8 6"
                strokeLinecap="round"
                animate={{ strokeDashoffset: [56, 0] }}
                transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    ease: 'linear',
                    delay: index * 0.2,
                }}
                style={{ strokeOpacity: 0.85 }}
            />

            {/* Trazo 3: Flecha hacia la derecha (→) en movimiento de avance rítmico continuo */}
            <motion.path
                d="M 28,100 L 35,105 L 28,110"
                fill="none"
                stroke={color}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ x: [0, 5, 0] }}
                transition={{
                    repeat: Infinity,
                    duration: 1.4,
                    ease: 'easeInOut',
                    delay: index * 0.25,
                }}
                style={{ strokeOpacity: 0.95 }}
            />
        </svg>
    </div>
);

/* ─── WorkProcess Section ───────────────────────────────────────── */
const WorkProcess = () => {
    const { isMobile } = usePerformance();

    return (
        <section
            id="process"
            className="container"
            style={{
                paddingBottom: isMobile ? 'var(--space-10)' : 'var(--space-16)',
                paddingTop: 'var(--space-10)',
            }}
        >
            {/* ── Nota de voz del autor ── */}
            <SectionVoiceNote sectionId="process" />

            {/* ── Header de sección ── */}
            <div style={{ textAlign: 'center', marginBottom: isMobile ? 'var(--space-6)' : 'var(--space-8)' }}>
                <motion.span
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    style={{
                        fontSize: '0.82rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.16em',
                        fontWeight: 'var(--fw-bold)',
                        color: 'var(--accent-primary)',
                        display: 'block',
                        marginBottom: '6px',
                    }}
                >
                    Metodología & Entregables
                </motion.span>

                <motion.h2
                    className="brutalist-title"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    style={{
                        fontSize: 'clamp(2.4rem, 6.5vw, 5rem)',
                        color: 'var(--text-color)',
                        lineHeight: 1,
                        margin: '0 0 var(--space-2) 0',
                    }}
                >
                    CÓMO TRABAJO
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.14 }}
                    style={{
                        maxWidth: '560px',
                        margin: '0 auto',
                        fontSize: '1rem',
                        lineHeight: 1.55,
                        opacity: 0.85,
                        fontWeight: 'var(--fw-medium)',
                        color: 'var(--text-color)',
                    }}
                >
                    Design Thinking aplicado en 3 fases y 6 pasos concretos: de la inmersión del problema al handoff técnico para desarrollo.
                </motion.p>
            </div>

            {/* ── Desktop: 3 Fases con Conectores en S y Loop continuo superior ── */}
            {!isMobile ? (
                <div
                    style={{
                        position: 'relative',
                        paddingTop: '50px', // Espacio para el IterationLoop
                    }}
                >
                    {/* Indicador curvo de iteración continua sobre Fases 2 y 3 */}
                    <IterationLoop isMobile={false} phase2Color={workPhases[1].color} />

                    {/* Fases + Conectores Spline */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'stretch',
                            gap: '0',
                        }}
                    >
                        {workPhases.map((phase, phaseIndex) => (
                            <React.Fragment key={phase.id}>
                                <PhaseCard
                                    phase={phase}
                                    phaseIndex={phaseIndex}
                                    isMobile={false}
                                />
                                {phaseIndex < workPhases.length - 1 && (
                                    <PhaseSplineConnector
                                        color={workPhases[phaseIndex + 1].color}
                                        index={phaseIndex}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            ) : (
                /* ── Mobile: Fases apiladas verticalmente ── */
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-4)',
                    }}
                >
                    {workPhases.map((phase, phaseIndex) => (
                        <PhaseCard
                            key={phase.id}
                            phase={phase}
                            phaseIndex={phaseIndex}
                            isMobile={true}
                        />
                    ))}

                    {/* Indicador de iteración Mobile */}
                    <IterationLoop isMobile={true} phase2Color={workPhases[1].color} />
                </div>
            )}
        </section>
    );
};

export default WorkProcess;
