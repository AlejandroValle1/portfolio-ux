import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import StepRow from './StepRow';

/**
 * PhaseCard — Contenedor visual de una fase completa de Design Thinking.
 *
 * Características animadas:
 * - Entrada suave con elevación progresiva (y: 32 → 0).
 * - Stagger secuencial por fase (Fase 1 → Fase 2 → Fase 3).
 * - Micro-interacción al hover con border glow dinámico.
 */
const PhaseCard = ({ phase, phaseIndex, isMobile }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{
                duration: 0.55,
                delay: phaseIndex * 0.15,
                ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
                y: -4,
                borderColor: `color-mix(in srgb, ${phase.color} 65%, transparent)`,
                boxShadow: `0 16px 36px rgba(0, 0, 0, 0.08), 0 0 24px -2px color-mix(in srgb, ${phase.color} 25%, transparent)`,
                transition: { duration: 0.2, ease: 'easeOut' },
            }}
            style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                border: `1.5px solid color-mix(in srgb, ${phase.color} 30%, var(--wp-card-border))`,
                borderRadius: '24px',
                backgroundColor: 'var(--wp-card-bg)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                overflow: 'hidden',
                minWidth: isMobile ? '100%' : '260px',
                position: 'relative',
                boxShadow: '0 4px 18px rgba(0, 0, 0, 0.02)',
            }}
        >
            {/* ── Phase Header ── */}
            <div
                style={{
                    padding: '22px 24px 16px 24px',
                    borderBottom: `1px solid color-mix(in srgb, ${phase.color} 15%, var(--wp-card-border))`,
                    background: `linear-gradient(180deg, color-mix(in srgb, ${phase.color} 6%, transparent) 0%, transparent 100%)`,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        marginBottom: '8px',
                    }}
                >
                    <span
                        style={{
                            fontSize: '0.68rem',
                            fontWeight: '900',
                            textTransform: 'uppercase',
                            letterSpacing: '0.14em',
                            color: phase.color,
                            fontFamily: 'var(--font-heading)',
                        }}
                    >
                        Fase {phase.phaseNumber}
                    </span>

                    <span
                        style={{
                            fontSize: '0.62rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            color: phase.color,
                            backgroundColor: `color-mix(in srgb, ${phase.color} 10%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${phase.color} 24%, transparent)`,
                            padding: '3px 9px',
                            borderRadius: 'var(--radius-pill)',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {phase.dtStage}
                    </span>
                </div>

                <h3
                    style={{
                        fontSize: isMobile ? '1.35rem' : 'clamp(1.15rem, 1.6vw, 1.45rem)',
                        fontWeight: '900',
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.1,
                        margin: 0,
                        color: 'var(--text-color)',
                        fontFamily: 'var(--font-heading)',
                    }}
                >
                    {phase.phase}
                </h3>
            </div>

            {/* ── Steps List ── */}
            <div
                style={{
                    padding: '18px 20px 22px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0,
                    flex: 1,
                    justifyContent: 'space-between',
                }}
            >
                {phase.steps.map((step, stepIndex) => (
                    <StepRow
                        key={step.stepNumber}
                        step={step}
                        phaseColor={phase.color}
                        isLast={stepIndex === phase.steps.length - 1}
                        stepIndex={stepIndex}
                        phaseIndex={phaseIndex}
                    />
                ))}
            </div>
        </motion.div>
    );
};

export default PhaseCard;
