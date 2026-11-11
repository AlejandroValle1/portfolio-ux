import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProjectHero from '../components/ProjectHero';
import ProjectSection from '../components/ProjectSection';
import ProjectGroupLabel from '../components/ProjectGroupLabel';
import ProjectSummary from '../components/ProjectSummary';
import Lightbox from '../components/Lightbox';
import CompareCarousel from '../components/CompareCarousel';
import ParallaxGallery from '../components/ParallaxGallery';
import { SEPARA_DATA } from '../data/projectsData';
import SpotlightGrid from '../components/SpotlightGrid';
import { usePerformance } from '../context/PerformanceContext';

const ProjectSepara = () => {
    const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [], index: 0 });
    const [hoveredFlowStep, setHoveredFlowStep] = useState(0);
    const [isFlowPaused, setIsFlowPaused] = useState(false);
    const { isMobile } = usePerformance();


    useEffect(() => {
        if (isFlowPaused) return;
        const interval = setInterval(() => {
            setHoveredFlowStep(prev => (prev + 1) % 5);
        }, 2000);
        return () => clearInterval(interval);
    }, [isFlowPaused]);

    const openLightbox = (images, index = 0) => {
        setLightboxState({
            isOpen: true,
            images: Array.isArray(images) ? images : [images],
            index
        });
    };

    useEffect(() => { window.scrollTo(0, 0); }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <AnimatePresence>
                {lightboxState.isOpen && (
                    <Lightbox
                        images={lightboxState.images}
                        initialIndex={lightboxState.index}
                        onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
                    />
                )}
            </AnimatePresence>

            {/* ── Hero ── */}
            <ProjectHero 
                title={SEPARA_DATA.title}
                tagline={SEPARA_DATA.tagline}
                metadata={SEPARA_DATA.metadata}
                figmaLink={SEPARA_DATA.figmaLink}
                mainImage={null}
                indexItems={[
                    { label: '01 / El Problema & Contexto',      id: 'separa-contexto' },
                    { label: '02 / Investigación & Enfoque',     id: 'separa-investigacion' },
                    { label: '03 / Decisiones de Diseño',        id: 'separa-proceso' },
                    { label: '04 / Conclusiones & Aprendizajes', id: 'separa-impacto' },
                ]}
            />

            {/* ── Galería Destacada Parallax ── */}
            <ParallaxGallery 
                darkImage="/Galería Parallax SE-PA-RA dark mode.webp"
                lightImage="/Galería Parallax SE-PA-RA light mode.webp"
                alt="Showcase final de la aplicación SE-PA-RÁ"
            />

            {/* ════════════════════════════════
                GRUPO 1: El Problema & Contexto
            ════════════════════════════════ */}
            <ProjectGroupLabel label="01 / El Problema & Contexto" id="separa-contexto" />

            <ProjectSection
                icon="○"
                title="La brecha entre intención y acción: por qué el reciclaje se quiebra frente al tacho"
                text="Casi cualquier vecino te dice que le preocupa el medio ambiente, pero en la práctica el hábito se quiebra ante la primera fricción operativa: dudar si una bandeja plástica va limpia o seca, no saber qué día pasa el camión diferenciado o encontrar el contenedor cerrado tras caminar diez cuadras. El obstáculo nunca fue la falta de conciencia, sino la sobrecarga cognitiva que imponen los canales municipales estáticos. Mi foco fue eliminar esa fricción para transformar la buena intención en una rutina diaria automática."
            />

            {/* ════════════════════════════════
                GRUPO 2: Investigación & Enfoque
            ════════════════════════════════ */}
            <ProjectGroupLabel label="02 / Investigación & Enfoque" id="separa-investigacion" />

            <ProjectSection
                icon="◎"
                title="Mapeo de fricciones en el viaje del reciclador urbano"
                text={
                    <>
                        Analicé el ciclo de reciclaje cotidiano (informarse en el hogar, clasificar en origen, trasladar al punto de acopio) para detectar los momentos exactos de abandono y convertirlos en soluciones de interfaz directas:
                    </>
                }
            >
                <SpotlightGrid 
                    showCelestial={true}
                    items={[
                        { problem: 'Duda constante sobre materiales reciclables', opportunity: 'Módulo de Guías Rápidas con búsqueda visual de residuos' },
                        { problem: 'Falta de incentivo inmediato ante el esfuerzo', opportunity: 'Sistema de Recompensas y EcoPuntos por compromiso' },
                        { problem: 'Incertidumbre sobre puntos y horarios de retiro', opportunity: 'Mapa geolocalizado con estado de EcoPuntos y cronograma' }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: 0, fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Fricción Detectada
                            </p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: 0, fontSize: '0.95rem' }}>
                                {item.problem}
                            </p>
                            <div style={{ height: '1px', background: 'var(--border-inactive)', margin: 'var(--space-1) 0' }} />
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: 0, fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-primary)' }}>
                                Respuesta de Diseño ↳
                            </p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: 0, fontSize: '0.95rem' }}>
                                {item.opportunity}
                            </p>
                        </div>
                    )}
                />
            </ProjectSection>

                        <ProjectSection
                icon="👥"
                title="Modelado de tres arquetipos de usuario ciudadano"
                text="Para que la aplicación no fuera una enciclopedia técnica sino una herramienta de adopción masiva, definí tres arquetipos con distintos niveles de compromiso y disponibilidad de tiempo:"
            >
                <SpotlightGrid 
                    showCelestial={true}
                    items={[
                        { name: 'Sofía (26)', type: 'Compromiso Activo', desc: 'Separa todos los residuos en su hogar. Necesita un mapa exacto de EcoPuntos que certifique días y horarios de apertura para no hacer viajes en vano.' },
                        { name: 'Matías (34)', type: 'Pragmático con poco tiempo', desc: 'Quiere colaborar pero abandona si el proceso le exige más de 2 minutos. Requiere un buscador rápido que le diga en segundos qué va limpio y seco.' },
                        { name: 'Elena (58)', type: 'Vecina Barrial', desc: 'Interesada en talleres comunitarios y reciclaje barrial. Prioriza botones grandes, contraste tipográfico alto y un flujo sin términos técnicos complejos.' }
                    ]}
                    renderItem={(persona) => (
                        <>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: '0 0 8px', fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{persona.type}</p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: '0 0 var(--space-2)', fontSize: '1.05rem', color: 'var(--accent-primary)' }}>{persona.name}</p>
                            <p style={{ fontSize: '0.9rem', margin: 0, opacity: 0.8, lineHeight: 1.6 }}>{persona.desc}</p>
                        </>
                    )}
                />
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 3: Decisiones de Diseño & Arquitectura
            ════════════════════════════════ */}
            <ProjectGroupLabel label="03 / Decisiones de Diseño & Arquitectura" id="separa-proceso" />

            <ProjectSection
                icon="→"
                title="Arquitectura de interacción: de la enciclopedia de residuos a la acción en 2 toques"
                text="Estructuré el flujo para que un vecino parado frente a la basura o saliendo de su casa resuelva su necesidad sin perderse en menús: acceso inmediato a la clasificación con respuesta visual instantánea y geolocalización en tiempo real de Puntos Verdes activos."
            >
                <motion.div 
                    variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
                    initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}
                    className="user-flow-container"
                >
                    {['Onboarding Motivador', 'Sign up / Login', 'Home Personalizado', 'Módulo Educativo', 'Mapa de EcoPuntos'].map((step, i, arr) => (
                        <React.Fragment key={i}>
                            <motion.div 
                                onHoverStart={() => { setHoveredFlowStep(i); setIsFlowPaused(true); }}
                                onHoverEnd={() => setIsFlowPaused(false)}
                                variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } }} 
                                animate={hoveredFlowStep === i ? { y: -4, scale: 1.03, borderColor: 'var(--accent-primary)' } : { y: 0, scale: 1, borderColor: 'rgba(255,255,255,0.1)' }}
                                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                                className="glass-card capsule-flow" 
                                style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-pill)', fontSize: '0.85rem', fontWeight: 'var(--fw-medium)', color: 'var(--text-color)' }}
                            >
                                {step}
                            </motion.div>
                            {i < arr.length - 1 && (
                                <motion.span variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} style={{ fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    <motion.span 
                                        animate={{ 
                                            opacity: hoveredFlowStep === i ? 1 : 0.3, 
                                            color: hoveredFlowStep === i ? 'var(--accent-primary)' : 'var(--text-color)', 
                                            x: !isMobile && hoveredFlowStep === i ? [0, 4, 0] : 0,
                                            y: isMobile && hoveredFlowStep === i ? [0, 4, 0] : 0 
                                        }} 
                                        transition={{ 
                                            x: !isMobile && hoveredFlowStep === i ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } : { duration: 0.3 },
                                            y: isMobile && hoveredFlowStep === i ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } : { duration: 0.3 },
                                            color: { duration: 0.4 },
                                            opacity: { duration: 0.4 }
                                        }} 
                                        style={{ display: 'inline-block' }}>
                                        {isMobile ? '↓' : '→'}
                                    </motion.span>
                                </motion.span>
                            )}
                        </React.Fragment>
                    ))}
                </motion.div>
            </ProjectSection>

            <ProjectSection
                icon="⟳"
                title="Iteración de pantallas: de wireframe a interfaz accesible"
                text="La evolución de baja a alta fidelidad se centró en depurar la densidad de información: pasé de listas textuales a componentes con códigos de color reconocibles, mayor área de toque y contraste tipográfico para uso en exteriores a la luz del día."
            >
                <div style={{ margin: 'var(--space-4) auto 0', width: '100%', maxWidth: '900px' }}>
                    <CompareCarousel
                        lowFiImages={[
                            "/Pagina-principal-baja-fidelidad.webp",
                            "/recoleccion-diferenciada.webp",
                            "/EcoPuntos.webp",
                            "/Perfil.webp",
                            "/Recompensas.webp",
                            "/Talleres.webp"
                        ]}
                        highFiImages={[
                            "/Pagina-principal-alta-fidelidad.webp",
                            "/recoleccion-diferenciada-3.webp",
                            "/EcoPuntos-alta-fidelidad.webp",
                            "/Perfil-alta-fidelidad.webp",
                            "/Recompensas-alta-fidelidad.webp",
                            "/Talleres-alta-fidelidad.webp"
                        ]}
                        mobileFrame={true}
                    />
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 4: Conclusiones & Aprendizajes
            ════════════════════════════════ */}
            <ProjectGroupLabel label="04 / Conclusiones & Aprendizajes" id="separa-impacto" />

            <ProjectSummary
                title="Criterio de Diseño & Hábitos"
                content={
                    <>
                        SE-PA-RÁ validó una premisa fundamental de behavioral design: en iniciativas comunitarias, la interfaz debe operar como un facilitador de micro-hábitos, no como una enciclopedia. Cuando convertís dudas complejas en tres certezas tangibles (dónde llevarlo, cómo acondicionarlo y qué beneficio obtenés), la tasa de abandono se desploma y el compromiso se vuelve sostenible.
                    </>
                }
            />

            <ProjectSummary
                title="Contexto del Proyecto & Alcance"
                type="epilogue"
                content={
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', alignItems: 'center' }}>
                        <div style={{ flex: isMobile ? '1 1 100%' : '1 1 400px', fontSize: '1rem', lineHeight: 1.75 }}>
                            Este proyecto consolidó mi base metodológica en investigación de usuarios, arquitectura de flujos y diseño conductual para apps nativas. Me permitió experimentar el ciclo integral: desde la hipótesis inicial y el modelado de arquetipos urbanos hasta la depuración de componentes atómicos de alta accesibilidad para uso con una sola mano y bajo la luz solar.
                        </div>
                            <motion.div
                                whileHover={!isMobile ? { rotate: 1, scale: 1.03 } : {}}
                                style={{
                                    flex: isMobile ? '0 1 100%' : '0 0 280px',
                                    maxWidth: isMobile ? '240px' : '280px',
                                    margin: isMobile ? 'var(--space-4) auto 0' : '0',
                                    padding: 'var(--space-2)',
                                    backgroundColor: 'white',
                                    transform: !isMobile ? 'rotate(-1.5deg)' : 'none',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                    cursor: 'pointer',
                                    borderRadius: '4px'
                                }}
                            onClick={() => openLightbox("/Certificado-Udemy.webp")}
                        >
                            <img src="/Certificado-Udemy.webp" alt="Certificado de Formación" style={{ width: '100%', display: 'block' }} />
                        </motion.div>
                    </div>
                }
            />

                        <ProjectSummary
                title="¿Qué haría distinto hoy?"
                type="epilogue"
                content={
                    <div style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
                        Con la experiencia actual en diseño de producto, <strong>testearía el flujo del módulo de clasificación directamente en la cocina de los usuarios</strong>, en el momento exacto en que dudan si un envase es reciclable o no.
                        <br /><br />
                        Además, en lugar de un sistema de puntos amplio, comenzaría con un MVP centrado en una sola acción de alto impacto (por ejemplo, recolección de plásticos limpios) para medir la tasa de recurrencia antes de expandir el sistema a múltiples categorías.
                        <br /><br />
                        <span style={{ fontSize: '0.95rem', opacity: 0.85, fontStyle: 'italic' }}>
                            El diseño para cambio de hábitos requiere fricción cero: la interfaz más efectiva no es la que tiene más funciones, sino la que logra que la acción correcta sea la más sencilla de realizar.
                        </span>
                    </div>
                }
            />

            {/* ── Navegación al siguiente proyecto ── */}
            <div className="container" style={{ paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-16)', borderTop: '1px solid var(--border-inactive)', marginTop: 'var(--space-16)' }}>
                <Link to="/azafran" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <motion.div
                        className="glass-card btn-elegant"
                        style={{ padding: 'var(--space-12)', borderRadius: 'var(--radius-card)', textAlign: 'center', cursor: 'pointer' }}
                    >
                        <span style={{ fontSize: '0.75rem', opacity: 0.65, textTransform: 'uppercase', letterSpacing: '0.25em' }}>Siguiente Proyecto</span>
                        <h4 className="brutalist-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginTop: 'var(--space-2)' }}>AZAFRÁN MENDOZA →</h4>
                    </motion.div>
                </Link>
            </div>
        </motion.div>
    );
};

export default ProjectSepara;
