import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

/**
 * StepRow — Tarjeta de paso metodológico dentro de una PhaseCard.
 *
 * Características animadas:
 * - Entrada secuencial con posicionamiento lateral (x: -22 → 0).
 * - Micro-pop del badge numérico.
 * - Flecha vertical descendente (↓) en movimiento continuo señalando el avance al siguiente paso.
 */
const StepRow = ({ step, phaseColor, isLast, stepIndex = 0, phaseIndex = 0 }) => {
    // Stagger perceptible para que se aprecie la entrada y el posicionamiento
    const entryDelay = phaseIndex * 0.15 + 0.15 + stepIndex * 0.12;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
            {/* ── Micro-card del Paso ── */}
            <motion.div
                initial={{ opacity: 0, x: -22, y: 8 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{
                    duration: 0.45,
                    delay: entryDelay,
                    ease: [0.16, 1, 0.3, 1], // Smooth deceleration
                }}
                whileHover={{
                    y: -2,
                    borderColor: `color-mix(in srgb, ${phaseColor} 55%, var(--wp-card-border))`,
                    backgroundColor: 'var(--wp-step-hover-bg)',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                    transition: { duration: 0.18 },
                }}
                style={{
                    backgroundColor: 'var(--wp-step-bg)',
                    border: '1px solid var(--wp-step-border)',
                    borderRadius: '16px',
                    padding: '16px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                }}
            >
                {/* Header del Step: Número + Título */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <motion.span
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.3,
                            delay: entryDelay + 0.08,
                            ease: [0.34, 1.56, 0.64, 1],
                        }}
                        style={{
                            fontSize: '0.74rem',
                            fontWeight: '900',
                            fontFamily: 'var(--font-heading)',
                            color: phaseColor,
                            letterSpacing: '0.04em',
                            padding: '2px 8px',
                            borderRadius: '6px',
                            backgroundColor: `color-mix(in srgb, ${phaseColor} 12%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${phaseColor} 30%, transparent)`,
                            lineHeight: 1.2,
                        }}
                    >
                        {step.stepNumber}
                    </motion.span>

                    <h4
                        style={{
                            fontSize: '0.9rem',
                            fontWeight: '800',
                            letterSpacing: '-0.01em',
                            lineHeight: 1.25,
                            margin: 0,
                            color: 'var(--text-color)',
                            fontFamily: 'var(--font-heading)',
                        }}
                    >
                        {step.title}
                    </h4>
                </div>

                {/* Descripción concisa y legible */}
                <p
                    style={{
                        fontSize: '0.8rem',
                        lineHeight: 1.5,
                        margin: 0,
                        color: 'var(--text-color)',
                        opacity: 0.8,
                        fontWeight: '500',
                    }}
                >
                    {step.description}
                </p>

                {/* Deliverable Pill — Token de entrega tangible */}
                <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: entryDelay + 0.16 }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        alignSelf: 'flex-start',
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: `color-mix(in srgb, ${phaseColor} 8%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${phaseColor} 22%, transparent)`,
                        marginTop: '2px',
                    }}
                >
                    <span
                        style={{
                            width: '5px',
                            height: '5px',
                            borderRadius: '50%',
                            backgroundColor: phaseColor,
                            display: 'inline-block',
                            boxShadow: `0 0 6px ${phaseColor}`,
                        }}
                    />
                    <span
                        style={{
                            fontSize: '0.67rem',
                            fontWeight: '700',
                            color: 'var(--text-color)',
                            letterSpacing: '0.01em',
                            opacity: 0.92,
                        }}
                    >
                        {step.deliverable}
                    </span>
                </motion.div>
            </motion.div>

            {/* ── Flecha descendente animada en movimiento continuo (↓) ── */}
            {!isLast && (
                <div
                    aria-hidden="true"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '32px',
                        position: 'relative',
                    }}
                >
                    <motion.svg
                        width="14"
                        height="22"
                        viewBox="0 0 14 22"
                        fill="none"
                        animate={{ y: [0, 4, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 1.6,
                            ease: 'easeInOut',
                            delay: stepIndex * 0.2,
                        }}
                    >
                        {/* Línea guía vertical */}
                        <line
                            x1="7"
                            y1="2"
                            x2="7"
                            y2="16"
                            stroke={phaseColor}
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeOpacity="0.5"
                        />
                        {/* Punta de flecha con pulso de luz */}
                        <motion.path
                            d="M 3,11 L 7,17 L 11,11"
                            stroke={phaseColor}
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            animate={{ opacity: [0.6, 1, 0.6] }}
                            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                        />
                    </motion.svg>
                </div>
            )}
        </div>
    );
};

export default StepRow;
