import React from 'react';
import { motion } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';

const Hero = () => {
    const { isMobile } = usePerformance();

    const scrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <section style={{
            minHeight: isMobile ? 'auto' : '100vh',
            paddingTop: isMobile ? '60px' : '160px', 
            paddingBottom: isMobile ? 'var(--space-12)' : 'var(--space-12)',
            position: 'relative',
            overflow: 'hidden',
            backgroundImage: 'var(--main-gradient)',
            backgroundSize: 'cover',
            color: 'var(--text-color)'
        }}>
            <div className="container hero-container" style={{ position: 'relative', zIndex: 2 }}>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="brutalist-title"
                    style={{
                        fontSize: 'clamp(2.5rem, 10vw, 7.5rem)', 
                        marginBottom: isMobile ? 'var(--space-4)' : 'var(--space-3)', 
                        lineHeight: 1, 
                        letterSpacing: '-0.04em'
                    }}
                >
                    DISEÑO CON <br />
                    DIRECCIÓN
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="editorial-paragraph"
                    style={{
                        maxWidth: '720px', 
                        marginBottom: isMobile ? 'var(--space-12)' : 'var(--space-8)',
                        fontSize: isMobile ? '1.1rem' : '1.35rem',
                        lineHeight: 1.5,
                        fontWeight: 'var(--fw-medium)'
                    }}
                >
                    Diseño productos digitales donde cada flujo tiene una intención y cada pantalla explica su función sin manuales de usuario. Si un sistema es complejo, el diseño tiene que absorber esa complejidad, no trasladársela a la persona.
                </motion.p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    width: '100%',
                    position: 'relative',
                    zIndex: 10
                }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: 1,
                            y: [0, 10, 0]
                        }}
                        transition={{
                            opacity: { delay: 0.5, duration: 0.8 },
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        className="hero-cta-wrapper"
                    >
                        <motion.button
                            onClick={scrollToProjects}
                            className="hero-cta btn-elegant"
                            whileTap={{ scale: 0.98 }}
                            style={{
                                padding: isMobile ? '1rem 2.5rem' : '1.2rem 3.5rem',
                                fontSize: isMobile ? '0.9rem' : '1rem',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                color: 'var(--text-color)',
                                border: '1.5px solid var(--accent-primary)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                borderRadius: 'var(--radius-pill)',
                                fontWeight: 'var(--fw-bold)',
                                letterSpacing: '0.05em',
                                cursor: 'pointer'
                            }}
                        >
                            EXPLORÁ MI TRABAJO
                            <motion.span 
                                animate={{ y: [-3, 3, -3] }}
                                transition={{ 
                                    duration: 2, 
                                    repeat: Infinity, 
                                    ease: "easeInOut" 
                                }}
                                style={{ 
                                    display: 'inline-flex', 
                                    alignItems: 'center',
                                    fontSize: '1.2rem',
                                    lineHeight: 1
                                }}
                            >
                                ↓
                            </motion.span>
                        </motion.button>
                    </motion.div>
                </div>

            </div>

            {/* Gradiente de transición al fondo sólido */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '150px',
                background: 'linear-gradient(to bottom, transparent, var(--bg-color))',
                pointerEvents: 'none',
                zIndex: 0
            }} />
        </section>
    );
};

export default Hero;
