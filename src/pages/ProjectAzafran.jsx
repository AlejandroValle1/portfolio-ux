import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProjectHero from '../components/ProjectHero';
import ProjectSection from '../components/ProjectSection';
import ProjectGroupLabel from '../components/ProjectGroupLabel';
import ProjectSummary from '../components/ProjectSummary';
import Lightbox from '../components/Lightbox';
import SpotlightGrid from '../components/SpotlightGrid';
import { AZAFRAN_DATA } from '../data/projectsData';

const ProjectAzafran = () => {
    const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [], index: 0 });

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
                title={AZAFRAN_DATA.title}
                tagline={AZAFRAN_DATA.tagline}
                metadata={AZAFRAN_DATA.metadata}
                figmaLink={AZAFRAN_DATA.figmaLink}
                mainImage={null}
                indexItems={[
                    { label: '01 / El Problema & Contexto',      id: 'azafran-disparador' },
                    { label: '02 / Investigación & Enfoque',     id: 'azafran-diagnostico' },
                    { label: '03 / Decisiones de Diseño',        id: 'azafran-solucion' },
                    { label: '04 / Conclusiones & Aprendizajes', id: 'azafran-impacto' },
                ]}
            />

            {/* ════════════════════════════════
                GRUPO 1: El Problema & Contexto
            ════════════════════════════════ */}
            <ProjectGroupLabel label="01 / El Problema & Contexto" id="azafran-disparador" />

            <ProjectSection
                icon="⚡"
                title="¿Puede una interfaz digital transmitir el silencio, la calma y el ritual de un menú con Estrella Michelin?"
                text="Todo comenzó con una observación directa. En el salón de Azafrán (Mendoza), cada paso está coreografiado: la vajilla artesanal, el silencio medido, la curaduría enológica y la atención milimétrica. Sin embargo, su antesala digital estaba completamente rota: el menú vivía en un archivo PDF estático y el botón de reserva expulsaba al comensal a OpenTable, una plataforma genérica que se quedaba con el 15% de comisión y degradaba la experiencia de marca a un trámite frío. Mi propuesta fue cerrar esa brecha: recuperar el control de la reserva y transformar la espera en un preludio sensorial."
            />

            {/* ════════════════════════════════
                GRUPO 2: Investigación & Enfoque
            ════════════════════════════════ */}
            <ProjectGroupLabel label="02 / Investigación & Enfoque" id="azafran-diagnostico" />

            <ProjectSection
                icon="🔍"
                title="Diagnóstico de fricción: desconexión entre hospitalidad e interfaz"
                text="Para abordar el rediseño conceptual no alcanzaba con un lavado de cara estético; analicé los casos borde de servicio y las asimetrías reales que ocurren al reservar en alta gastronomía:"
            >
                <SpotlightGrid 
                    items={[
                        { label: 'Ruptura de la experiencia', text: 'Obligar al comensal a descargar un PDF externo para conocer la propuesta gastronómica rompe la navegación y destruye la accesibilidad.' },
                        { label: 'Pérdida de identidad y control', text: 'Derivar la reserva a un intermediario genérico diluye el tono de la marca en el momento crítico de confirmación y cobro.' },
                        { label: 'El supuesto de mesas homogéneas', text: 'Las plataformas estándar asumen que toda la mesa comparte las mismas preferencias, ignorando maridajes individuales, conductores designados o celiaquía.' }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: '0 0 8px', fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-primary)' }}>
                                {item.label}
                            </p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{item.text}</p>
                        </div>
                    )}
                />
            </ProjectSection>

            <ProjectSection
                icon="🎥"
                title="El contraste de interacción: Sitio Original vs. Rediseño Nativo"
                text="Comparativa en video que evidencia el comportamiento fragmentado del sitio previo frente a las transiciones continuas y la retención del flujo en la propuesta nativa."
            >
                <div style={{ 
                    margin: 'var(--space-4) auto 0', 
                    width: '100%', 
                    maxWidth: '900px', 
                    borderRadius: '12px', 
                    overflow: 'hidden',
                    border: '1.5px solid var(--border-inactive)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                    backgroundColor: '#000'
                }}>
                    <video 
                        src="/azafran-antes-despues.mp4" 
                        controls 
                        playsInline
                        muted
                        loop
                        style={{ width: '100%', display: 'block' }}
                    />
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 3: Decisiones de Diseño & Arquitectura
            ════════════════════════════════ */}
            <ProjectGroupLabel label="03 / Decisiones de Diseño & Arquitectura" id="azafran-solucion" />

            <ProjectSection
                icon="💡"
                title="Un sistema de hospitalidad digital nativo, asimétrico y elástico"
                text="Estructuré la propuesta sobre tres pilares de tecnología calma y diseño editorial orientados a la experiencia del comensal:"
            >
                <SpotlightGrid 
                    showCelestial={true}
                    items={[
                        { name: '01 / Identidad Inmersiva', type: 'Formato Editorial Nativo', desc: 'Uso del espacio en blanco, tipografía cuidada y un menú de pasos que vive dentro de la web sin descargas externas.' },
                        { name: '02 / Checkout & Reserva Integrada', type: 'Flujo sin Intermediarios', desc: 'Reserva y confirmación dentro del mismo ecosistema digital, conservando la narrativa de hospitalidad en cada paso.' },
                        { name: '03 / Personalización Asimétrica', type: 'Configuración por Comensal', desc: 'Permite desglosar mesa por mesa: quién elige maridaje de autor, quién opta por mocktails y quién posee restricciones de salud.' }
                    ]}
                    renderItem={(pilar) => (
                        <>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: '0 0 8px', fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{pilar.type}</p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: '0 0 var(--space-2)', fontSize: '1.05rem', color: 'var(--accent-primary)' }}>{pilar.name}</p>
                            <p style={{ fontSize: '0.9rem', margin: 0, opacity: 0.8, lineHeight: 1.6 }}>{pilar.desc}</p>
                        </>
                    )}
                />
            </ProjectSection>

            <ProjectSection
                icon="⟳"
                title="Criterio de Interacción: Divulgación Progresiva"
                text="La interfaz responde de forma elástica: una reserva estándar para dos personas sin requerimientos especiales se resuelve en segundos. Si se indican alergias o preferencias particulares, el formulario expande únicamente los campos pertinentes sin sobrecargar al usuario."
            />

                        <ProjectSection
                icon="✦"
                title="Microinteracciones y dirección editorial: diseño sensorial en el navegador"
                text="Para emular la calma de la experiencia Michelin, cada componente fue proyectado con ritmos visuales precisos: transiciones desaceleradas (cubic-bezier), microanimaciones de carga con respiración y estados de hover que revelan notas de cata y maridajes sin recargar la pantalla."
            >
                <SpotlightGrid 
                    items={[
                        { label: 'Tipografía & Jerarquía', text: 'Uso de contrastes sutiles entre titulares monumentales y bloques con espacio negativo amplio, guiando el ojo de manera natural.' },
                        { label: 'Transiciones de Sala', text: 'El selector de pasos y comensales responde con feedback suave, evitando saltos bruscos o recargas de vista.' },
                        { label: 'Accesibilidad en Fondos Oscuros', text: 'Contraste tipográfico validado según estándares WCAG AA sobre fondos negros cálidos (#0D0D0D), cuidando la legibilidad en pantallas nocturnas.' }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <p style={{ fontSize: '0.75rem', opacity: 0.85, margin: '0 0 8px', fontWeight: 'var(--fw-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-primary)' }}>
                                {item.label}
                            </p>
                            <p style={{ fontWeight: 'var(--fw-medium)', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{item.text}</p>
                        </div>
                    )}
                />
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 4: Conclusiones & Aprendizajes
            ════════════════════════════════ */}
            <ProjectGroupLabel label="04 / Conclusiones & Aprendizajes" id="azafran-impacto" />

            <ProjectSummary
                title="Valor de Diseño en Servicios de Alta Gama"
                content={
                    <>
                        El proyecto demostró cómo el diseño digital impacta tanto en la percepción de marca como en la logística interna:
                        <br /><br />
                        • <strong>Para el Comensal:</strong> La reserva deja de ser un trámite burocrático y pasa a ser la apertura del ritual gastronómico.
                        <br />
                        • <strong>Para la Operación:</strong> La cocina y el equipo de salón reciben la información estructurada de antemano (mapa de alergias y preferencias), reduciendo el margen de error durante el servicio.
                    </>
                }
            />

            <ProjectSummary
                title="Naturaleza del Proyecto & Prototipado"
                type="epilogue"
                content={
                    <div style={{ fontSize: '1.1rem', lineHeight: 1.75 }}>
                        Este trabajo nació como un <strong>rediseño conceptual independiente</strong> guiado por el deseo de explorar cómo una interfaz puede transmitir atmósferas sensoriales. Para asegurar su viabilidad técnica y validar la fluidez del ritmo visual, el prototipo fue desarrollado con microinteracciones y curvas de animación fluidas (cubic-bezier), comprobando que la sofisticación visual es plenamente realizable en el navegador.
                    </div>
                }
            />

                        <ProjectSummary
                title="¿Qué haría distinto hoy?"
                type="epilogue"
                content={
                    <div style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
                        Si llevara este rediseño a implementación real con el equipo de Azafrán, <strong>lo primero sería realizar pruebas de usabilidad moderadas con comensales habituales</strong> en el momento exacto de reservar.
                        <br /><br />
                        Además, trabajaría en conjunto con los sommeliers y jefes de sala para mapear los casos límite de cancelaciones y sobre-reservas, integrando el flujo de reserva con la API del sistema de salón para garantizar sincronización de mesas en tiempo real con cero margen de error.
                        <br /><br />
                        <span style={{ fontSize: '0.95rem', opacity: 0.85, fontStyle: 'italic' }}>
                            Un rediseño editorial genera una primera impresión inolvidable, pero el verdadero éxito en hospitality digital se mide cuando la logística del servicio físico y la interfaz web funcionan en perfecta sincronía.
                        </span>
                    </div>
                }
            />

            {/* ── Navegación al siguiente proyecto ── */}
            <div className="container" style={{ paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-16)', borderTop: '1px solid var(--border-inactive)', marginTop: 'var(--space-16)' }}>
                <Link to="/tienda-tecno" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <motion.div
                        className="glass-card btn-elegant"
                        style={{ padding: 'var(--space-12)', borderRadius: 'var(--radius-card)', textAlign: 'center', cursor: 'pointer' }}
                    >
                        <span style={{ fontSize: '0.75rem', opacity: 0.65, textTransform: 'uppercase', letterSpacing: '0.25em' }}>Siguiente Proyecto</span>
                        <h4 className="brutalist-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginTop: 'var(--space-2)' }}>TIENDA TECNO →</h4>
                    </motion.div>
                </Link>
            </div>
        </motion.div>
    );
};

export default ProjectAzafran;

