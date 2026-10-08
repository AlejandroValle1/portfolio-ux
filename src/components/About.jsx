import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';
import ImageWithSkeleton from './ImageWithSkeleton';

const About = () => {
    const { isMobile } = usePerformance();

    return (
        <section id="about" className="container" style={{ paddingBottom: 'var(--space-24)', paddingTop: 'var(--space-8)' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                <motion.span
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: '0.85rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontWeight: 'var(--fw-bold)',
                        color: 'var(--accent-primary)',
                        display: 'block',
                        marginBottom: '8px'
                    }}
                >
                    Detrás del Trabajo
                </motion.span>
                <motion.h2
                    className="brutalist-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                        color: 'var(--text-color)',
                        lineHeight: 1,
                        margin: 0
                    }}
                >
                    SOBRE MÍ
                </motion.h2>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6 }}
                className="glass-card"
                style={{
                    backgroundColor: 'var(--surface-color)',
                    backdropFilter: isMobile ? 'none' : 'blur(12px)',
                    border: '1.5px solid var(--border-inactive)',
                    borderRadius: 'var(--radius-card)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: 'stretch',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.06)'
                }}
            >
                {/* Visual / Photo column */}
                <div style={{
                    flex: isMobile ? 'none' : '0 0 38%',
                    width: isMobile ? '100%' : '38%',
                    minHeight: isMobile ? '280px' : '420px',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRight: isMobile ? 'none' : '1px solid var(--border-inactive)',
                    borderBottom: isMobile ? '1px solid var(--border-inactive)' : 'none',
                    backgroundColor: 'rgba(0,0,0,0.04)'
                }}>
                    <ImageWithSkeleton
                        src="/ale-valle-selfie.webp"
                        alt="Alejandro Valle"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: 'grayscale(15%) contrast(105%)'
                        }}
                    />
                </div>

                {/* Content & Narrative column */}
                <div style={{
                    flex: 1,
                    padding: isMobile ? 'var(--space-6)' : 'var(--space-8)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 'var(--space-6)'
                }}>
                    <div>
                        <div style={{ marginBottom: 'var(--space-3)' }}>
                            <span style={{
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.12em',
                                fontWeight: 'var(--fw-black)',
                                color: 'var(--accent-primary)',
                                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                                padding: '4px 10px',
                                borderRadius: 'var(--radius-pill)',
                                border: '1px solid var(--accent-primary)',
                                display: 'inline-block'
                            }}>
                                Product Designer · UX/UI
                            </span>
                        </div>

                        <h3 style={{
                            fontSize: isMobile ? '1.8rem' : '2.2rem',
                            fontWeight: 'var(--fw-black)',
                            letterSpacing: '-0.03em',
                            lineHeight: 1.15,
                            margin: '0 0 var(--space-4) 0',
                            color: 'var(--text-color)'
                        }}>
                            DISEÑO CON DIRECCIÓN Y CRITERIO ESTRATÉGICO
                        </h3>

                        <p style={{
                            fontSize: isMobile ? '1rem' : '1.1rem',
                            lineHeight: 1.6,
                            opacity: 0.9,
                            fontWeight: 'var(--fw-medium)',
                            margin: '0 0 var(--space-4) 0'
                        }}>
                            Con base en <strong>Ciencias de la Comunicación (UNT)</strong> y formación intensiva becada en <strong>Digitalers (Telecom)</strong>, concibo el diseño de productos digitales como un puente entre requerimientos de negocio y claridad cognitiva para las personas.
                        </p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                            gap: 'var(--space-3)',
                            paddingTop: 'var(--space-2)'
                        }}>
                            <div style={{
                                padding: '12px 14px',
                                borderRadius: 'var(--radius-inner)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                border: '1px solid var(--border-inactive)'
                            }}>
                                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7, fontWeight: 'var(--fw-bold)', marginBottom: '4px' }}>
                                    Enfoque
                                </div>
                                <div style={{ fontSize: '0.92rem', fontWeight: 'var(--fw-bold)', color: 'var(--text-color)' }}>
                                    SaaS & Sistemas Complejos
                                </div>
                            </div>

                            <div style={{
                                padding: '12px 14px',
                                borderRadius: 'var(--radius-inner)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                border: '1px solid var(--border-inactive)'
                            }}>
                                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7, fontWeight: 'var(--fw-bold)', marginBottom: '4px' }}>
                                    Fundamento
                                </div>
                                <div style={{ fontSize: '0.92rem', fontWeight: 'var(--fw-bold)', color: 'var(--text-color)' }}>
                                    Comunicación & Arquitectura
                                </div>
                            </div>

                            <div style={{
                                padding: '12px 14px',
                                borderRadius: 'var(--radius-inner)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                border: '1px solid var(--border-inactive)'
                            }}>
                                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7, fontWeight: 'var(--fw-bold)', marginBottom: '4px' }}>
                                    Cultura
                                </div>
                                <div style={{ fontSize: '0.92rem', fontWeight: 'var(--fw-bold)', color: 'var(--text-color)' }}>
                                    Feedback sin egos & Equipo
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTAs row */}
                    <div style={{
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        alignItems: isMobile ? 'stretch' : 'center',
                        justifyContent: 'flex-start',
                        gap: 'var(--space-4)',
                        paddingTop: 'var(--space-4)',
                        borderTop: '1px solid var(--border-inactive)'
                    }}>
                        <Link
                            to="/about"
                            style={{ textDecoration: 'none' }}
                        >
                            <motion.div
                                className="btn-elegant"
                                initial="initial"
                                whileHover="hover"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    padding: '12px 28px',
                                    borderRadius: 'var(--radius-pill)',
                                    border: '1.5px solid var(--accent-primary)',
                                    color: 'var(--text-color)',
                                    fontSize: '0.9rem',
                                    fontWeight: 'var(--fw-bold)',
                                    background: 'transparent',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em',
                                    width: isMobile ? '100%' : 'auto'
                                }}
                            >
                                Conocer más sobre mí
                                <motion.span
                                    variants={{
                                        initial: { x: 0 },
                                        hover: { x: 4 }
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    style={{ fontSize: '1.05rem' }}
                                >
                                    →
                                </motion.span>
                            </motion.div>
                        </Link>

                        <a
                            href="/CV_Alejandro_Valle.pdf"
                            download="CV_Alejandro_Valle.pdf"
                            style={{ textDecoration: 'none' }}
                        >
                            <motion.div
                                whileHover={{ opacity: 1, x: 2 }}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: isMobile ? 'center' : 'flex-start',
                                    gap: '8px',
                                    padding: '12px 20px',
                                    color: 'var(--text-color)',
                                    fontSize: '0.88rem',
                                    fontWeight: 'var(--fw-bold)',
                                    opacity: 0.75,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}
                            >
                                <span>📄</span>
                                <span>Descargar CV (PDF)</span>
                            </motion.div>
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
