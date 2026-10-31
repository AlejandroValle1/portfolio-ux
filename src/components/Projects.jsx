import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';
import { useVisitor } from '../context/VisitorContext';
import SectionVoiceNote from './SectionVoiceNote';

const getSortedProjects = (currentIntent) => {
    if (currentIntent === 'job') {
        return [projectsData[0], projectsData[3], projectsData[1], projectsData[2]];
    }
    if (currentIntent === 'freelance') {
        return [projectsData[3], projectsData[2], projectsData[0], projectsData[1]];
    }
    return projectsData;
};

const projectsData = [
    {
        id: 'smartock',
        number: '01',
        title: 'SMARTOCK',
        tagline: 'De 40 planillas de papel a control de inventario y balance de despiece en tiempo real con 0 descuadres.',
        category: 'B2B SaaS · En Producción',
        badge: 'CASO DESTACADO',
        brandColor: '#FF5C28',
        role: 'Lead UX/UI Designer',
        year: '2024',
        metric: 'En producción activa B2B',
        readingTime: '4 min de lectura',
        image: '/Mockup-home-smartock.webp',
        imgScale: 1.05,
        link: '/smartock',
        tags: ['Product Design', 'Design System', 'B2B SaaS', 'IA'],
        heroStats: {
            left: { value: 'B2B SaaS', label: 'En Producción Activa', sub: 'Terminales POS & Franquicias' },
            right: { value: 'Tokens UI', label: 'Design System Atómico', sub: 'Arquitectura lista para React' }
        },
        fiveW: {
            who: 'PyMEs cárnicas, frigoríficos y cajeros de mostrador',
            what: 'SaaS modular B2B que digitaliza pesaje, stock y balance de cortes cárnicos en tiempo real',
            why: 'Pérdida de rentabilidad y descuadres diarios al registrar despieces en planillas de papel manuales',
            where: 'Terminales POS táctiles de mostrador y dashboard web para franquicias',
            how: 'Algoritmo de balance dinámico de despiece y Design System atómico escalable en React'
        },
        hook: 'Descubrí cómo eliminamos 40 planillas de papel y redujimos a 0 los descuadres de inventario',
        intentDetails: {
            job: 'Foco técnico: Tokens multiplataforma, componentes atómicos y hand-off listo para React.',
            freelance: 'Foco negocio: Transformación digital integral de software legacy a un SaaS competitivo.',
            explore: 'Exploración UX: Proceso iterativo de rediseño de dashboards y pruebas en mostrador.'
        }
    },
    {
        id: 'separa',
        number: '02',
        title: 'SE-PA-RÁ',
        tagline: 'Economía circular y gamificación para transformar el hábito urbano de reciclaje en incentivos reales.',
        category: 'Mobile App · Gamificación',
        badge: 'UX RESEARCH & APP',
        brandColor: '#10B981',
        role: 'Diseñador UX/UI End-to-End',
        year: '2023',
        metric: '+85% retención del hábito',
        readingTime: '5 min de lectura',
        image: '/Mockup-home-separa.webp',
        imgScale: 1.05,
        link: '/separa',
        tags: ['UX Research', 'Gamificación', 'Mobile iOS/Android', 'Hábitos'],
        heroStats: {
            left: { value: 'Mobile App', label: 'iOS & Android Nativo', sub: 'Flujos & Sistema de EcoPuntos' },
            right: { value: '3 Perfiles', label: 'Investigación UX Research', sub: 'Protopersonas y User Journey' }
        },
        fiveW: {
            who: 'Vecinos urbanos, municipios y comercios barriales sostenibles',
            what: 'App móvil nativa que gamifica la separación de residuos con recompensas tangibles',
            why: 'El 70% desea reciclar pero desiste por falta de puntos claros y ausencia de incentivos inmediatos',
            where: 'App nativa iOS y Android para uso cotidiano en el hogar y en la vía pública',
            how: 'Investigación con 3 protopersonas, mapa interactivo de Puntos Verdes y sistema de EcoPuntos'
        },
        hook: 'Mirá la metodología de UX Research que logró un 85% de retención del hábito de reciclaje',
        intentDetails: {
            job: 'Foco técnico: Metodología de UX Research, tests de usabilidad y patrones nativos móviles.',
            freelance: 'Foco negocio: Modelo de incentivos y alianzas con marcas para traccionar adopción.',
            explore: 'Exploración UX: Flujos de onboarding, sitemaps y diseño en alta fidelidad.'
        }
    },
    {
        id: 'azafran',
        number: '03',
        title: 'AZAFRÁN MENDOZA',
        tagline: 'Experiencia web inmersiva y motor de reservas directo para restaurante con Estrella Michelin.',
        category: 'Rediseño Digital · Guía Michelin',
        badge: 'HOSPITALITY UX',
        brandColor: '#E11D48',
        role: 'UX/UI & Digital Experience',
        year: '2023',
        metric: '0 llamadas de reserva manual',
        readingTime: '3 min de lectura',
        image: '/Mockup-home-azafran.webp',
        imgScale: 1.05,
        link: '/azafran',
        tags: ['Gastronomía Michelin', 'Sistema de Reservas', 'Visual Design', 'UI/UX'],
        heroStats: {
            left: { value: 'Guía Michelin', label: 'Dirección Editorial & UX', sub: 'Identidad gastronómica de autor' },
            right: { value: '100% Directo', label: 'Motor Propio de Reservas', sub: 'Sin intermediarios ni comisiones' }
        },
        fiveW: {
            who: 'Comensales exigentes, sommeliers y turistas internacionales Michelin',
            what: 'Experiencia web inmersiva con motor propio de reservas directas y maridaje interactivo',
            why: 'Pérdida de 15% en comisiones a intermediarios y fricción en reservas manuales por mensajería',
            where: 'Plataforma web responsive internacional (Español / Inglés / Portugués)',
            how: 'Dirección de arte editorial Michelin, carta sensorial por pasos y motor de reservas en 3 clics'
        },
        hook: 'Conocé cómo logramos 100% de reservas directas sin comisiones con una dirección de arte gastronómica',
        intentDetails: {
            job: 'Foco técnico: Jerarquía tipográfica editorial, accesibilidad y rendimiento en carga de medios.',
            freelance: 'Foco negocio: Aumento de reservas directas, eliminación de comisiones y presencia premium.',
            explore: 'Exploración UX: Comparativas antes/después y prototipo navegable del flujo de reserva.'
        }
    },
    {
        id: 'tienda-tecno',
        number: '04',
        title: 'TIENDA TECNO',
        tagline: 'E-commerce con arquitectura guiada y validación en vivo de compatibilidad de componentes para PC.',
        category: 'E-commerce · Arquitectura UX',
        badge: 'ARQUITECTURA UX',
        brandColor: '#3B82F6',
        role: 'Information Architect & UI',
        year: '2023',
        metric: 'Low-fi a High-fi interactivo',
        readingTime: '4 min de lectura',
        image: '/Mockup-home-tienda_tecno.webp',
        imgScale: 1.05,
        link: '/tienda-tecno',
        tags: ['Arquitectura de Información', 'Wireframing', 'User Flow', 'E-commerce'],
        heroStats: {
            left: { value: 'Low a Hi-Fi', label: 'Wireframing Exhaustivo', sub: 'Evolución pantalla a pantalla' },
            right: { value: 'Arquitectura UX', label: 'Validación de Hardware', sub: 'User Flows guiados sin fricción' }
        },
        fiveW: {
            who: 'Compradores tech principiantes y profesionales que arman hardware a medida',
            what: 'E-commerce con arquitectura guiada y validación en vivo de compatibilidad de componentes',
            why: 'Abandono masivo del carrito por temor a comprar piezas incompatibles ante fichas técnicas confusas',
            where: 'Plataforma web de alta densidad transaccional para desktop y mobile',
            how: 'Documentación exhaustiva de wireframes (Low-fi a High-fi) y sistema de validación previa al checkout'
        },
        hook: 'Explorá el proceso completo de arquitectura de información desde diagramas hasta prototipo interactivo',
        intentDetails: {
            job: 'Foco técnico: Definición de flujos, diagramas de arquitectura y documentación de componentes.',
            freelance: 'Foco negocio: Optimización del embudo de conversión y minimización de carritos abandonados.',
            explore: 'Exploración UX: Estudio de protopersonas y evolución visual pantalla a pantalla.'
        }
    }
];

