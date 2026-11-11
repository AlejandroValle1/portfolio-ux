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
import { TIENDA_DATA } from '../data/projectsData';
import SpotlightGrid from '../components/SpotlightGrid';
import { usePerformance } from '../context/PerformanceContext';

const ProjectTienda = () => {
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
                title={TIENDA_DATA.title}
                tagline={TIENDA_DATA.tagline}
                metadata={TIENDA_DATA.metadata}
                figmaLink={TIENDA_DATA.figmaLink}
                mainImage={null}
                indexItems={[
                    { label: '01 / El Problema & Contexto',      id: 'tienda-contexto' },
                    { label: '02 / Investigación & Enfoque',     id: 'tienda-investigacion' },
                    { label: '03 / Decisiones de Diseño',        id: 'tienda-proceso' },
                    { label: '04 / Conclusiones & Aprendizajes', id: 'tienda-impacto' },
                ]}
            />

            {/* ── Galería Destacada Parallax ── */}
            <ParallaxGallery 
                darkImage="/Mockup-tienda_tecno dark.webp"
                lightImage="/Mockup-tienda_tecno light.webp"
                alt="Showcase final de Tienda Tecno en desktop"
                objectFit="contain"
                scale={1}
            />

            {/* ════════════════════════════════
                GRUPO 1: El Problema & Contexto
            ════════════════════════════════ */}
            <ProjectGroupLabel label="01 / El Problema & Contexto" id="tienda-contexto" />

            <ProjectSection
                icon="○"
                title="Comprar hardware no es como comprar ropa: el temor a la incompatibilidad que vacía los carritos"
                text="Comprar hardware de computación implica desembolsos altos y una barrera técnica intimidante: sockets de procesador, consumo en watts, compatibilidad de memorias y cuellos de botella. En el mostrador de un local, el vendedor disipa esas dudas en el acto; en un e-commerce tradicional, el usuario se encuentra con una planilla fría de especificaciones técnicas y abandona la compra por miedo a equivocarse. Mi objetivo fue diseñar una arquitectura de información que actúe como un asesor de confianza en cada paso del embudo."
            />

            {/* ════════════════════════════════
                GRUPO 2: Investigación & Enfoque
            ════════════════════════════════ */}
            <ProjectGroupLabel label="02 / Investigación & Enfoque" id="tienda-investigacion" />

            <ProjectSection
                icon="◎"
                title="Auditoría de competidores y brechas en la experiencia"
                text="Analicé plataformas referentes del sector local (Maximus, Gaming City, ArmyTech). Si bien contaban con variedad de stock, presentaban barreras críticas: flujos de checkout saturados, nula asistencia sobre compatibilidad de partes y un lenguaje excesivamente críptico para el comprador no especializado."
            >
                <SpotlightGrid 
                    items={[
                        { label: 'Fortaleza del mercado', text: 'Variedad de componentes y precios competitivos en hardware.' },
                        { label: 'Fricción recurrente', text: 'Checkout confuso, sobrecarga de siglas técnicas y ausencia de guía.' },
                        { label: 'Oportunidad de Producto', text: 'Diseñar un sistema de fichas modulares y filtros con traducción a lenguaje comprensible.' }
                    ]}
                    renderItem={(item, i) => (
                        <>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: '0 0 8px', fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: i === 2 ? 'var(--accent-primary)' : 'inherit' }}>
                                {item.label}
                            </p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: 0, fontSize: '0.95rem' }}>{item.text}</p>
                        </>
                    )}
                />
            </ProjectSection>

            <ProjectSection
                icon="◉"
                title="Modelado de tres intenciones de compra distintas"
                text="Para asegurar que la interfaz responda tanto a expertos como a principiantes sin abrumar a ninguno, definí tres proto-personas con modelos mentales divergentes. Cada decisión de layout se testeó contra sus necesidades:"
            >
                <SpotlightGrid 
                    showCelestial={true}
                    items={[
                        { name: 'Franco', type: 'Perfil Avanzado', desc: 'Prioriza filtros por frecuencia, latencias y benchmarks. Requiere especificaciones exhaustivas accesibles sin scroll excesivo.' },
                        { name: 'Camila', type: 'Perfil Principiante', desc: 'Necesita lenguaje claro, garantías visibles y saber si un producto sirve para su objetivo (estudiar, diseño o trabajo diario).' },
                        { name: 'Leonardo', type: 'Perfil Práctico', desc: 'Busca resolución rápida, stock certero, cálculo de envío transparente y un checkout sin fricciones ni pasos redundantes.' }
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
            <ProjectGroupLabel label="03 / Decisiones de Diseño & Arquitectura" id="tienda-proceso" />

            <ProjectSection
                icon="→"
                title="Arquitectura de información: divulgación progresiva para que un novato y un pro compren con la misma seguridad"
                text="Estructuré un embudo de compra con visibilidad de estado permanente: breadcrumbs en todo momento, desglose de costos en el carrito sin sorpresas de último momento y selección clara de método de entrega."
            >
                <motion.div 
                    variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
                    initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}
                    className="user-flow-container"
                >
                    {['Home / Catálogo', 'Filtros y Búsqueda', 'Ficha del Producto', 'Carrito de Compras', 'Checkout seguro'].map((step, i, arr) => (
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
                title="De wireframes exploratorios a un diseño de alta jerarquía visual"
                text="En baja fidelidad validé el espacio para especificaciones y llamados a la acción sin distracciones. En la versión final reforcé el contraste de precios y cuotas, incorporé sellos de confianza y optimicé el stepper de checkout para evitar la sensación de proceso interminable."
            >
                <div style={{ marginTop: 'var(--space-4)', width: '100%' }}>
                    <CompareCarousel
                        lowFiImages={[
                            "/1-Home-baja-fidelidad.webp",
                            "/3-Catalogo-baja-fidelidad.webp",
                            "/4-Ficha-de-producto-baja-fidelidad.webp",
                            "/5-Carrito-de-compras-baja-fidelidad.webp",
                            "/8-Pago-baja-fidelidad.webp"
                        ]}
                        highFiImages={[
                            "/1-Home-alta-fidelidad.webp",
                            "/3-Catalogo-alta-fidelidad.webp",
                            "/4-Ficha-de-producto-alta-fidelidad.webp",
                            "/5-Carrito-de-compras-alta-fidelidad.webp",
                            "/8-Pago-alta-fidelidad.webp"
                        ]}
                        desktopFrame={true}
                    />
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 4: Conclusiones & Aprendizajes
            ════════════════════════════════ */}
            <ProjectGroupLabel label="04 / Conclusiones & Aprendizajes" id="tienda-impacto" />

            <ProjectSummary
                title="Diseño Modular & Arquitectura para E-commerce"
                content={
                    <>
                        Tienda Tecno demostró que un e-commerce técnico no tiene que sacrificar profundidad para ser simple: mediante <strong>divulgación progresiva</strong>, la interfaz entrega primero los datos decisivos para la compra (compatibilidad asegurada, precio final y método de entrega) y ofrece el desglose técnico avanzado a demanda para los usuarios que lo necesitan.
                    </>
                }
            />

            <ProjectSummary
                title="Contexto del Proyecto & Bootcamp"
                type="epilogue"
                content={
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)', alignItems: 'center' }}>
                        <div style={{ 
                            flex: isMobile ? '1 1 100%' : '1 1 400px', 
                            fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', 
                            lineHeight: 1.75, 
                            maxWidth: isMobile ? '100%' : '72ch' 
                        }}>
                            Este proyecto fue desarrollado y defendido como trabajo final del bootcamp <strong>Digitalers (Telecom)</strong>, donde fui becado tras un proceso selectivo. Fue la oportunidad de aplicar metodologías de investigación, diseño iterativo y principios de conversión a un producto digital completo.
                        </div>
                            <motion.div
                                whileHover={!isMobile ? { rotate: 1, scale: 1.03 } : {}}
                                style={{
                                    flex: isMobile ? '0 1 100%' : '0 0 320px',
                                    maxWidth: isMobile ? '240px' : '320px',
                                    margin: isMobile ? 'var(--space-4) auto 0' : '0',
                                    padding: 'var(--space-2)',
                                    backgroundColor: 'white',
                                    transform: !isMobile ? 'rotate(-1.5deg)' : 'none',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                    cursor: 'pointer',
                                    borderRadius: '4px'
                                }}
                            onClick={() => openLightbox("/Certificado-Asistencia-digitalers-2025_page-0001.webp")}
                        >
                            <img
                                src="/Certificado-Asistencia-digitalers-2025_page-0001.webp"
                                alt="Certificado Digitalers"
                                style={{ width: '100%', display: 'block' }}
                            />
                        </motion.div>
                    </div>
                }
            />

            {/* ── Navegación al siguiente proyecto ── */}
            <div className="container" style={{ paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-16)', borderTop: '1px solid var(--border-inactive)', marginTop: 'var(--space-16)' }}>
                <Link to="/smartock" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <motion.div
                        className="glass-card btn-elegant"
                        style={{ padding: 'var(--space-12)', borderRadius: 'var(--radius-card)', textAlign: 'center', cursor: 'pointer' }}
                    >
                        <span style={{ fontSize: '0.75rem', opacity: 0.65, textTransform: 'uppercase', letterSpacing: '0.25em' }}>Siguiente Proyecto</span>
                        <h4 className="brutalist-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginTop: 'var(--space-2)' }}>SMARTOCK →</h4>
                    </motion.div>
                </Link>
            </div>
        </motion.div>
    );
};

export default ProjectTienda;

