import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';

import { useScrollSpotlight } from '../hooks/useScrollSpotlight';

const featuredProject = {
    id: 'smartock',
    title: "SMARTOCK",
    badge: "CASO DESTACADO · B2B SAAS EN PRODUCCIÓN",
    intro: "Cómo transformé un sistema de gestión saturado en una plataforma ágil para comercios y PyMEs que están pasando del papel al digital.",
    bullets: [
        "Modelado de Despiece para carnicerías y distribución",
        "Sistema de diseño white-label con arquitectura de tokens",
        "Landing Page v3 de conversión y posicionamiento"
    ],
    tags: ["B2B SaaS", "Product Design", "Design System", "IA"],
    link: "/smartock",
    image: "/Mockup-home-smartock.webp",
    imgStyle: { objectFit: 'contain', scale: 1.15, backgroundColor: '#fff' }
};

const secondaryProjects = [
    {
        id: 'separa',
        title: "SE-PA-RÁ",
        badge: "MOBILE APP",
        intro: "App que convierte el reciclaje urbano en un hábito mediante gamificación y un sistema de incentivos.",
        tags: ["Gamificación", "UX Research", "Hábitos"],
        link: "/separa",
        image: "/Mockup-home-separa.webp",
    },
    {
        id: 'azafran',
        title: "AZAFRÁN MENDOZA",
        badge: "REDESIGN",
        intro: "Rediseño de la experiencia digital y sistema de reservas nativo, asimétrico y elástico para restaurante de alta gama.",
        tags: ["Gastronomía Michelin", "Sistema Reservas", "UI/UX"],
        link: "/azafran",
        image: "/Mockup-home-azafran.webp",
    },
    {
        id: 'tienda-tecno',
        title: "TIENDA TECNO",
        badge: "E-COMMERCE",
        intro: "E-commerce de hardware diseñado para 3 perfiles de usuario distintos, desde wireframe en baja fidelidad hasta prototipo final.",
        tags: ["UX Architecture", "Wireframing", "User Flow"],
        link: "/tienda-tecno",
        image: "/Mockup-home-tienda_tecno.webp",
    }
];

// Desktop: clip-path reveal + parallax + hover zoom
// Mobile: imagen estática plana, sin animaciones
const ParallaxImage = ({ src, alt, imgStyle = {}, isMobile = false, isLowPerformance = false }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const containerRef = useRef(null);
    const imgRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], (isMobile || isLowPerformance) ? [0, 0] : [10, -10]);

    useEffect(() => {
        const img = imgRef.current;
        if (img) {
            if (img.complete) setIsLoaded(true);
            else {
                const onLoad = () => setIsLoaded(true);
                img.addEventListener('load', onLoad);
                return () => img.removeEventListener('load', onLoad);
            }
        }
    }, [src]);

    if (isMobile || isLowPerformance) {
        return (
            <img
                src={src}
                alt={alt}
                style={{
                    display: 'block',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                }}
            />
        );
    }

    const baseScale = imgStyle.scale || 1;
    const hoverScaleValue = baseScale * 0.97;
    const { scale: imgScale, ...restImgStyle } = imgStyle;

    return (
        <motion.div
            ref={containerRef}
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
        >
            {!isLoaded && (
                <div className="skeleton-shimmer" style={{
                    width: '100%', height: '100%',
                    position: 'absolute', top: 0, left: 0,
                    zIndex: 2, backgroundColor: 'rgba(255,255,255,0.05)'
                }} />
            )}
            <motion.img
                ref={imgRef}
                src={src}
                alt={alt}
                whileHover={{ scale: hoverScaleValue }}
                initial={{ scale: baseScale }}
                animate={{ scale: baseScale }}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: isLoaded ? 1 : 0,
                    transition: 'opacity 0.6s ease',
                    position: 'relative',
                    zIndex: 1,
                    y,
                    ...restImgStyle
                }}
                transition={{ scale: { duration: 0.5, ease: [0.33, 1, 0.68, 1] } }}
                onLoad={() => setIsLoaded(true)}
            />
        </motion.div>
    );
};

