import React, { useRef } from 'react';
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
        role: 'Diseño UX/UI & Lógica de Negocio B2B',
        year: '2024',
        metric: 'En producción activa B2B',
        readingTime: '4 min de lectura',
        image: '/Mockup-home-smartock.webp',
        imgScale: 1.0,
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
            job: 'Me senté con los dos programadores del equipo para armar un sistema de tokens en Figma que se tradujera 1:1 en código React, eliminando la deuda técnica al maquetar.',
            freelance: 'El dolor del comerciante era perder plata y tiempo con 40 planillas de papel. Mi meta fue que el balance de carnicería cerrara en tiempo real con cero descuadres.',
            explore: 'Diseñé sin acceso a usuarios reales: investigué la lógica del despiece por mi cuenta y modelé un flujo que transforma tecnicismos de base de datos en pantallas operables.'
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
        role: 'UX Research & Estrategia de Adopción',
        year: '2023',
        metric: '+85% retención del hábito',
        readingTime: '5 min de lectura',
        image: '/Mockup-home-separa.webp',
        imgScale: 1.0,
        link: '/separa',
        tags: ['UX Research', 'Gamificación', 'Mobile iOS/Android', 'Hábitos'],
        heroStats: {
            left: { value: 'Mobile App', label: 'iOS & Android Nativo', sub: 'Flujos & Sistema de EcoPuntos' },
            right: { value: '3 Perfiles', label: 'Investigación UX Research', sub: 'Protopersonas y User Journey' }
        },
        fiveW: {
            who: 'Vecinos urbanos, municipios y comercios barriales sostenibles',
            what: 'App móvil nativa que gamifica la separación de residuos con recompensas tangibles',
            why: 'La separación suele quedarse en buena intención: el hábito se quiebra por falta de puntos claros y ausencia de incentivos inmediatos',
            where: 'App nativa iOS y Android para uso cotidiano en el hogar y en la vía pública',
            how: 'Investigación con 3 protopersonas, mapa interactivo de Puntos Verdes y sistema de EcoPuntos'
        },
        hook: 'Mirá la metodología de UX Research que logró un 85% de retención del hábito de reciclaje',
        intentDetails: {
            job: 'Estructuré componentes atómicos con áreas de toque amplias y alto contraste pensando en un vecino usando la app en la calle, con luz solar directa y una sola mano.',
            freelance: 'El reciclaje falla cuando exige esfuerzo sin recompensa. Diseñé un sistema de EcoPuntos barriales para transformar la buena intención en un hábito cotidiano.',
            explore: 'Mapeé el viaje del vecino frente al tacho: eliminé la enciclopedia de residuos y dejé solo 2 toques para saber qué va limpio, qué seco y dónde llevarlo.'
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
        role: 'Experiencia de Producto & Conversión Directa',
        year: '2023',
        metric: '0 llamadas de reserva manual',
        readingTime: '3 min de lectura',
        image: '/Mockup-home-azafran.webp',
        imgScale: 1.0,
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
            job: 'Prototipé las transiciones con curvas suaves (cubic-bezier) para validar que la calma y la elegancia del salón se sintieran naturales y fluidas en el navegador.',
            freelance: 'Recuperamos el control de la reserva: en lugar de expulsar al comensal a una plataforma genérica como OpenTable, retuvimos el cobro y la experiencia dentro de la marca.',
            explore: '¿Cómo diseñar el silencio de un restaurante Michelin? Saqué el menú del típico PDF estático y diseñé una narrativa editorial con divulgación progresiva.'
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
        role: 'Arquitectura de Información & Embudo de Compra',
        year: '2023',
        metric: 'Low-fi a High-fi interactivo',
        readingTime: '4 min de lectura',
        image: '/Mockup-home-tienda_tecno.webp',
        imgScale: 1.0,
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
            job: 'Diseñé un sistema modular de fichas técnicas donde conviven datos duros (sockets, consumos) para expertos con explicaciones claras para principiantes.',
            freelance: 'El mayor abandono en hardware ocurre por miedo a comprar piezas incompatibles. Diseñé la web como un asesor visual que disipa dudas antes del checkout.',
            explore: 'Modelé a Franco (gamer experto), Camila (estudiante primeriza) y Leonardo (práctico). Cada pantalla y filtro fue testeado para que ninguno se sintiera perdido.'
        }
    }
];

