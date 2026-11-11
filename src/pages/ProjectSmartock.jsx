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
import { SMARTOCK_DATA } from '../data/projectsData';
import { usePerformance } from '../context/PerformanceContext';

const ProjectSmartock = () => {
    const [lightboxState, setLightboxState] = useState({ isOpen: false, images: [], index: 0 });
    const { isMobile } = usePerformance();

    const SMARTOCK_INDEX = [
        { label: 'El Contexto', id: 'smartock-contexto' },
        { label: 'Las Personas', id: 'smartock-personas' },
        { label: 'Decisiones de Producto', id: 'smartock-decisiones' },
        { label: 'Modelado de Despiece', id: 'smartock-despiece' },
        { label: 'Sistema & Marca Blanca', id: 'smartock-sistema' },
        { label: 'Landing & Posicionamiento', id: 'smartock-landing' },
        { label: 'Evolución Visual', id: 'smartock-evolucion' },
        { label: 'Estado y Reflexión', id: 'smartock-reflexion' },
    ];

    const EVOLUTION_SCREENS = [
        {
            screen: 'El Dashboard de Control General (Modo Oscuro)',
            context: 'Muestra la visión macro del negocio. Demuestra cómo organicé la arquitectura de la información pasando de un sistema saturado a un diseño limpio.',
            highlight: 'La separación visual y elevación de las tarjetas sobre el fondo oscuro. Uso estratégico de color semántico en las Acciones Rápidas para dirigir la atención en un segundo. El modo oscuro reduce la fatiga visual en jornadas comerciales extensas.',
            versions: [
                { label: 'V1 — Original', tag: 'Auditoría', desc: 'Pantalla saturada con métricas sin jerarquía visual. El usuario no puede distinguir lo urgente de lo informativo.', img: '/smartock-dashboard-v1.webp' },
                { label: 'V2 — Auditoría', tag: 'Resultado de auditoría', desc: 'Reorganicé la jerarquía visual priorizando las acciones rápidas y separando métricas operativas de las financieras.', img: '/smartock-dashboard-v2.webp' },
                { label: 'V3 — Final (Marca Blanca Azul)', tag: 'Iteración visual', desc: 'Aplicación de tokens de "Marca Blanca" en azul corporativo para demostrar escalabilidad. Refinamiento de contraste y código de color semántico sin romper la accesibilidad.', img: '/smartock-dashboard-v3.webp' }
            ]
        },
        {
            screen: 'El Punto de Venta (POS) en Acción (Modo Claro)',
            context: 'Diseñada para Lucía (La Cajera) en momentos de alta demanda. Es la pantalla con mayor nivel de estrés y velocidad del sistema, donde se procesa el cobro mixto o dividido.',
            highlight: 'Escala tipográfica clara (Inter/Roboto) y tamaño del botón principal de COBRAR maximizado para evitar errores de precisión. Aplicación de la regla 60-30-10 para el Modo Claro, usando el color corporativo principal solo en puntos de interacción clave. Contraste nivel WCAG AA/AAA en inputs.',
            versions: [
                { label: 'V1 — Original', tag: 'Auditoría', desc: 'Flujo de cobro con demasiados pasos y botones ambiguos. Alta probabilidad de error en hora pico.', img: '/smartock-pdv-v1.webp' },
                { label: 'V2 — Auditoría', tag: 'Resultado de auditoría', desc: 'Simplifiqué el flujo a 3 pasos esenciales con botones de acción claros y soporte nativo para cobro dividido.', img: '/smartock-pdv-v2.webp' },
                { label: 'V3 — Final (Marca Blanca Azul)', tag: 'Iteración visual', desc: 'El sistema mantiene los estados de éxito/error inalterables, pero inyecta el azul del cliente en las interacciones principales, probando la solidez de la regla 60-30-10.', img: '/smartock-pdv-v3.webp' }
            ]
        },
        {
            screen: 'Importación de Mercadería con Asistencia de IA',
            context: 'Resuelve el dolor principal de Martín (El Dueño): el tiempo perdido en la carga manual. El usuario puede subir una foto de su factura de compra y la IA extrae los productos automáticamente, reduciendo horas de data entry.',
            highlight: 'Transparencia del sistema para evitar el "Efecto Caja Negra". En lugar de un algoritmo oculto, el usuario ve exactamente los pasos (Stepper visual) e instrucciones gráficas (Check/Cross) para tomar una buena foto. Siempre exige "Confirmación Humana" final.',
            versions: [
                { label: 'V1 — Original', tag: 'Auditoría', desc: 'Instrucciones densas en bloque de texto que nadie leía para subir la foto, y mensajes de error o límites ("0/4 usos") que generaban frustración y bloqueo.', img: '/smartock-inventario-v1.webp' },
                { label: 'V2 — Auditoría', tag: 'Resultado de auditoría', desc: 'Diseñé un Stepper visual (1. Subir -> 2. Procesar -> 3. Confirmar), reemplacé el texto por iconos claros para guiar la fotografía y añadí vías de resolución al límite de usos.', img: '/smartock-inventario-v2.webp' },
                { label: 'V3 — Final (Marca Blanca Azul)', tag: 'Iteración visual', desc: 'Interfaz adaptada al color de la franquicia sin romper jerarquías. La IA actúa como un asistente transparente dándole control total al usuario.', img: '/smartock-inventario-v3.webp' }
            ]
        },
        {
            screen: 'Centro de Errores Fiscales (Ex "Resolver ARCA/AFIP")',
            context: 'La pantalla que le da autonomía a Nicolás (El Encargado) para destrabar el negocio sin depender del contador, transformando códigos crípticos en acciones claras.',
            highlight: 'Diseño de mensajes de error en lenguaje humano ("El CUIT del cliente tiene un dígito erróneo. Podés corregirlo acá"). Uso del color semántico de alerta (--status-error) transicionando a verde (--status-success) en tiempo real cuando el sistema valida el dato modificado.',
            versions: [
                { label: 'V1 — Original', tag: 'Auditoría', desc: 'Errores fiscales (ARCA/AFIP) mostrados en códigos técnicos incomprensibles. Sin guía de resolución.', img: '/smartock-fiscal-v1.webp' },
                { label: 'V2 — Auditoría', tag: 'Resultado de auditoría', desc: 'Traduje cada código de error a lenguaje humano con acciones sugeridas paso a paso para destrabar facturas.', img: '/smartock-fiscal-v2.webp' },
                { label: 'V3 — Final (Marca Blanca Azul)', tag: 'Iteración visual', desc: 'Interfaz final customizada. Los colores semánticos de alerta y los "Empty States" ilustrados conviven en perfecta armonía con la paleta inyectada por el cliente.', img: '/smartock-fiscal-v3.webp' }
            ]
        }
    ];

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
                title={SMARTOCK_DATA.title}
                tagline={SMARTOCK_DATA.tagline}
                metadata={SMARTOCK_DATA.metadata}
                figmaLink={SMARTOCK_DATA.figmaLink}
                mainImage={null}
                indexItems={SMARTOCK_INDEX}
            />

            {/* ════════════════════════════════
                GRUPO 1: El Contexto y el Desafío
            ════════════════════════════════ */}
            <ProjectGroupLabel label="01 / El Contexto y el Desafío" id="smartock-contexto" />

            <ProjectSection
                icon="⚡"
                title="Smartock procesaba transacciones, pero su interfaz crecía acumulando deuda técnica"
                text="Smartock nació de la mano de dos desarrolladores que crearon un motor técnico robusto para puntos de venta comerciales. El backend funcionaba, pero a medida que sumaban requerimientos, la interfaz acumulaba fricción operativa: pantallas abarrotadas de métricas sin jerarquía, errores fiscales incomprensibles y flujos que obligaban a los comerciantes a seguir usando planillas de papel en paralelo. Me convocaron para asumir la dirección de producto UX/UI y transformar un software tosco en una plataforma ágil, escalable y comercializable bajo modelo de Marca Blanca (White-Label)."
            />

            <ProjectSection
                icon="🤝"
                title="De la lógica de código a la experiencia de producto"
                text="Los desarrolladores creadores del producto me convocaron para asumir la dirección de diseño UX/UI. El desafío era estructurar la plataforma, eliminar la sobrecarga cognitiva y proyectar una arquitectura escalable —tanto para uso propio como para un modelo de negocio de Marca Blanca (White-Label)— manteniendo la esencia de marca del pulpo animado."
            />

            <ProjectSection
                icon="⚠️"
                title="La restricción metodológica: diseñar sin acceso directo a usuarios"
                text="En el mundo real, los recursos ideales no siempre existen: durante el proyecto no tuvimos acceso a usuarios finales para entrevistas estructuradas ni pruebas de usabilidad guiadas en campo. No había canales para investigar con comerciantes reales."
            >
                <div style={{
                    padding: 'var(--space-4) var(--space-6)',
                    borderLeft: '4px solid var(--accent-primary)',
                    backgroundColor: 'var(--surface-color)',
                    borderRadius: 'var(--radius-card)',
                    border: '1.5px solid var(--border-inactive)',
                    borderLeftWidth: '4px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                    marginTop: 'var(--space-4)'
                }}>
                    <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.7, color: 'var(--text-color)', fontWeight: 'var(--fw-medium)' }}>
                        <strong>Cómo compensé la restricción:</strong> En lugar de asumir supuestos a ciegas, construí el entendimiento del sistema mediante <strong>investigación de escritorio exhaustiva (desktop research)</strong>, análisis heurístico riguroso y diálogo continuo con los desarrolladores para deconstruir la lógica del backend y traducirla a modelos mentales claros y comprensibles.
                    </p>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 2: Las Personas Detrás del Sistema
            ════════════════════════════════ */}
            <ProjectGroupLabel label="02 / Las Personas Detrás del Sistema" id="smartock-personas" />

            <ProjectSection
                icon="👥"
                title="Tres roles, tres velocidades, un mismo producto"
                text="A partir del relevamiento operativo con los desarrolladores y el análisis del comercio minorista argentino, definí tres arquetipos operativos. Diseñar para ellos significaba que el sistema no podía ser homogéneo: cada usuario opera con niveles de urgencia y atención completamente distintos."
            >
                <SpotlightGrid 
                    showCelestial={true}
                    items={[
                        { name: 'Martín', type: 'El Dueño / El Estratega', desc: 'Prioridad: Control global de rentabilidad, costos y stock crítico. Dolor: Horas perdidas ingresando facturas y remitos de mercadería de manera manual.' },
                        { name: 'Lucía', type: 'La Cajera / La Operativa', desc: 'Prioridad: Velocidad y cero margen de error en el Punto de Venta. Dolor: Flujos de cobro largos, botones ambiguos y demoras que generan colas en hora pico.' },
                        { name: 'Nicolás', type: 'El Encargado / El Facilitador', desc: 'Prioridad: Resolución de incidencias logísticas y fiscales. Dolor: Errores crípticos de facturación (ARCA/AFIP) que paralizan ventas sin saber cómo destrabarlas.' }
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
                GRUPO 3: Decisiones de Producto
            ════════════════════════════════ */}
            <ProjectGroupLabel label="03 / Decisiones que Transformaron el Sistema" id="smartock-decisiones" />

            <ProjectSection
                icon="🔍"
                title="Hallazgos de auditoría convertidos en decisiones de producto"
                text="Audité cada flujo crítico de la versión original aplicando principios heurísticos para identificar fricciones operativas y transformarlas en soluciones concretas:"
            >
                <SpotlightGrid 
                    items={[
                        { 
                            label: 'Inversión de la Pirámide Operativa', 
                            teoria: 'Jerarquía y Eficiencia',
                            text: 'En el dashboard original, las acciones primarias (cobrar, registrar venta) estaban enterradas bajo métricas secundarias. Invertí la jerarquía situando las Acciones Rápidas en la zona superior para acceso inmediato.' 
                        },
                        { 
                            label: 'Atajos de Teclado en el Punto de Venta', 
                            teoria: 'Velocidad de Caja',
                            text: 'En momentos de alta demanda, mover las manos al mouse ralentiza el cobro. Diseñé una barra inferior de atajos visuales accesibles (ej: F2 para liquidar) que permite operar la caja enteramente desde el teclado.' 
                        },
                        { 
                            label: 'Desarmar el "Efecto Caja Negra" en IA', 
                            teoria: 'Transparencia del Sistema',
                            text: 'Al subir una factura para escaneo automático, el usuario no sabía qué hacía el algoritmo. Diseñé un stepper transparente (Subir → Procesar → Confirmar) con previsualización en espejo y confirmación humana obligatoria.' 
                        },
                        { 
                            label: 'Traducción de Errores Fiscales', 
                            teoria: 'Prevención de Errores',
                            text: 'Los rechazos de facturación electrónica mostraban códigos numéricos ininteligibles del fisco. Traduje cada error a lenguaje humano con diagnóstico claro y botón directo para corregir el dato (ej: CUIT inválido).' 
                        }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <div style={{ marginBottom: '8px' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '4px 8px', 
                                    borderRadius: 'var(--radius-pill)', 
                                    background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', 
                                    color: 'var(--accent-primary)', 
                                    border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.05em', 
                                    fontWeight: 'var(--fw-bold)' 
                                }}>
                                    {item.teoria}
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                {item.label}
                            </p>
                            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85 }}>{item.text}</p>
                        </div>
                    )}
                />
            </ProjectSection>

            <ProjectSection
                icon="🗺️"
                title="Reorganización del sitemap y flujos principales"
                text="Reestructuré la arquitectura de navegación completa: delegué configuraciones y reportes complejos a planos secundarios, priorizando en la barra lateral el acceso directo a los dos motores del negocio: Caja e Inventario."
            >
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: 'var(--space-6)', marginTop: 'var(--space-4)' }}>
                    <div className="glass-card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-card)', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.1rem', margin: '0 0 var(--space-2)' }}>Abastecimiento Inteligente</h4>
                        <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>Carga guiada de mercadería con OCR e IA para extracción de productos desde remitos PDF, con vista previa de campos editables.</p>
                    </div>
                    <div className="glass-card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-card)', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.1rem', margin: '0 0 var(--space-2)' }}>La Venta Rápida</h4>
                        <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>Flujo de cobro en tres toques con soporte nativo para cobro dividido (efectivo, tarjeta, transferencia) sin recargar la pantalla.</p>
                    </div>
                    <div className="glass-card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-card)', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.1rem', margin: '0 0 var(--space-2)' }}>Resolución Fiscal</h4>
                        <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>Centro de incidencias que convierte códigos técnicos de ARCA/AFIP en diagnósticos accionables para resolver facturas trabadas.</p>
                    </div>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 4: Modelado de Despiece
            ════════════════════════════════ */}
            <ProjectGroupLabel label="04 / El Núcleo Más Complejo: Modelado de Despiece" id="smartock-despiece" />

            <ProjectSection
                icon="🥩"
                title="Cuando un inventario tradicional no alcanza"
                text="Al incorporar operaciones para carnicerías y frigoríficos minoristas, el modelo de stock tradicional colapsó: una media res no permanece en el sistema como un único producto, sino que se transforma físicamente en múltiples cortes vendibles, subproductos y merma."
            >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
                    {/* Modelo Convencional */}
                    <div className="glass-card" style={{
                        padding: 'var(--space-4)',
                        borderRadius: '20px',
                        border: '1.5px solid var(--border-inactive)',
                        backgroundColor: 'var(--surface-color)'
                    }}>
                        <div style={{ marginBottom: 'var(--space-3)' }}>
                            <span style={{ 
                                fontSize: '0.65rem', 
                                padding: '4px 8px', 
                                borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                textTransform: 'uppercase', 
                                letterSpacing: '0.05em', 
                                fontWeight: 'var(--fw-bold)',
                                display: 'inline-block'
                            }}>
                                Modelo Convencional
                            </span>
                        </div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-3)', color: 'var(--accent-primary)' }}>
                            Inventario Lineal
                        </p>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-1)',
                            fontFamily: 'monospace',
                            fontSize: '0.9rem',
                            padding: 'var(--space-3)',
                            backgroundColor: 'rgba(0,0,0,0.04)',
                            borderRadius: 'var(--radius-small)',
                            border: '1px solid var(--border-inactive)'
                        }}>
                            <div>📦 Producto ingresa</div>
                            <div style={{ opacity: 0.4, paddingLeft: '14px' }}>↓</div>
                            <div>📊 Stock unitario (+1)</div>
                            <div style={{ opacity: 0.4, paddingLeft: '14px' }}>↓</div>
                            <div>💳 Venta directa</div>
                        </div>
                        <p style={{ fontSize: '0.9rem', opacity: 0.85, marginTop: 'var(--space-3)', lineHeight: 1.6, margin: 'var(--space-3) 0 0 0' }}>
                            El producto mantiene su identidad y unidad desde que entra hasta que se vende.
                        </p>
                    </div>

                    {/* Modelo Carnicería */}
                    <div className="glass-card" style={{
                        padding: 'var(--space-4)',
                        borderRadius: '20px',
                        border: '1.5px solid var(--accent-primary)',
                        backgroundColor: 'var(--surface-color)',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.06)'
                    }}>
                        <div style={{ marginBottom: 'var(--space-3)' }}>
                            <span style={{ 
                                fontSize: '0.65rem', 
                                padding: '4px 8px', 
                                borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                textTransform: 'uppercase', 
                                letterSpacing: '0.05em', 
                                fontWeight: 'var(--fw-bold)',
                                display: 'inline-block'
                            }}>
                                Operación de Carnicería
                            </span>
                        </div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-3)', color: 'var(--accent-primary)' }}>
                            Transformación Intermedia
                        </p>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-1)',
                            fontFamily: 'monospace',
                            fontSize: '0.9rem',
                            padding: 'var(--space-3)',
                            backgroundColor: 'color-mix(in srgb, var(--accent-primary) 6%, transparent)',
                            borderRadius: 'var(--radius-small)',
                            border: '1px solid color-mix(in srgb, var(--accent-primary) 25%, transparent)'
                        }}>
                            <div>🚚 Ingreso de Media Res</div>
                            <div style={{ opacity: 0.4, paddingLeft: '14px' }}>↓</div>
                            <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✂️ Despiece / Desposte</div>
                            <div style={{ opacity: 0.4, paddingLeft: '14px' }}>↓</div>
                            <div>🥩 Cortes + Subproductos + Merma</div>
                            <div style={{ opacity: 0.4, paddingLeft: '14px' }}>↓</div>
                            <div>📊 Stock fraccionado para venta</div>
                        </div>
                        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginTop: 'var(--space-3)', lineHeight: 1.6, margin: 'var(--space-3) 0 0 0' }}>
                            La media deja de existir como stock unitario y da origen a múltiples productos con peso real variable.
                        </p>
                    </div>
                </div>

                {/* Pregunta Clave de Diseño */}
                <div style={{
                    marginTop: 'var(--space-8)',
                    padding: 'var(--space-4) var(--space-6)',
                    borderLeft: '4px solid var(--accent-primary)',
                    backgroundColor: 'var(--surface-color)',
                    borderRadius: 'var(--radius-card)',
                    border: '1.5px solid var(--border-inactive)',
                    borderLeftWidth: '4px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
                }}>
                    <p style={{ fontSize: '1.15rem', fontWeight: 'var(--fw-bold)', lineHeight: 1.5, margin: 0, color: 'var(--text-color)' }}>
                        “El desafío no era: ¿Cómo agregamos una pantalla para despostar? Sino: ¿Cómo representamos una transformación de inventario manteniendo trazabilidad y utilizando conceptos reconocibles para quien realiza la operación física?”
                    </p>
                </div>
            </ProjectSection>

            <ProjectSection
                icon="📐"
                title="Entender el dominio antes de tocar la interfaz"
                text="Sin acceso a usuarios en los locales, me sumergí en una investigación de dominio profunda para comprender cómo opera un desposte real: pesaje inicial, recetas de rendimiento teórico, balance de masa y destino de subproductos."
            >
                <SpotlightGrid
                    items={[
                        {
                            label: 'Lo que el sistema debía resolver',
                            teoria: 'Alcance Core',
                            desc: 'El flujo de transformación física: descontar la media res, dar de alta cortes en stock y preservar la trazabilidad de origen.'
                        },
                        {
                            label: 'Lo que requería validación de dominio',
                            teoria: 'Reglas de Negocio',
                            desc: 'Cómo tratar desviaciones de peso respecto a recetas teóricas, control estricto de masa y registro en vivo vs. diferido.'
                        },
                        {
                            label: 'Lo que no debía asumir desde diseño',
                            teoria: 'Fronteras de Producto',
                            desc: 'Prorrateos contables automáticos complejos o asumir que una merma biológica normal constituye un error de operario.'
                        }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <div style={{ marginBottom: '8px' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '4px 8px', 
                                    borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.05em', 
                                    fontWeight: 'var(--fw-bold)' 
                                }}>
                                    {item.teoria}
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                {item.label}
                            </p>
                            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85 }}>{item.desc}</p>
                        </div>
                    )}
                />
            </ProjectSection>

            <ProjectSection
                icon="⚖️"
                title="Seis decisiones de lógica de producto para Despiece"
                text="Para que el software acompañara el ritmo físico del negocio sin imponer restricciones arbitrarias, definí seis reglas estructurales:"
            >
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
                    {[
                        { num: '01', title: 'Pendientes como estado', desc: 'Una media puede ingresar y permanecer pendiente hasta que el corte ocurra. El software acompaña el trabajo asincrónico sin forzar a cargar todo en una sesión.' },
                        { num: '02', title: 'Carga en vivo vs. Diferida', desc: 'Soporta registrar pesos en balanza conectada o volcar una planilla anotada en papel al final de la jornada. No asume conectividad física permanente.' },
                        { num: '03', title: 'Receta orienta, la realidad manda', desc: 'La receta propone la distribución esperada, pero el peso de la balanza es la verdad. Desviaciones biológicas nunca se bloquean como error de software.' },
                        { num: '04', title: 'Balance de Peso Estricto', desc: 'Peso Inicial = Cortes + Subproductos + Merma. Se bloquean inconsistencias físicas imposibles (ej. generar más kilos de los ingresados).' },
                        { num: '05', title: 'Borrador vs. Confirmación', desc: 'Guardar Borrador preserva el trabajo sin alterar el stock. Confirmar Desposte descuenta la media, da de alta los cortes y guarda el linaje de origen.' },
                        { num: '06', title: 'Información según el Rol', desc: 'El carnicero solo ve campos necesarios para cargar pesos ágilmente. Métricas financieras y desvíos de costos quedan para la vista administrativa.' }
                    ].map((item, idx) => (
                        <div key={idx} className="glass-card" style={{
                            padding: 'var(--space-4)',
                            borderRadius: '16px',
                            border: '1.5px solid var(--border-inactive)',
                            backgroundColor: 'var(--surface-color)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: 'var(--fw-black)', color: 'var(--accent-primary)', opacity: 0.9 }}>
                                {item.num} · {item.title}
                            </span>
                            <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6, opacity: 0.9 }}>
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bento Grid de Evidencias Técnicas de Despiece */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                    gap: 'var(--space-4)',
                    marginTop: 'var(--space-8)'
                }}>
                    <div 
                        onClick={() => openLightbox('/pendientes-con-medias.webp')}
                        className="glass-card"
                        style={{ cursor: 'zoom-in', borderRadius: '16px', overflow: 'hidden', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column' }}
                    >
                        <img src="/pendientes-con-medias.webp" alt="Cola de Medias Reses Pendientes" style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'top' }} />
                        <p style={{ padding: '12px 14px', margin: 0, fontSize: '0.82rem', opacity: 0.9, fontWeight: 'var(--fw-medium)', lineHeight: 1.5 }}>
                            <strong>01 / Cola de Pendientes:</strong> Ingreso de medias reses por tropa con pesaje inicial y trazabilidad de origen.
                        </p>
                    </div>

                    <div 
                        onClick={() => openLightbox('/registrar-desposte-parcial-dark.webp')}
                        className="glass-card"
                        style={{ cursor: 'zoom-in', borderRadius: '16px', overflow: 'hidden', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column' }}
                    >
                        <img src="/registrar-desposte-parcial-dark.webp" alt="Modal de Registro de Desposte" style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'top' }} />
                        <p style={{ padding: '12px 14px', margin: 0, fontSize: '0.82rem', opacity: 0.9, fontWeight: 'var(--fw-medium)', lineHeight: 1.5 }}>
                            <strong>02 / Modal de Desposte:</strong> Carga de pesaje real en balanza con guardado asincrónico y borrador.
                        </p>
                    </div>

                    <div 
                        onClick={() => openLightbox('/recetas-listado.webp')}
                        className="glass-card"
                        style={{ cursor: 'zoom-in', borderRadius: '16px', overflow: 'hidden', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column' }}
                    >
                        <img src="/recetas-listado.webp" alt="Catálogo de Recetas" style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'top' }} />
                        <p style={{ padding: '12px 14px', margin: 0, fontSize: '0.82rem', opacity: 0.9, fontWeight: 'var(--fw-medium)', lineHeight: 1.5 }}>
                            <strong>03 / Catálogo de Recetas:</strong> Proporciones orientativas de rendimiento teórico sin forzar la realidad física.
                        </p>
                    </div>

                    <div 
                        onClick={() => openLightbox('/Balancepesos-despiece.webp')}
                        className="glass-card"
                        style={{ cursor: 'zoom-in', borderRadius: '16px', overflow: 'hidden', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column' }}
                    >
                        <img src="/Balancepesos-despiece.webp" alt="Control de Masa" style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: 'top' }} />
                        <p style={{ padding: '12px 14px', margin: 0, fontSize: '0.82rem', opacity: 0.9, fontWeight: 'var(--fw-medium)', lineHeight: 1.5 }}>
                            <strong>04 / Control de Masa:</strong> Validación en tiempo real de la regla física `Peso Inicial = Cortes + Subproductos + Merma`.
                        </p>
                    </div>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 5: Sistema de Diseño y Marca Blanca
            ════════════════════════════════ */}
            <ProjectGroupLabel label="05 / El Sistema de Diseño y Marca Blanca" id="smartock-sistema" />

            <ProjectSection
                icon="🎨"
                title="Un Design System que permite cambiar la marca sin romper la accesibilidad"
                text="Para que Smartock pudiera comercializarse tanto como producto directo como plataforma de Marca Blanca (White-Label), desacoplé la estructura de la identidad en dos capas independientes:"
            >
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 'var(--space-6)', marginTop: 'var(--space-4)' }}>
                    <div className="glass-card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-card)', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.15rem', margin: '0 0 var(--space-3)' }}>A. Smartock Core System (La Base Inmutable)</h4>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.9, margin: '0 0 var(--space-3)' }}>
                            <strong>Estructura Atómica y Grilla de 8px:</strong> Dimensionamiento uniforme de botones, inputs y contenedores. Garantiza consistencia espacial y contraste WCAG AA/AAA sin importar los colores inyectados.
                        </p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                            <strong>Paralelismo Multitono:</strong> Paridad exacta entre Light Mode y Dark Mode para evitar fatiga en comercios con turnos de más de 8 horas.
                        </p>
                    </div>
                    <div className="glass-card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-card)', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.15rem', margin: '0 0 var(--space-3)' }}>B. Marcas Blancas System (La Capa de Tokens)</h4>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.9, margin: '0 0 var(--space-3)' }}>
                            <strong>Tokens Intercambiables:</strong> Colores parametrizados en variables CSS. Una empresa compradora puede inyectar sus azules, verdes o tonos corporativos modificando una sola hoja de estilos.
                        </p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                            <strong>Consistencia Semántica:</strong> Los estados críticos (Éxito, Error, Alerta) permanecen universales, mientras que los llamados a la acción adoptan la identidad del cliente.
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: 'var(--space-6)' }}>
                    <div className="glass-card" style={{ 
                        padding: 'var(--space-4) var(--space-6)', 
                        borderLeft: '4px solid var(--accent-primary)',
                        border: '1.5px solid var(--border-inactive)',
                        borderLeftWidth: '4px',
                        backgroundColor: 'var(--surface-color)',
                        color: 'var(--text-color)',
                        fontSize: '0.95rem',
                        fontWeight: 'var(--fw-medium)',
                        lineHeight: 1.6,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
                    }}>
                        🚀 <strong>El valor de negocio del desacople:</strong> El diseño UX/UI apalancó directamente el modelo comercial de la startup, permitiendo que Smartock se licencie como producto llave en mano para distribuidores corporativos sin necesidad de reescribir la interfaz.
                    </div>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 6: De la Herramienta al Mercado (Landing Page)
            ════════════════════════════════ */}
            <ProjectGroupLabel label="06 / De la Herramienta al Mercado: La Landing Page" id="smartock-landing" />

            <ProjectSection
                icon="🚀"
                title="Tu negocio puede ser complejo. Tu sistema no debería serlo"
                text="Diseñar un producto digital no termina en la interfaz de uso diario: también exige definir cómo ese producto se presenta, se posiciona y convence al mercado. Para la Landing Page v3 de Smartock, el objetivo no fue construir un catálogo aburrido de funcionalidades ni prometer un ERP corporativo genérico, sino articular un argumento comercial honesto: demostrar que Smartock absorbe la complejidad operativa para que el comerciante pueda concentrarse en vender."
            >
                {/* Showcase de la Landing Page */}
                <div 
                    onClick={() => openLightbox('/smartock-landing-v3.png')}
                    className="glass-card"
                    style={{
                        cursor: 'zoom-in',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        border: '1.5px solid var(--border-inactive)',
                        backgroundColor: 'var(--surface-color)',
                        boxShadow: '0 16px 40px rgba(0,0,0,0.08)',
                        marginTop: 'var(--space-6)',
                        position: 'relative'
                    }}
                >
                    <div style={{
                        padding: '12px 18px',
                        borderBottom: '1px solid var(--border-inactive)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: 'rgba(0,0,0,0.02)'
                    }}>
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 'var(--fw-black)', color: 'var(--accent-primary)' }}>
                            Landing Page v3 · Diseño, Copywriting & Conversión
                        </span>
                        <span style={{ fontSize: '0.72rem', opacity: 0.65, fontWeight: 'var(--fw-medium)' }}>
                            🔍 Click para ver en alta resolución
                        </span>
                    </div>
                    <img 
                        src="/smartock-landing-v3.png" 
                        alt="Smartock Landing Page v3" 
                        style={{ width: '100%', height: isMobile ? '320px' : '520px', objectFit: 'cover', objectPosition: 'top', display: 'block' }} 
                    />
                </div>

                {/* CTA: Ver Landing en vivo */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-4)' }}>
                    <a
                        href="https://www.smartock.net/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 28px',
                            borderRadius: '100px',
                            backgroundColor: 'var(--accent-primary)',
                            color: '#fff',
                            fontSize: '0.88rem',
                            fontWeight: 'var(--fw-bold)',
                            textDecoration: 'none',
                            letterSpacing: '0.02em',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.18)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'; }}
                    >
                        Ver Landing en vivo
                        <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>↗</span>
                    </a>
                </div>

                {/* Tríptico de Segmentación por Rol */}
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 'var(--space-4)', marginTop: 'var(--space-6)' }}>
                    <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '16px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'var(--fw-bold)', color: 'var(--accent-primary)' }}>
                            Dueño / Administración
                        </span>
                        <h4 style={{ margin: '8px 0', fontSize: '1rem', color: 'var(--text-color)' }}>
                            "Tu negocio, claro de un vistazo"
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.86rem', opacity: 0.85, lineHeight: 1.6 }}>
                            Visibilidad centralizada de caja, ventas y rentabilidad sin tener que recorrer módulos densos ni depender de planillas de Excel.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '16px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'var(--fw-bold)', color: 'var(--accent-primary)' }}>
                            Punto de Venta
                        </span>
                        <h4 style={{ margin: '8px 0', fontSize: '1rem', color: 'var(--text-color)' }}>
                            "Menos sistema. Más venta"
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.86rem', opacity: 0.85, lineHeight: 1.6 }}>
                            Cobros en 3 toques, soporte ágil de billeteras digitales y atajos de teclado para no generar filas durante la hora pico.
                        </p>
                    </div>

                    <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '16px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'var(--fw-bold)', color: 'var(--accent-primary)' }}>
                            Responsable de Stock
                        </span>
                        <h4 style={{ margin: '8px 0', fontSize: '1rem', color: 'var(--text-color)' }}>
                            "Cada movimiento, bajo control"
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.86rem', opacity: 0.85, lineHeight: 1.6 }}>
                            Ingresos por escaneo inteligente de facturas y workflows complejos como Despiece para no perder trazabilidad de inventario.
                        </p>
                    </div>
                </div>

                <div className="glass-card" style={{ 
                    padding: 'var(--space-4) var(--space-6)', 
                    borderLeft: '4px solid var(--accent-primary)',
                    border: '1.5px solid var(--border-inactive)',
                    borderLeftWidth: '4px',
                    backgroundColor: 'var(--surface-color)',
                    color: 'var(--text-color)',
                    fontSize: '0.94rem',
                    fontWeight: 'var(--fw-medium)',
                    lineHeight: 1.6,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                    marginTop: 'var(--space-6)'
                }}>
                    💡 <strong>Mostrar antes que declarar:</strong> En lugar de llenar la landing con clichés como <em>"potenciado por inteligencia artificial"</em> o <em>"el sistema más completo"</em>, la propuesta comunica utilidad tangible: <em>"Sacale una foto a una factura y Smartock carga los datos"</em> y utiliza el módulo de Despiece como prueba irrefutable de que el software se amolda al negocio real.
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 7: Evolución Visual
            ════════════════════════════════ */}
            <ProjectGroupLabel label="07 / Evolución Visual Pantalla por Pantalla" id="smartock-evolucion" />

            <ProjectSection
                icon="⟳"
                title="Evolución Visual: Del problema al refinamiento final"
                text="Cada módulo crítico atravesó un proceso iterativo de tres etapas: auditoría heurística del diseño heredado (V1), reestructuración de la jerarquía operativa (V2), y aplicación de tokens escalables de Marca Blanca en producción (V3). A continuación, el desglose secuencial de cada pantalla:"
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)', marginTop: 'var(--space-8)' }}>
                    {EVOLUTION_SCREENS.map((screen, sIdx) => {
                        const icons = ['📊', '💳', '🤖', '📄'];
                        return (
                            <motion.article
                                key={sIdx}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5 }}
                                className="glass-card"
                                style={{
                                    padding: isMobile ? 'var(--space-4)' : 'var(--space-8)',
                                    borderRadius: '24px',
                                    border: '1.5px solid var(--border-inactive)',
                                    backgroundColor: 'var(--surface-color)',
                                    boxShadow: '0 16px 40px rgba(0,0,0,0.06)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 'var(--space-6)'
                                }}
                            >
                                {/* Cabecera contextual de la pantalla */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '1.3fr 1fr',
                                    gap: 'var(--space-6)',
                                    alignItems: 'start',
                                    borderBottom: '1px solid var(--border-inactive)',
                                    paddingBottom: 'var(--space-6)'
                                }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '1.1rem' }}>{icons[sIdx]}</span>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.12em',
                                                fontWeight: 'var(--fw-black)',
                                                color: 'var(--accent-primary)',
                                                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                                                padding: '3px 10px',
                                                borderRadius: 'var(--radius-pill)',
                                                border: '1px solid var(--accent-primary)'
                                            }}>
                                                Módulo 0{sIdx + 1} de 04
                                            </span>
                                        </div>
                                        <h3 style={{
                                            fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                                            fontWeight: 'var(--fw-black)',
                                            margin: '4px 0 0',
                                            color: 'var(--text-color)',
                                            letterSpacing: '-0.02em',
                                            lineHeight: 1.15
                                        }}>
                                            {screen.screen.split(' (')[0]}
                                        </h3>
                                        <p style={{ margin: 0, opacity: 0.88, fontSize: '0.94rem', lineHeight: 1.6 }}>
                                            {screen.context}
                                        </p>
                                    </div>

                                    <div style={{
                                        padding: '14px 18px',
                                        borderRadius: '16px',
                                        backgroundColor: 'color-mix(in srgb, var(--accent-primary) 8%, transparent)',
                                        border: '1px solid color-mix(in srgb, var(--accent-primary) 25%, transparent)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px'
                                    }}>
                                        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 'var(--fw-black)', color: 'var(--accent-primary)' }}>
                                            Decisión de Producto Clave
                                        </span>
                                        <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--text-color)', fontWeight: 'var(--fw-medium)' }}>
                                            {screen.highlight}
                                        </p>
                                    </div>
                                </div>

                                {/* Desglose visual de las 3 versiones (V1, V2, V3) */}
                                <div>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: 'var(--space-3)'
                                    }}>
                                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'var(--fw-bold)', opacity: 0.7 }}>
                                            Evolución de Versiones
                                        </span>
                                        <span style={{ fontSize: '0.72rem', opacity: 0.6, fontWeight: 'var(--fw-medium)' }}>
                                            🔍 Tocá cualquier pantalla para ampliar en HD
                                        </span>
                                    </div>

                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                                        gap: 'var(--space-4)'
                                    }}>
                                        {screen.versions.map((ver, vIdx) => {
                                            const isFinal = vIdx === 2;
                                            return (
                                                <div
                                                    key={vIdx}
                                                    onClick={() => openLightbox(ver.img)}
                                                    style={{
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        borderRadius: '16px',
                                                        overflow: 'hidden',
                                                        border: isFinal ? '2px solid var(--accent-primary)' : '1px solid var(--border-inactive)',
                                                        backgroundColor: 'var(--surface-color)',
                                                        boxShadow: isFinal ? '0 12px 30px var(--accent-glow)' : '0 4px 16px rgba(0,0,0,0.04)',
                                                        cursor: 'zoom-in',
                                                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                                                    }}
                                                >
                                                    {/* Header de la versión */}
                                                    <div style={{
                                                        padding: '10px 14px',
                                                        borderBottom: '1px solid var(--border-inactive)',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        backgroundColor: isFinal ? 'color-mix(in srgb, var(--accent-primary) 12%, transparent)' : 'rgba(0,0,0,0.02)'
                                                    }}>
                                                        <span style={{
                                                            fontSize: '0.8rem',
                                                            fontWeight: 'var(--fw-black)',
                                                            color: isFinal ? 'var(--accent-primary)' : 'var(--text-color)'
                                                        }}>
                                                            V{vIdx + 1}
                                                        </span>
                                                        <span style={{
                                                            fontSize: '0.7rem',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '0.06em',
                                                            fontWeight: 'var(--fw-bold)',
                                                            opacity: 0.8
                                                        }}>
                                                            {ver.tag}
                                                        </span>
                                                    </div>

                                                    {/* Screenshot */}
                                                    <div style={{
                                                        height: isMobile ? '220px' : '220px',
                                                        width: '100%',
                                                        backgroundColor: '#0a0a0f',
                                                        overflow: 'hidden',
                                                        position: 'relative'
                                                    }}>
                                                        <img
                                                            src={ver.img}
                                                            alt={`${screen.screen} — V${vIdx + 1}`}
                                                            loading="lazy"
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover',
                                                                objectPosition: 'top center',
                                                                display: 'block'
                                                            }}
                                                        />
                                                    </div>

                                                    {/* Rationale de la versión */}
                                                    <div style={{
                                                        padding: '12px 14px',
                                                        fontSize: '0.82rem',
                                                        lineHeight: 1.5,
                                                        opacity: 0.9,
                                                        fontWeight: 'var(--fw-medium)',
                                                        color: 'var(--text-color)',
                                                        flex: 1
                                                    }}>
                                                        {ver.desc}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 8: Estado y Reflexión
            ════════════════════════════════ */}
            <ProjectGroupLabel label="08 / Estado y Reflexión" id="smartock-reflexion" />

            <ProjectSection
                icon="⚖️"
                title="Implementado no significa automáticamente validado"
                text="Smartock se encuentra actualmente vivo, en producción y es utilizado diariamente por aproximadamente 50 comercios. Cada pantalla y flujo fue implementado técnicamente junto al equipo de desarrollo."
            >
                <div style={{
                    padding: 'var(--space-6)',
                    borderRadius: 'var(--radius-card)',
                    border: '1.5px solid var(--border-inactive)',
                    backgroundColor: 'var(--surface-color)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-4)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 'var(--fw-bold)', color: 'var(--accent-primary)' }}>
                            Transparencia y Criterio Metodológico
                        </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.7, opacity: 0.95 }}>
                        La implementación demuestra que el modelo pudo integrarse con éxito a la arquitectura del producto. Sin embargo, el nivel definitivo de evidencia proviene del uso continuado en campo (tasas reales de error en balanza, tiempos de carga, frecuencia de uso de borradores). Hasta contar con esa telemetría consolidada, <strong>la honestidad profesional exige no atribuir mejoras cuantitativas prematuras o métricas inventadas al diseño</strong>.
                    </p>
                </div>
            </ProjectSection>

            <ProjectSummary
                title="Mi aporte integral como Product Designer"
                type="learning"
                content={
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 'var(--space-4)', textAlign: 'left', marginTop: 'var(--space-2)' }}>
                        <div>
                            <p style={{ color: 'var(--accent-primary)', fontWeight: 'var(--fw-bold)', fontSize: '0.95rem', margin: '0 0 6px 0' }}>
                                01 / Descubrimiento & Dominio
                            </p>
                            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                                Investigación autónoma de un rubro comercial complejo (despiece cárnico) sin manuales previos ni acceso directo a usuarios.
                            </p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--accent-primary)', fontWeight: 'var(--fw-bold)', fontSize: '0.95rem', margin: '0 0 6px 0' }}>
                                02 / Lógica & Arquitectura
                            </p>
                            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                                Modelado de flujos no lineales, estados asincrónicos de pesaje, balance de masa estricto y trazabilidad de origen.
                            </p>
                        </div>
                        <div>
                            <p style={{ color: 'var(--accent-primary)', fontWeight: 'var(--fw-bold)', fontSize: '0.95rem', margin: '0 0 6px 0' }}>
                                03 / Escalabilidad & Negocio
                            </p>
                            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                                Diseño de arquitectura White-Label con Design Tokens intercambiables, apalancando el modelo de comercialización del SaaS.
                            </p>
                        </div>
                    </div>
                }
            />

            <ProjectSummary
                title="¿Qué haría distinto hoy?"
                type="epilogue"
                content={
                    <div style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>
                        Si pudiera volver atrás en el proyecto general, <strong>lo primero que haría es implementar un sistema de analítica y métricas de uso continuo</strong> para medir qué impacto real tuvieron mis decisiones de diseño en el día a día de los usuarios.
                        <br /><br />
                        Tener visibilidad directa sobre tasas de finalización en el punto de venta (POS), tiempos de resolución de errores fiscales y adopción de la importación asistida por IA me permitiría validar hipótesis con datos concretos y, a partir de esa evidencia, <strong>iterar con fundamentos, ajustar flujos críticos y validar o rediseñar features específicos</strong>.
                        <br /><br />
                        <span style={{ fontSize: '0.95rem', opacity: 0.85, fontStyle: 'italic' }}>
                            Un producto en producción no termina en el handoff a desarrollo: la madurez del diseño radica en medir continuamente el impacto de cada decisión para que el roadmap evolucione en función de la experiencia real del usuario.
                        </span>
                    </div>
                }
            />

            {/* ── Navegación al siguiente proyecto ── */}
            <div className="container" style={{ paddingTop: 'var(--space-16)', paddingBottom: 'var(--space-16)', borderTop: '1px solid var(--border-inactive)', marginTop: 'var(--space-16)' }}>
                <Link to="/separa" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <motion.div
                        className="glass-card btn-elegant"
                        style={{ padding: 'var(--space-12)', borderRadius: 'var(--radius-card)', textAlign: 'center', cursor: 'pointer' }}
                    >
                        <span style={{ fontSize: '0.75rem', opacity: 0.65, textTransform: 'uppercase', letterSpacing: '0.25em' }}>Siguiente Proyecto</span>
                        <h4 className="brutalist-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginTop: 'var(--space-2)' }}>SE-PA-RÁ →</h4>
                    </motion.div>
                </Link>
            </div>
        </motion.div>
    );
};

export default ProjectSmartock;
