import React from 'react';
import { motion } from 'framer-motion';

/**
 * ArtifactCard — Visual deliverable card corresponding to each step in WorkProcess scrollytelling.
 */
const ArtifactCard = ({ step, index, isActive, isLeft, isMobile, isLowEnd }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? 30 : -30, y: 15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            animate={!isMobile ? {
                y: isActive ? -6 : 0,
                boxShadow: isActive
                    ? '0 24px 50px rgba(0,0,0,0.18), 0 0 0 1.5px var(--accent-primary)'
                    : '0 8px 24px rgba(0,0,0,0.04)',
            } : {}}
            transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1]
            }}
            whileHover={!isMobile ? {
                y: -6,
                boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
            } : undefined}
            style={{
                backgroundColor: 'var(--surface-color)',
                backdropFilter: (isLowEnd || isMobile) ? 'none' : 'blur(12px)',
                border: `1.5px solid ${isActive ? 'var(--accent-primary)' : 'var(--border-inactive)'}`,
                borderRadius: 'var(--radius-card)',
                padding: '24px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    fontWeight: 'var(--fw-bold)',
                    color: 'var(--accent-primary)',
                    backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid var(--accent-primary)'
                }}>
                    Deliverable #{index + 1}
                </span>

                <span style={{
                    fontSize: '0.78rem',
                    opacity: 0.75,
                    fontWeight: 'var(--fw-medium)'
                }}>
                    {step.deliverable}
                </span>
            </div>

            {/* Artifact Image Frame */}
            <div style={{
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-inactive)',
                height: '190px',
                width: '100%',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'inset 0 0 12px rgba(0,0,0,0.03)'
            }}>
                <img
                    src={step.artifactImage}
                    alt={step.artifactCaption}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top',
                        display: 'block',
                        transition: 'transform 0.4s ease'
                    }}
                />
            </div>

            {/* Caption & Outcome */}
            <div>
                <p style={{
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                    opacity: 0.88,
                    margin: '0 0 10px 0',
                    fontWeight: 'var(--fw-medium)'
                }}>
                    {step.deliverableDesc}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {step.tags && step.tags.map((tag, tIdx) => (
                        <span
                            key={tIdx}
                            style={{
                                fontSize: '0.68rem',
                                opacity: 0.8,
                                fontWeight: 'var(--fw-bold)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.06em',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--border-inactive)',
                                padding: '3px 10px',
                                borderRadius: 'var(--radius-pill)'
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ArtifactCard;