const Projects = () => {
    const { isMobile } = usePerformance();
    const { intent, name } = useVisitor();
    const stackContainerRef = useRef(null);
    const [activeLensTab, setActiveLensTab] = useState({});

    const displayProjects = getSortedProjects(intent);

    // Animación de entrada para la primera tarjeta: se amplía de 0.88 a 1 al llegar al top
    const { scrollYProgress: entryProgress } = useScroll({
        target: stackContainerRef,
        offset: ["start end", "start start"]
    });

    // Animación de salida para la última tarjeta: se reduce de 1 a 0.88 al salir
    const { scrollYProgress: exitProgress } = useScroll({
        target: stackContainerRef,
        offset: ["end end", "end start"]
    });

    const firstCardScale = useTransform(entryProgress, [0.35, 1], isMobile ? [1, 1] : [0.88, 1]);
    const firstCardRadius = useTransform(entryProgress, [0.35, 1], isMobile ? ["0px", "0px"] : ["32px", "0px"]);

    const lastCardScale = useTransform(exitProgress, [0, 0.6], isMobile ? [1, 1] : [1, 0.88]);
    const lastCardRadius = useTransform(exitProgress, [0, 0.6], isMobile ? ["0px", "0px"] : ["0px", "32px"]);
    
    // Al salir, ocultamos las tarjetas anteriores para que no asomen detrás y el fondo sea el celeste de la web
    const prevCardsOpacity = useTransform(exitProgress, [0, 0.05], [1, 0]);

    const getIntroSubtitle = () => {
        const cleanName = name.trim();
        const prefix = cleanName ? `${cleanName}, ` : '';

        if (intent === 'job') {
            return `${prefix}cada caso está sintetizado respondiendo al qué, para quién y cómo resolví la arquitectura de producto. Hacé clic para ver el caso en detalle.`;
        }
        if (intent === 'freelance') {
            return `${prefix}descubrí el dolor de negocio que motivó cada proyecto y la solución tangible que llevé a producción. Hacé clic para abrir el caso de estudio.`;
        }
        return `${prefix}recorré los proyectos con la estructura de las 5 W: quién, qué, por qué, dónde y cómo. Hacé clic para ver el proceso y prototipo completo.`;
    };

    const handleSelectLens = (projectId, tabId) => {
        setActiveLensTab(prev => ({ ...prev, [projectId]: tabId }));
    };

    return (
        <section
            id="projects"
            style={{
                width: '100%',
                position: 'relative',
                paddingTop: isMobile ? 'var(--space-8)' : 'var(--space-12)'
            }}
        >
            {/* Header introductorio centrado con nota de voz */}
            <div className="container" style={{ textAlign: 'center', marginBottom: isMobile ? 'var(--space-6)' : 'var(--space-10)' }}>
                <SectionVoiceNote sectionId="projects" />

                <motion.span
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: '0.82rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontWeight: 'var(--fw-bold)',
                        color: 'var(--accent-primary)',
                        display: 'block',
                        marginBottom: '8px'
                    }}
                >
                    Scrollytelling · Pantalla Completa
                </motion.span>

                <motion.h2
                    className="brutalist-title"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                        color: 'var(--text-color)',
                        lineHeight: 1,
                        margin: 0
                    }}
                >
                    PROYECTOS
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 0.85, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: isMobile ? '0.95rem' : '1.15rem',
                        fontWeight: 'var(--fw-medium)',
                        maxWidth: '720px',
                        margin: 'var(--space-3) auto 0',
                        lineHeight: 1.55
                    }}
                >
                    {getIntroSubtitle()}
                </motion.p>
            </div>

            {/* ─── STACK CONTAINER DE TARJETAS (MINI HEROES A PANTALLA COMPLETA) ─── */}
            <div
                ref={stackContainerRef}
                style={{
                    position: 'relative',
                    width: '100%',
                    margin: '0 auto'
                }}
            >
                {displayProjects.map((project, index) => {
                    const isFirst = index === 0;
                    const isLast = index === displayProjects.length - 1;

                    const cardScale = isFirst ? firstCardScale : (isLast ? lastCardScale : 1);
                    const cardRadius = isFirst ? firstCardRadius : (isLast ? lastCardRadius : '0px');

                    const currentLens = activeLensTab[project.id] || (intent === 'job' ? 'job' : intent === 'freelance' ? 'freelance' : 'explore');

                    return (
                        <div
                            key={project.id}
                            style={{
                                position: isMobile ? 'relative' : 'sticky',
                                top: 0,
                                zIndex: index + 10,
                                width: '100%',
                                height: isMobile ? 'auto' : '100vh',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                marginBottom: isMobile ? 'var(--space-8)' : 0
                            }}
                        >
                            <motion.article
                                style={{
                                    width: '100%',
                                    height: isMobile ? 'auto' : '100%',
                                    opacity: isLast ? 1 : prevCardsOpacity,
                                    scale: cardScale,
                                    borderRadius: cardRadius,
                                    backgroundColor: 'var(--surface-solid)',
                                    boxShadow: 'var(--card-stack-shadow)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    borderTop: '1px solid var(--border-inactive)',
                                    borderBottom: '1px solid var(--border-inactive)'
                                }}
                            >
                                {/* Resplandor ambiental cinemático centrado detrás del hero */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '30%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        width: isMobile ? '300px' : '720px',
                                        height: isMobile ? '240px' : '480px',
                                        borderRadius: '50%',
                                        background: `radial-gradient(circle, color-mix(in srgb, ${project.brandColor} 22%, transparent) 0%, transparent 70%)`,
                                        filter: 'blur(80px)',
                                        pointerEvents: 'none',
                                        zIndex: 0
                                    }}
                                />

                                {/* Contenedor Principal del Mini Hero (Centrado y Compacto) */}
                                <div style={{
                                    width: '100%',
                                    maxWidth: '1360px',
                                    margin: '0 auto',
                                    padding: isMobile ? '28px 16px' : '20px 48px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    zIndex: 1,
                                    height: isMobile ? 'auto' : '100%',
                                    gap: isMobile ? '18px' : '14px'
                                }}>

                                    {/* ─── 1. TOP BAR DEL MINI HERO: Badges + Titular de Impacto ─── */}
                                    <div style={{
                                        textAlign: 'center',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '6px',
                                        maxWidth: '860px'
                                    }}>
                                        {/* 1. Badge de categoría centrado arriba solo */}
                                        <div>
                                            <span style={{
                                                fontSize: '0.68rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.14em',
                                                fontWeight: 'var(--fw-black)',
                                                color: project.brandColor,
                                                backgroundColor: `color-mix(in srgb, ${project.brandColor} 12%, var(--surface-color))`,
                                                padding: '4px 14px',
                                                borderRadius: 'var(--radius-pill)',
                                                border: `1px solid color-mix(in srgb, ${project.brandColor} 30%, transparent)`,
                                                display: 'inline-block'
                                            }}>
                                                {project.badge}
                                            </span>
                                        </div>

                                        {/* 2. Subtítulo: Tipo de producto, año y rol */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            flexWrap: 'wrap',
                                            justifyContent: 'center',
                                            fontSize: '0.76rem',
                                            fontWeight: 'var(--fw-medium)',
                                            opacity: 0.82,
                                            marginTop: '-2px'
                                        }}>
                                            <span>{project.category}</span>
                                            <span style={{ opacity: 0.4 }}>•</span>
                                            <span>{project.year}</span>
                                            <span style={{ opacity: 0.4 }}>•</span>
                                            <span>👤 {project.role}</span>
                                        </div>

                                        {/* Nombre del Proyecto a Escala Monumental */}
                                        <h3 style={{
                                            fontSize: 'clamp(2.4rem, 4.4vw, 4rem)',
                                            fontWeight: 'var(--fw-black)',
                                            lineHeight: 1.02,
                                            letterSpacing: '-0.035em',
                                            margin: '0',
                                            color: 'var(--text-color)'
                                        }}>
                                            {project.title}
                                        </h3>

                                        {/* Tagline / Value Proposition de Negocio */}
                                        <p style={{
                                            fontSize: isMobile ? '0.88rem' : '1.02rem',
                                            lineHeight: 1.45,
                                            fontWeight: 'var(--fw-medium)',
                                            color: 'var(--text-color)',
                                            opacity: 0.9,
                                            margin: '0 auto',
                                            maxWidth: '740px'
                                        }}>
                                            {project.tagline}
                                        </p>
                                    </div>

                                    {/* ─── 2. CENTER STAGE: Mockup Protagónico Flanqueado por Stats ─── */}
                                    <div style={{
                                        position: 'relative',
                                        width: '100%',
                                        maxWidth: '1160px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: isMobile ? '8px 0' : '4px 0'
                                    }}>
                                        {/* Stat Flotante Izquierdo (Desktop) */}
                                        {!isMobile && (
                                            <div style={{
                                                position: 'absolute',
                                                left: '20px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                zIndex: 3,
                                                padding: '16px 20px',
                                                borderRadius: '18px',
                                                backgroundColor: 'color-mix(in srgb, var(--surface-solid) 80%, transparent)',
                                                backdropFilter: 'blur(16px)',
                                                WebkitBackdropFilter: 'blur(16px)',
                                                border: '1px solid var(--border-inactive)',
                                                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.12)',
                                                minWidth: '180px',
                                                textAlign: 'left'
                                            }}>
                                                <div style={{
                                                    fontSize: 'clamp(1.2rem, 1.6vw, 1.6rem)',
                                                    fontWeight: 'var(--fw-black)',
                                                    color: project.brandColor,
                                                    lineHeight: 1.1,
                                                    marginBottom: '4px'
                                                }}>
                                                    {project.heroStats.left.value}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: 'var(--text-color)',
                                                    lineHeight: 1.25,
                                                    marginBottom: '2px'
                                                }}>
                                                    {project.heroStats.left.label}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    opacity: 0.7,
                                                    lineHeight: 1.2
                                                }}>
                                                    {project.heroStats.left.sub}
                                                </div>
                                            </div>
                                        )}

                                        {/* Mockup Central de Escenario */}
                                        <Link
                                            to={project.link}
                                            aria-label={`Ver caso de estudio ${project.title}`}
                                            style={{
                                                position: 'relative',
                                                zIndex: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                textDecoration: 'none',
                                                cursor: 'pointer',
                                                width: '100%',
                                                maxWidth: isMobile ? '340px' : '560px',
                                                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-6px) scale(1.025)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                            }}
                                        >
                                            <img
                                                src={project.image}
                                                alt={`Mockup central de ${project.title}`}
                                                style={{
                                                    width: 'auto',
                                                    maxWidth: '100%',
                                                    maxHeight: isMobile ? '200px' : 'min(300px, 34vh)',
                                                    objectFit: 'contain',
                                                    display: 'block',
                                                    filter: 'drop-shadow(0 24px 44px rgba(0, 0, 0, 0.32))',
                                                    transform: `scale(${project.imgScale || 1})`
                                                }}
                                            />
                                        </Link>

                                        {/* Stat Flotante Derecho (Desktop) */}
                                        {!isMobile && (
                                            <div style={{
                                                position: 'absolute',
                                                right: '20px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                zIndex: 3,
                                                padding: '16px 20px',
                                                borderRadius: '18px',
                                                backgroundColor: 'color-mix(in srgb, var(--surface-solid) 80%, transparent)',
                                                backdropFilter: 'blur(16px)',
                                                WebkitBackdropFilter: 'blur(16px)',
                                                border: '1px solid var(--border-inactive)',
                                                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.12)',
                                                minWidth: '180px',
                                                textAlign: 'left'
                                            }}>
                                                <div style={{
                                                    fontSize: 'clamp(1.2rem, 1.6vw, 1.6rem)',
                                                    fontWeight: 'var(--fw-black)',
                                                    color: 'var(--accent-primary)',
                                                    lineHeight: 1.1,
                                                    marginBottom: '4px'
                                                }}>
                                                    {project.heroStats.right.value}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: 'var(--text-color)',
                                                    lineHeight: 1.25,
                                                    marginBottom: '2px'
                                                }}>
                                                    {project.heroStats.right.label}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    opacity: 0.7,
                                                    lineHeight: 1.2
                                                }}>
                                                    {project.heroStats.right.sub}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Stats en Móvil (Fila compacta) */}
                                    {isMobile && (
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '12px',
                                            width: '100%',
                                            maxWidth: '340px'
                                        }}>
                                            <div style={{
                                                padding: '10px 12px',
                                                borderRadius: '14px',
                                                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                                border: '1px solid var(--border-inactive)',
                                                textAlign: 'center'
                                            }}>
                                                <div style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-black)', color: project.brandColor, lineHeight: 1.1, marginBottom: '2px' }}>
                                                    {project.heroStats.left.value}
                                                </div>
                                                <div style={{ fontSize: '0.72rem', fontWeight: 'var(--fw-bold)', opacity: 0.9 }}>
                                                    {project.heroStats.left.label}
                                                </div>
                                            </div>

                                            <div style={{
                                                padding: '10px 12px',
                                                borderRadius: '14px',
                                                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                                border: '1px solid var(--border-inactive)',
                                                textAlign: 'center'
                                            }}>
                                                <div style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-black)', color: 'var(--accent-primary)', lineHeight: 1.1, marginBottom: '2px' }}>
                                                    {project.heroStats.right.value}
                                                </div>
                                                <div style={{ fontSize: '0.72rem', fontWeight: 'var(--fw-bold)', opacity: 0.9 }}>
                                                    {project.heroStats.right.label}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* ─── 3. BOTTOM BAR: Lente Interactiva + Botón CTA Cinemático ─── */}
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '10px',
                                        width: '100%',
                                        maxWidth: '780px'
                                    }}>
                                        {/* Switcher de Lente según Perfil */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            flexWrap: 'wrap',
                                            justifyContent: 'center'
                                        }}>
                                            {[
                                                { id: 'job', label: 'Técnico / Dev', icon: '🛠️' },
                                                { id: 'freelance', label: 'Negocio / ROI', icon: '💼' },
                                                { id: 'explore', label: 'UX & Proceso', icon: '🔍' }
                                            ].map((tab) => {
                                                const isCurrent = currentLens === tab.id;
                                                return (
                                                    <button
                                                        key={tab.id}
                                                        type="button"
                                                        onClick={() => handleSelectLens(project.id, tab.id)}
                                                        style={{
                                                            padding: '4px 12px',
                                                            borderRadius: 'var(--radius-pill)',
                                                            border: isCurrent
                                                                ? `1.5px solid ${project.brandColor}`
                                                                : '1px solid var(--border-inactive)',
                                                            backgroundColor: isCurrent
                                                                ? `color-mix(in srgb, ${project.brandColor} 14%, var(--surface-color))`
                                                                : 'rgba(255, 255, 255, 0.03)',
                                                            color: isCurrent ? 'var(--text-color)' : 'var(--text-color)',
                                                            fontSize: '0.72rem',
                                                            fontWeight: isCurrent ? 'var(--fw-bold)' : 'var(--fw-medium)',
                                                            cursor: 'pointer',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '5px',
                                                            transition: 'all 0.2s ease',
                                                            opacity: isCurrent ? 1 : 0.75
                                                        }}
                                                    >
                                                        <span>{tab.icon}</span>
                                                        <span>{tab.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Texto dinámico de la lente activa */}
                                        <div style={{
                                            fontSize: '0.82rem',
                                            fontWeight: 'var(--fw-medium)',
                                            color: 'var(--text-color)',
                                            opacity: 0.85,
                                            textAlign: 'center',
                                            maxWidth: '680px',
                                            lineHeight: 1.4
                                        }}>
                                            💡 {project.intentDetails[currentLens]}
                                        </div>

                                        {/* Botón CTA Cinemático hacia el Caso de Estudio */}
                                        <Link
                                            to={project.link}
                                            className="btn-elegant"
                                            style={{
                                                textDecoration: 'none',
                                                backgroundColor: 'var(--accent-primary)',
                                                color: 'var(--accent-contrast)',
                                                padding: '12px 36px',
                                                borderRadius: 'var(--radius-pill)',
                                                fontWeight: 'var(--fw-black)',
                                                fontSize: '0.86rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.08em',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '10px',
                                                boxShadow: '0 8px 24px var(--accent-glow)',
                                                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                                                marginTop: '2px'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                                                e.currentTarget.style.boxShadow = '0 12px 30px var(--accent-glow)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                                e.currentTarget.style.boxShadow = '0 8px 24px var(--accent-glow)';
                                            }}
                                        >
                                            <span>Explorar caso de estudio completo</span>
                                            <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>↗</span>
                                        </Link>
                                    </div>

                                </div>
                            </motion.article>
                        </div>
                    );
                })}

                {/* Runway de scroll para que la 4ta tarjeta permanezca apilada y legible */}
                {!isMobile && (
                    <div style={{ height: '70vh', pointerEvents: 'none' }} aria-hidden="true" />
                )}
            </div>
        </section>
    );
};

export default Projects;