const Projects = () => {
    const { isMobile } = usePerformance();
    const { intent, name } = useVisitor();
    const stackContainerRef = useRef(null);

    const currentLens = intent === 'job' ? 'job' : intent === 'freelance' ? 'freelance' : 'explore';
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
        if (intent === 'job') {
            return cleanName
                ? `${cleanName}, proyectos donde cada decisión parte de una necesidad real: reducir fricción operativa, ordenar la lógica del negocio y construir sistemas escalables a la par de desarrollo.`
                : 'Proyectos donde cada decisión parte de una necesidad real: reducir fricción operativa, ordenar la lógica del negocio y construir sistemas escalables a la par de desarrollo.';
        }
        if (intent === 'freelance') {
            return cleanName
                ? `${cleanName}, casos donde el foco estuvo en entender el modelo del negocio y diseñar soluciones que ayuden a operar mejor, reducir costos y generar tracción real.`
                : 'Casos donde el foco estuvo en entender el modelo del negocio y diseñar soluciones que ayuden a operar mejor, reducir costos y generar tracción real.';
        }
        return cleanName
            ? `${cleanName}, cuatro proyectos donde te muestro el razonamiento de fondo: el problema de negocio de origen, las decisiones estratégicas de diseño y cómo la experiencia responde a esa necesidad.`
            : 'Cuatro proyectos donde te muestro el razonamiento de fondo: el problema de negocio de origen, las decisiones estratégicas de diseño y cómo la experiencia responde a esa necesidad.';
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
                    PROYECTOS DESTACADOS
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

            {/* ─── STACK CONTAINER DE TARJETAS (8PX GRID + SCROLL DWELL TIME) ─── */}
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
                                    height: isMobile ? 'auto' : '100vh',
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

                                {/* Contenedor Principal: Grilla estricta de 8px (padding 32px/48px, gap 24px) */}
                                <div style={{
                                    width: '100%',
                                    maxWidth: '1360px',
                                    margin: '0 auto',
                                    padding: isMobile ? '24px 16px' : '24px 48px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    zIndex: 1,
                                    height: isMobile ? 'auto' : '100%',
                                    gap: isMobile ? '16px' : '16px'
                                }}>

                                    {/* ─── 1. TOP BAR: Badges + Titular + Tagline (Gap 8px) ─── */}
                                    <div style={{
                                        textAlign: 'center',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '8px',
                                        maxWidth: '860px'
                                    }}>
                                        {/* Badge de categoría */}
                                        <div>
                                            <span style={{
                                                fontSize: '0.68rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.14em',
                                                fontWeight: 'var(--fw-black)',
                                                color: project.brandColor,
                                                backgroundColor: `color-mix(in srgb, ${project.brandColor} 12%, var(--surface-color))`,
                                                padding: '4px 16px',
                                                borderRadius: 'var(--radius-pill)',
                                                border: `1px solid color-mix(in srgb, ${project.brandColor} 30%, transparent)`,
                                                display: 'inline-block'
                                            }}>
                                                {project.badge}
                                            </span>
                                        </div>

                                        {/* Subtítulo: Categoría, año y rol */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            flexWrap: 'wrap',
                                            justifyContent: 'center',
                                            fontSize: '0.78rem',
                                            fontWeight: 'var(--fw-medium)',
                                            opacity: 0.85
                                        }}>
                                            <span>{project.category}</span>
                                            <span style={{ opacity: 0.4 }}>•</span>
                                            <span>{project.year}</span>
                                            <span style={{ opacity: 0.4 }}>•</span>
                                            <span>👤 {project.role}</span>
                                        </div>

                                        {/* Nombre del Proyecto */}
                                        <h3 style={{
                                            fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                                            fontWeight: 'var(--fw-black)',
                                            lineHeight: 1.05,
                                            letterSpacing: '-0.035em',
                                            margin: '0',
                                            color: 'var(--text-color)'
                                        }}>
                                            {project.title}
                                        </h3>

                                        {/* Tagline de Negocio */}
                                        <p style={{
                                            fontSize: isMobile ? '0.88rem' : '1rem',
                                            lineHeight: 1.5,
                                            fontWeight: 'var(--fw-medium)',
                                            color: 'var(--text-color)',
                                            opacity: 0.9,
                                            margin: '0 auto',
                                            maxWidth: isMobile ? '340px' : '560px',
                                            textAlign: 'center',
                                            textWrap: 'balance'
                                        }}>
                                            {project.tagline}
                                        </p>
                                    </div>

                                    {/* ─── 2. CENTER STAGE: Stage Panorámico Blanco Flanqueado por Satélites (Gap 24px) ─── */}
                                    <div style={{
                                        position: 'relative',
                                        width: '100%',
                                        maxWidth: '1120px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: isMobile ? '0' : '24px',
                                        margin: '0'
                                    }}>
                                        {/* Satélite Izquierdo: Hito de Negocio (Desktop) */}
                                        {!isMobile && (
                                            <div style={{
                                                position: 'relative',
                                                zIndex: 3,
                                                padding: '16px',
                                                borderRadius: '16px',
                                                backgroundColor: `color-mix(in srgb, ${project.brandColor} 5%, var(--surface-solid))`,
                                                backdropFilter: 'blur(16px)',
                                                WebkitBackdropFilter: 'blur(16px)',
                                                border: `1.5px solid color-mix(in srgb, ${project.brandColor} 48%, var(--border-inactive))`,
                                                boxShadow: `0 16px 32px rgba(0, 0, 0, 0.16), 0 0 24px color-mix(in srgb, ${project.brandColor} 14%, transparent)`,
                                                width: '184px',
                                                textAlign: 'left',
                                                flexShrink: 0
                                            }}>
                                                {/* Indicador de nodo */}
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    fontSize: '0.66rem',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.08em',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: project.brandColor,
                                                    marginBottom: '8px'
                                                }}>
                                                    <span style={{
                                                        width: '6px',
                                                        height: '6px',
                                                        borderRadius: '50%',
                                                        backgroundColor: project.brandColor,
                                                        boxShadow: `0 0 8px ${project.brandColor}`,
                                                        display: 'inline-block'
                                                    }} />
                                                    <span>Impacto</span>
                                                </div>
                                                <div style={{
                                                    fontSize: 'clamp(1.15rem, 1.4vw, 1.38rem)',
                                                    fontWeight: 'var(--fw-black)',
                                                    color: project.brandColor,
                                                    lineHeight: 1.15,
                                                    marginBottom: '8px'
                                                }}>
                                                    {project.heroStats.left.value}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: 'var(--text-color)',
                                                    lineHeight: 1.25,
                                                    marginBottom: '4px'
                                                }}>
                                                    {project.heroStats.left.label}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    opacity: 0.72,
                                                    lineHeight: 1.3
                                                }}>
                                                    {project.heroStats.left.sub}
                                                </div>
                                            </div>
                                        )}

                                        {/* Mockup Central: Stage Panorámico Blanco Unificado (#FFFFFF, 24px radius, 560x280) */}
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
                                                height: isMobile ? '192px' : '256px',
                                                backgroundColor: '#FFFFFF',
                                                borderRadius: '24px',
                                                boxShadow: '0 24px 48px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                                                overflow: 'hidden',
                                                padding: isMobile ? '16px' : '16px 24px',
                                                flexShrink: 1,
                                                transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-4px) scale(1.015)';
                                                e.currentTarget.style.boxShadow = '0 32px 64px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.2)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                                e.currentTarget.style.boxShadow = '0 24px 48px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.1)';
                                            }}
                                        >
                                            <img
                                                src={project.image}
                                                alt={`Mockup central de ${project.title}`}
                                                style={{
                                                    width: 'auto',
                                                    maxWidth: '100%',
                                                    maxHeight: '100%',
                                                    objectFit: 'contain',
                                                    display: 'block',
                                                    transform: project.id === 'tienda-tecno' ? 'scale(1.18)' : 'scale(1.02)'
                                                }}
                                            />
                                        </Link>

                                        {/* Satélite Derecho: Aporte UX (Desktop) */}
                                        {!isMobile && (
                                            <div style={{
                                                position: 'relative',
                                                zIndex: 3,
                                                padding: '16px',
                                                borderRadius: '16px',
                                                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 5%, var(--surface-solid))',
                                                backdropFilter: 'blur(16px)',
                                                WebkitBackdropFilter: 'blur(16px)',
                                                border: '1.5px solid color-mix(in srgb, var(--accent-primary) 48%, var(--border-inactive))',
                                                boxShadow: '0 16px 32px rgba(0, 0, 0, 0.16), 0 0 24px color-mix(in srgb, var(--accent-primary) 14%, transparent)',
                                                width: '184px',
                                                textAlign: 'left',
                                                flexShrink: 0
                                            }}>
                                                {/* Indicador de nodo */}
                                                <div style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    fontSize: '0.66rem',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.08em',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: 'var(--accent-primary)',
                                                    marginBottom: '8px'
                                                }}>
                                                    <span style={{
                                                        width: '6px',
                                                        height: '6px',
                                                        borderRadius: '50%',
                                                        backgroundColor: 'var(--accent-primary)',
                                                        boxShadow: '0 0 8px var(--accent-primary)',
                                                        display: 'inline-block'
                                                    }} />
                                                    <span>Aporte UX</span>
                                                </div>
                                                <div style={{
                                                    fontSize: 'clamp(1.15rem, 1.4vw, 1.38rem)',
                                                    fontWeight: 'var(--fw-black)',
                                                    color: 'var(--accent-primary)',
                                                    lineHeight: 1.15,
                                                    marginBottom: '8px'
                                                }}>
                                                    {project.heroStats.right.value}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'var(--fw-bold)',
                                                    color: 'var(--text-color)',
                                                    lineHeight: 1.25,
                                                    marginBottom: '4px'
                                                }}>
                                                    {project.heroStats.right.label}
                                                </div>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    opacity: 0.72,
                                                    lineHeight: 1.3
                                                }}>
                                                    {project.heroStats.right.sub}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Satélites en Móvil (Fila compacta integrada bajo el mockup) */}
                                    {isMobile && (
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '16px',
                                            width: '100%',
                                            maxWidth: '340px'
                                        }}>
                                            <div style={{
                                                padding: '16px',
                                                borderRadius: '16px',
                                                backgroundColor: `color-mix(in srgb, ${project.brandColor} 8%, var(--surface-solid))`,
                                                border: `1px solid color-mix(in srgb, ${project.brandColor} 26%, var(--border-inactive))`,
                                                textAlign: 'left'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 'var(--fw-bold)', color: project.brandColor, marginBottom: '4px' }}>
                                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: project.brandColor, display: 'inline-block' }} />
                                                    <span>Impacto</span>
                                                </div>
                                                <div style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-black)', color: project.brandColor, lineHeight: 1.15, marginBottom: '4px' }}>
                                                    {project.heroStats.left.value}
                                                </div>
                                                <div style={{ fontSize: '0.72rem', fontWeight: 'var(--fw-bold)', opacity: 0.9 }}>
                                                    {project.heroStats.left.label}
                                                </div>
                                            </div>

                                            <div style={{
                                                padding: '16px',
                                                borderRadius: '16px',
                                                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 8%, var(--surface-solid))',
                                                border: '1px solid color-mix(in srgb, var(--accent-primary) 26%, var(--border-inactive))',
                                                textAlign: 'left'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 'var(--fw-bold)', color: 'var(--accent-primary)', marginBottom: '4px' }}>
                                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', display: 'inline-block' }} />
                                                    <span>Aporte UX</span>
                                                </div>
                                                <div style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-black)', color: 'var(--accent-primary)', lineHeight: 1.15, marginBottom: '4px' }}>
                                                    {project.heroStats.right.value}
                                                </div>
                                                <div style={{ fontSize: '0.72rem', fontWeight: 'var(--fw-bold)', opacity: 0.9 }}>
                                                    {project.heroStats.right.label}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* ─── 3. BOTTOM BAR: Frase Adaptada + Botón CTA (Gap 16px) ─── */}
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '16px',
                                        width: '100%',
                                        maxWidth: '720px',
                                        marginTop: '0'
                                    }}>
                                        {/* Frase de perspectiva adaptada al perfil del visitante */}
                                        <div style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px',
                                            padding: isMobile ? '8px 16px' : '8px 24px',
                                            borderRadius: 'var(--radius-pill)',
                                            backgroundColor: `color-mix(in srgb, ${project.brandColor} 8%, var(--surface-solid))`,
                                            border: `1px solid color-mix(in srgb, ${project.brandColor} 22%, var(--border-inactive))`,
                                            fontSize: isMobile ? '0.78rem' : '0.85rem',
                                            fontWeight: 'var(--fw-medium)',
                                            color: 'var(--text-color)',
                                            textAlign: 'center',
                                            maxWidth: '680px',
                                            lineHeight: 1.5,
                                            textWrap: 'balance'
                                        }}>
                                            <span style={{
                                                color: project.brandColor,
                                                fontSize: '0.9rem',
                                                lineHeight: 1,
                                                flexShrink: 0
                                            }}>
                                                ✦
                                            </span>
                                            <span style={{ opacity: 0.9 }}>
                                                {project.intentDetails[currentLens]}
                                            </span>
                                        </div>

                                        {/* Botón CTA Cinemático hacia el Caso de Estudio */}
                                        <Link
                                            to={project.link}
                                            className="btn-elegant"
                                            style={{
                                                textDecoration: 'none',
                                                backgroundColor: 'var(--accent-primary)',
                                                color: 'var(--accent-contrast)',
                                                padding: isMobile ? '12px 24px' : '12px 32px',
                                                borderRadius: 'var(--radius-pill)',
                                                fontWeight: 'var(--fw-black)',
                                                fontSize: isMobile ? '0.82rem' : '0.875rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.08em',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                                boxShadow: '0 8px 24px var(--accent-glow)',
                                                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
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
                    <div style={{ height: '80vh', pointerEvents: 'none' }} aria-hidden="true" />
                )}
            </div>
        </section>
    );
};

export default Projects;