const Projects = () => {
    const { isLowEnd, isMobile } = usePerformance();

    return (
        <section
            id="projects"
            className="container"
            style={{ paddingBottom: 'var(--space-24)', paddingTop: 'var(--space-8)' }}
        >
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
                    Portfolio Seleccionado
                </motion.span>
                <motion.h2
                    className="brutalist-title"
                    initial={{ opacity: 0, y: 25 }}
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
                    PROYECTOS
                </motion.h2>
            </div>

            {/* 1. CASO DESTACADO (FEATURED): SMARTOCK */}
            <div style={{ marginBottom: 'var(--space-16)' }}>
                <Link
                    to={featuredProject.link}
                    aria-label={`Ver caso de estudio destacado: ${featuredProject.title}`}
                    style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                    <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6 }}
                        whileHover={!isMobile ? { y: -4, boxShadow: '0 25px 60px rgba(0,0,0,0.12), 0 0 0 2px var(--accent-primary)' } : undefined}
                        whileTap={{ scale: 0.99 }}
                        className="glass-card"
                        style={{
                            display: 'flex',
                            flexDirection: isMobile ? 'column' : 'row',
                            alignItems: 'stretch',
                            cursor: 'pointer',
                            borderRadius: 'var(--radius-card)',
                            overflow: 'hidden',
                            backgroundColor: 'var(--surface-color)',
                            border: '1.5px solid var(--border-inactive)',
                            boxShadow: '0 16px 40px rgba(0,0,0,0.06)',
                            transition: 'all 0.35s ease'
                        }}
                    >
                        {/* Featured Image */}
                        <div style={{
                            flex: isMobile ? 'none' : '0 0 54%',
                            width: isMobile ? '100%' : '54%',
                            height: isMobile ? '260px' : 'auto',
                            minHeight: isMobile ? '260px' : '480px',
                            backgroundColor: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                            borderBottom: isMobile ? '1px solid var(--border-inactive)' : 'none',
                            borderRight: isMobile ? 'none' : '1px solid var(--border-inactive)',
                        }}>
                            <ParallaxImage
                                src={featuredProject.image}
                                alt={`Mockup de ${featuredProject.title}`}
                                imgStyle={featuredProject.imgStyle}
                                isMobile={isMobile}
                                isLowPerformance={isLowEnd}
                            />
                        </div>

                        {/* Featured Content */}
                        <div style={{
                            flex: '1',
                            padding: isMobile ? 'var(--space-6)' : 'var(--space-8)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: 'var(--space-3)'
                        }}>
                            <div>
                                {/* Single Badge at top */}
                                <div style={{ marginBottom: 'var(--space-2)' }}>
                                    <span style={{
                                        fontSize: '0.72rem',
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
                                        {featuredProject.badge}
                                    </span>
                                </div>

                                <h3 style={{
                                    fontSize: isMobile ? '2.2rem' : 'clamp(2.5rem, 5vw, 4rem)',
                                    fontWeight: 'var(--fw-black)',
                                    lineHeight: 1.0,
                                    letterSpacing: '-0.04em',
                                    margin: '0 0 var(--space-3) 0',
                                    color: 'var(--text-color)'
                                }}>
                                    {featuredProject.title}
                                </h3>

                                <p style={{
                                    fontSize: isMobile ? '1rem' : '1.18rem',
                                    lineHeight: 1.6,
                                    opacity: 0.9,
                                    margin: '0 0 var(--space-4) 0',
                                    fontWeight: 'var(--fw-medium)',
                                    maxWidth: '48ch'
                                }}>
                                    {featuredProject.intro}
                                </p>

                                {/* Tags as clean editorial text, not badges */}
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'var(--fw-bold)',
                                    letterSpacing: '0.06em',
                                    textTransform: 'uppercase',
                                    color: 'var(--text-color)',
                                    opacity: 0.72
                                }}>
                                    {featuredProject.tags.map((tag, i) => (
                                        <React.Fragment key={i}>
                                            <span>{tag}</span>
                                            {i < featuredProject.tags.length - 1 && (
                                                <span style={{ color: 'var(--accent-primary)', opacity: 0.9 }}>·</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>

                            {/* CTA on its own dedicated row */}
                            <div style={{ flex: 1, minHeight: 'var(--space-4)' }} />
                            <div style={{
                                display: 'flex',
                                justifyContent: isMobile ? 'stretch' : 'flex-end',
                                width: '100%',
                                paddingTop: 'var(--space-2)'
                            }}>
                                <motion.div
                                    className="btn-elegant"
                                    initial="initial"
                                    whileHover="hover"
                                    style={isMobile ? {
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '10px',
                                        width: '100%',
                                        padding: '14px 16px',
                                        borderRadius: 'var(--radius-small)',
                                        border: '2px solid var(--accent-primary)',
                                        color: 'var(--text-color)',
                                        fontSize: '0.85rem',
                                        fontWeight: 'var(--fw-bold)',
                                        background: 'transparent',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        whiteSpace: 'nowrap'
                                    } : {
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '14px 36px',
                                        borderRadius: 'var(--radius-pill)',
                                        border: '1.5px solid var(--accent-primary)',
                                        color: 'var(--text-color)',
                                        fontSize: '1rem',
                                        fontWeight: 'var(--fw-bold)',
                                        background: 'transparent',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em',
                                        whiteSpace: 'nowrap',
                                        flexShrink: 0
                                    }}
                                >
                                    Ver caso de estudio
                                    <motion.span 
                                        variants={{ 
                                            initial: { x: 0, y: 0 },
                                            hover: { x: 3, y: -3 } 
                                        }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        style={{ display: 'inline-block', fontSize: isMobile ? '1.1rem' : '1.2rem' }}
                                    >
                                        ↗
                                    </motion.span>
                                </motion.div>
                            </div>
                        </div>
                    </motion.article>
                </Link>
            </div>

            {/* 2. GRID DE PROYECTOS SECUNDARIOS */}
            <div>
                <div style={{ marginBottom: 'var(--space-6)' }}>
                    <h4 style={{
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        fontWeight: 'var(--fw-bold)',
                        opacity: 0.7,
                        margin: 0
                    }}>
                        Otros Proyectos Seleccionados
                    </h4>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                    gap: isMobile ? 'var(--space-6)' : 'var(--space-6)'
                }}>
                    {secondaryProjects.map((project, index) => (
                        <Link
                            key={project.id}
                            to={project.link}
                            aria-label={`Ver caso ${project.title}`}
                            style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}
                        >
                            <motion.article
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={!isMobile ? { y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1), 0 0 0 1.5px var(--accent-primary)' } : undefined}
                                whileTap={{ scale: 0.98 }}
                                className="glass-card"
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    width: '100%',
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    backgroundColor: 'var(--surface-color)',
                                    border: '1.5px solid var(--border-inactive)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {/* Thumbnail with breathing room */}
                                <div style={{
                                    height: '210px',
                                    width: '100%',
                                    backgroundColor: '#fff',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '16px',
                                    borderBottom: '1px solid var(--border-inactive)'
                                }}>
                                    <img
                                        src={project.image}
                                        alt={`Mockup ${project.title}`}
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            width: 'auto',
                                            height: 'auto',
                                            objectFit: 'contain'
                                        }}
                                    />
                                </div>

                                {/* Body with generous padding */}
                                <div style={{
                                    padding: 'var(--space-4)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    flex: 1,
                                    gap: 'var(--space-4)'
                                }}>
                                    <div>
                                        {/* Pill Badge at top */}
                                        <div style={{ marginBottom: '8px' }}>
                                            <span style={{
                                                fontSize: '0.72rem',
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
                                                {project.badge}
                                            </span>
                                        </div>

                                        <h4 style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 'var(--fw-black)',
                                            margin: '0 0 10px 0',
                                            lineHeight: 1.1,
                                            letterSpacing: '-0.02em',
                                            color: 'var(--text-color)'
                                        }}>
                                            {project.title}
                                        </h4>
                                        <p style={{
                                            fontSize: '0.92rem',
                                            lineHeight: 1.6,
                                            opacity: 0.85,
                                            margin: '0 0 var(--space-3) 0'
                                        }}>
                                            {project.intro}
                                        </p>

                                        {/* Tags as clean editorial text, not badges */}
                                        <div style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            gap: '6px',
                                            fontSize: '0.75rem',
                                            fontWeight: 'var(--fw-bold)',
                                            letterSpacing: '0.05em',
                                            textTransform: 'uppercase',
                                            color: 'var(--text-color)',
                                            opacity: 0.7
                                        }}>
                                            {project.tags.map((tag, i) => (
                                                <React.Fragment key={i}>
                                                    <span>{tag}</span>
                                                    {i < project.tags.length - 1 && (
                                                        <span style={{ color: 'var(--accent-primary)', opacity: 0.8 }}>·</span>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'flex-end',
                                        alignItems: 'center',
                                        paddingTop: 'var(--space-3)',
                                        borderTop: '1px solid var(--border-inactive)',
                                        marginTop: 'auto'
                                    }}>
                                        <motion.div
                                            className="btn-elegant"
                                            initial="initial"
                                            whileHover="hover"
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '10px 22px',
                                                borderRadius: 'var(--radius-pill)',
                                                border: '1.5px solid var(--accent-primary)',
                                                color: 'var(--text-color)',
                                                fontSize: '0.82rem',
                                                fontWeight: 'var(--fw-bold)',
                                                background: 'transparent',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.05em'
                                            }}
                                        >
                                            Ver caso
                                            <motion.span
                                                variants={{
                                                    initial: { x: 0, y: 0 },
                                                    hover: { x: 3, y: -3 }
                                                }}
                                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                                style={{ display: 'inline-block', fontSize: '0.95rem' }}
                                            >
                                                ↗
                                            </motion.span>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
