import React from 'react';
import { motion } from 'framer-motion';
import ProjectSection from './ProjectSection';
import ProjectGroupLabel from './ProjectGroupLabel';
import SpotlightGrid from './SpotlightGrid';
import ProjectSummary from './ProjectSummary';

const SmartockDespieceSection = ({ onSwitchToMain, openLightbox }) => {
    return (
        <div style={{ position: 'relative' }}>
            {/* ── Sub-Hero / Header del Módulo ── */}
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-8)' }}>
                <div style={{
                    backgroundColor: 'var(--surface-color)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1.5px solid var(--border-inactive)',
                    borderRadius: 'var(--radius-card)',
                    padding: 'clamp(var(--space-6), 5vw, var(--space-12))',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
                }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                        border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                        color: 'var(--accent-primary)',
                        fontSize: '0.7rem',
                        fontWeight: 'var(--fw-bold)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: 'var(--space-4)'
                    }}>
                        🥩 Feature Deep Dive · Case Study
                    </div>

                    <h2 className="brutalist-title" style={{
                        fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                        lineHeight: 1,
                        color: 'var(--accent-primary)',
                        marginBottom: 'var(--space-4)'
                    }}>
                        SMARTOCK — DESPIECE
                    </h2>

                    <p className="editorial-paragraph" style={{
                        fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                        lineHeight: 1.5,
                        maxWidth: '75ch',
                        marginBottom: 'var(--space-6)',
                        color: 'var(--text-color)',
                        fontWeight: 'var(--fw-medium)'
                    }}>
                        Diseñando un workflow de transformación de inventario para carnicerías: desde el ingreso de una media res hasta la generación de cortes vendibles y su trazabilidad.
                    </p>

                    {/* Meta Chips */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 'var(--space-3)',
                        paddingTop: 'var(--space-4)',
                        borderTop: '1px solid var(--border-inactive)'
                    }}>
                        <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                            <strong style={{ color: 'var(--accent-primary)' }}>Rol:</strong> Product Designer
                        </div>
                        <span style={{ opacity: 0.4 }}>•</span>
                        <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                            <strong style={{ color: 'var(--accent-primary)' }}>Producto:</strong> Smartock
                        </div>
                        <span style={{ opacity: 0.4 }}>•</span>
                        <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                            <strong style={{ color: 'var(--accent-primary)' }}>Estado:</strong> Implementado
                        </div>
                        <span style={{ opacity: 0.4 }}>•</span>
                        <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                            <strong style={{ color: 'var(--accent-primary)' }}>Equipo:</strong> Product Designer + 2 desarrolladores
                        </div>
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════
                GRUPO 1: El Problema de la Transformación
            ════════════════════════════════ */}
            <ProjectGroupLabel label="1. El Problema" id="despiece-problema" />

            <ProjectSection
                icon="🥩"
                title="Cuando un inventario tradicional no alcanza"
                text="Smartock es un sistema de gestión para comercios y PyMEs. Al incorporar operaciones específicas de carnicerías apareció un problema que un inventario tradicional no podía representar correctamente: Una media res no permanece como un único producto, sino que se transforma físicamente en múltiples cortes vendibles."
                image="/pendientes-con-medias.webp"
                imageCaption="Vista de inventario en Smartock: Cola de medias reses ingresadas y pendientes de despiece con información de origen y pesaje inicial."
                onImageClick={openLightbox}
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
                            <div>📊 Stock disponible fraccionado para venta</div>
                        </div>
                        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginTop: 'var(--space-3)', lineHeight: 1.6, margin: 'var(--space-3) 0 0 0' }}>
                            La media deja de existir como stock disponible y da origen a múltiples productos con peso real variable.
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
                    <div style={{ marginBottom: 'var(--space-2)' }}>
                        <span style={{ 
                            fontSize: '0.65rem', 
                            padding: '4px 8px', 
                            borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                            textTransform: 'uppercase', 
                            letterSpacing: '0.05em', 
                            fontWeight: 'var(--fw-bold)',
                            display: 'inline-block'
                        }}>
                            El replanteo del problema
                        </span>
                    </div>
                    <p style={{ fontSize: '1.15rem', fontWeight: 'var(--fw-bold)', lineHeight: 1.5, margin: 0, color: 'var(--text-color)' }}>
                        “El desafío no era: ¿Cómo agregamos una pantalla para despostar? Sino: ¿Cómo representamos una transformación de inventario manteniendo trazabilidad y utilizando conceptos reconocibles para quien realiza la operación?”
                    </p>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 2: Entender el Dominio y Modelado
            ════════════════════════════════ */}
            <ProjectGroupLabel label="2. Modelado de Dominio" id="despiece-dominio" />

            <ProjectSection
                icon="🔍"
                title="Entender el dominio antes de tocar la interfaz"
                text="Antes de abrir Figma o definir pantallas, fue necesario descomponer y modelar los conceptos propios de la operación física: tropa, media res, ingreso directo, desposte, cortes, subproductos, merma, recetas, rendimiento y costos."
            >
                <SpotlightGrid
                    items={[
                        {
                            label: 'Lo que el sistema debía resolver',
                            teoria: 'Alcance Core',
                            desc: 'El flujo de transformación física, el descuento de la media res, el alta de cortes en stock y la trazabilidad del origen.'
                        },
                        {
                            label: 'Lo que requería validación de dominio',
                            teoria: 'Reglas de Negocio',
                            desc: 'Cómo tratar las desviaciones de peso respecto a recetas teóricas, el balance de masa y los momentos de registro (en vivo vs diferido).'
                        },
                        {
                            label: 'Lo que no debía asumir desde diseño',
                            teoria: 'Fronteras de Producto',
                            desc: 'Reglas contables automáticas de prorrateo de fletes o evaluar el rendimiento humano como un error del operario.'
                        }
                    ]}
                    renderItem={(item) => (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                            <div style={{ marginBottom: 'var(--space-1)' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '4px 8px', 
                                    borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.05em', 
                                    fontWeight: 'var(--fw-bold)',
                                    display: 'inline-block'
                                }}>
                                    {item.teoria}
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                {item.label}
                            </p>
                            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85 }}>
                                {item.desc}
                            </p>
                        </div>
                    )}
                />

                {/* Diagrama de Flujo de Operación */}
                <div style={{ marginTop: 'var(--space-16)' }}>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 'var(--fw-black)', marginBottom: 'var(--space-3)', color: 'var(--text-color)' }}>
                        Convergencia de Flujos: Tropa vs. Ingreso Directo
                    </h4>
                    <p className="editorial-paragraph" style={{ marginBottom: 'var(--space-6)', maxWidth: '72ch' }}>
                        Una media res puede ingresar perteneciendo a una <strong>Tropa</strong> o mediante un <strong>Ingreso Directo</strong>. Diseñé el modelo para que ambos caminos converjan en el mismo estado operativo, evitando crear dos experiencias distintas para una misma operación posterior:
                    </p>

                    <div style={{
                        padding: 'clamp(var(--space-6), 4vw, var(--space-8))',
                        backgroundColor: 'var(--surface-color)',
                        border: '1.5px solid var(--border-inactive)',
                        borderRadius: 'var(--radius-card)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.06)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '16px',
                            overflowX: 'auto',
                            paddingBottom: '8px',
                        }}>
                            {/* Columna 1: Entradas */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                                <div style={{ padding: '12px 16px', borderRadius: '8px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-inactive)', textAlign: 'center', fontWeight: 'var(--fw-bold)', fontSize: '0.85rem', color: 'var(--text-color)', whiteSpace: 'nowrap' }}>
                                    🐂 INGRESO POR TROPA
                                </div>
                                <div style={{ padding: '12px 16px', borderRadius: '8px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-inactive)', textAlign: 'center', fontWeight: 'var(--fw-bold)', fontSize: '0.85rem', color: 'var(--text-color)', whiteSpace: 'nowrap' }}>
                                    🚛 INGRESO DIRECTO
                                </div>
                            </div>

                            {/* Flecha 1 */}
                            <div style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', opacity: 0.8, flexShrink: 0 }}>➔</div>

                            {/* Columna 2: Estado intermedio */}
                            <div style={{ padding: '16px 20px', borderRadius: '12px', backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', border: '1.5px solid var(--accent-primary)', textAlign: 'center', flexShrink: 0 }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '3px 8px', 
                                    borderRadius: 'var(--radius-pill)',
                                    background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                                    border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                                    color: 'var(--accent-primary)',
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.05em', 
                                    fontWeight: 'var(--fw-bold)',
                                    display: 'inline-block',
                                    marginBottom: '8px'
                                }}>
                                    Estado Intermedio
                                </span>
                                <strong style={{ fontSize: '0.95rem', color: 'var(--text-color)', display: 'block', whiteSpace: 'nowrap' }}>
                                    PENDIENTE DE DESPIECE
                                </strong>
                            </div>

                            {/* Flecha 2 */}
                            <div style={{ fontSize: '1.5rem', color: 'var(--accent-primary)', opacity: 0.8, flexShrink: 0 }}>➔</div>

                            {/* Columna 3: Salidas */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                                <div style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-inactive)', fontSize: '0.85rem', fontWeight: 'var(--fw-medium)', whiteSpace: 'nowrap' }}>🥩 Cortes (Stock)</div>
                                <div style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-inactive)', fontSize: '0.85rem', fontWeight: 'var(--fw-medium)', whiteSpace: 'nowrap' }}>🦴 Subproductos</div>
                                <div style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-inactive)', fontSize: '0.85rem', fontWeight: 'var(--fw-medium)', whiteSpace: 'nowrap' }}>⚖️ Desperdicio / Merma</div>
                            </div>
                        </div>
                    </div>
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 3: Arquitectura y Decisiones de UX
            ════════════════════════════════ */}
            <ProjectGroupLabel label="3. Arquitectura y Reglas de Producto" id="despiece-arquitectura" />

            <ProjectSection
                icon="🏛️"
                title="¿Por qué Despiece pertenece a Inventario y no a Importación?"
                text="Despostar no es simplemente incorporar mercadería nueva al sistema: es transformar inventario existente. Una media disponible pasa a convertirse en diferentes productos vendibles. Por esa razón, Despiece se ubicó dentro del modelo mental de Inventario y no oculto como una variante de importación."
            >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
                    {/* Estructura del Árbol */}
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
                                Arquitectura de Información
                            </span>
                        </div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-3)', color: 'var(--accent-primary)' }}>
                            Árbol de Navegación Estructurado
                        </p>
                        <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--text-color)' }}>
                            <div>📁 <strong>IMPORTAR</strong></div>
                            <div style={{ paddingLeft: '20px' }}>├── Ingreso de tropa</div>
                            <div style={{ paddingLeft: '20px' }}>└── Ingreso directo</div>
                            <div style={{ marginTop: '10px' }}>📁 <strong>INVENTARIO</strong></div>
                            <div style={{ paddingLeft: '20px' }}>├── Productos</div>
                            <div style={{ paddingLeft: '20px' }}>└── <strong>Despiece</strong></div>
                            <div style={{ paddingLeft: '44px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>├── Pendientes</div>
                            <div style={{ paddingLeft: '44px' }}>├── Historial</div>
                            <div style={{ paddingLeft: '44px' }}>└── Recetas</div>
                        </div>
                    </div>

                    {/* Recetas en contexto */}
                    <div className="glass-card" style={{
                        padding: 'var(--space-4)',
                        borderRadius: '20px',
                        border: '1.5px solid var(--border-inactive)',
                        backgroundColor: 'var(--surface-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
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
                                Contexto Operativo
                            </span>
                        </div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-2)', color: 'var(--accent-primary)' }}>
                            Recetas en el punto de acción
                        </p>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                            Las recetas se colocaron directamente dentro de <strong>Despiece</strong> en vez de esconderse en un panel genérico de Configuración. Esto evita que el usuario tenga que salir de su flujo de trabajo operativo para consultar o ajustar los rendimientos esperados.
                        </p>
                    </div>
                </div>

                {/* Decisiones Clave en Cards */}
                <div style={{ marginTop: 'var(--space-16)' }}>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 'var(--fw-black)', marginBottom: 'var(--space-4)', color: 'var(--text-color)' }}>
                        Seis Decisiones Clave de Lógica de Producto
                    </h4>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
                        {/* 1. Pendientes como estado */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Estado Operativo
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Pendientes como estado
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                Una media puede ingresar y permanecer pendiente hasta que el desposte físico ocurra. El sistema acompaña el ritmo asincrónico real de trabajo sin forzar a cargar todo en una sola sesión.
                            </p>
                        </div>

                        {/* 2. Carga en vivo vs diferida */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Flexibilidad de Carga
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Carga en vivo vs. Diferida
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                La interfaz soporta registrar pesos mientras ocurre físicamente el corte o cargar posteriormente una planilla anotada en papel. El software no asume que la balanza y la computadora están siempre conectadas.
                            </p>
                        </div>

                        {/* 3. Recetas como referencia */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Regla de Dominio
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Receta orienta, la realidad manda
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                Las recetas ofrecen la distribución estimada de cortes. Sin embargo, el peso real ingresado es la verdad del inventario. Una desviación de la receta nunca se penaliza como un error de software.
                            </p>
                        </div>

                        {/* 4. Balance de peso */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Consistencia Física
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Balance de Peso Estricto
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                <code>Peso Inicial = Cortes + Subproductos + Merma</code>. Se previenen y bloquean inconsistencias físicas imposibles (ej. generar más kilos de los que ingresaron), pero se permite la variación normal de la materia prima.
                            </p>
                        </div>

                        {/* 5. Borrador vs Confirmación */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Control de Stock
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Borrador vs. Confirmación
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                <strong>Guardar Borrador</strong> preserva el trabajo sin alterar el stock. <strong>Confirmar Desposte</strong> descuenta la media del stock pendiente, da de alta los cortes en inventario y preserva el linaje de origen.
                            </p>
                        </div>

                        {/* 6. Roles: Operador vs Admin */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)' }}>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)', display: 'inline-block' }}>
                                    Jerarquía de Roles
                                </span>
                            </div>
                            <p style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--accent-primary)' }}>
                                Información según el Rol
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                El operario en la carnicería solo ve lo necesario para cargar cortes y pesos ágilmente. Métricas complejas como rendimiento económico, desvíos y costos se reservan para el perfil administrativo.
                            </p>
                        </div>
                    </div>

                    {/* Visual Highlights: Recetas y Balance de Pesos */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
                        {/* 1. Recetas */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)' }}>
                                    Regla #3 · Rendimiento Teórico
                                </span>
                                <span style={{ fontSize: '0.75rem', opacity: 0.6, fontWeight: 'var(--fw-medium)' }}>
                                    🔍 Zoom
                                </span>
                            </div>
                            <div 
                                onClick={() => openLightbox && openLightbox('/recetas-listado.webp')}
                                style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-inactive)', cursor: 'zoom-in', position: 'relative' }}
                            >
                                <img src="/recetas-listado.webp" alt="Listado de recetas de despiece" style={{ width: '100%', height: 'auto', display: 'block' }} />
                            </div>
                            <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.85 }}>
                                <strong>Catálogo de Recetas:</strong> Las proporciones de cortes orientan al usuario sobre el rendimiento esperado sin bloquear la carga de datos reales.
                            </p>
                        </div>

                        {/* 2. Balance de Pesos */}
                        <div className="glass-card" style={{ padding: 'var(--space-4)', borderRadius: '20px', border: '1.5px solid var(--border-inactive)', backgroundColor: 'var(--surface-color)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.65rem', padding: '4px 8px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 'var(--fw-bold)' }}>
                                    Regla #4 · Consistencia Física
                                </span>
                                <span style={{ fontSize: '0.75rem', opacity: 0.6, fontWeight: 'var(--fw-medium)' }}>
                                    🔍 Zoom
                                </span>
                            </div>
                            <div 
                                onClick={() => openLightbox && openLightbox('/Balancepesos-despiece.webp')}
                                style={{ 
                                    borderRadius: '12px', 
                                    overflow: 'hidden', 
                                    border: '1px solid var(--border-inactive)', 
                                    cursor: 'zoom-in', 
                                    position: 'relative',
                                    backgroundColor: '#121215',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '16px'
                                }}
                            >
                                <img src="/Balancepesos-despiece.webp" alt="Balance de pesos de despiece" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
                            </div>
                            <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.85 }}>
                                <strong>Control de Masa:</strong> La barra valida en tiempo real la equivalencia estricta: <code>Peso Inicial = Cortes + Subproductos + Merma</code>.
                            </p>
                        </div>
                    </div>
                </div>
            </ProjectSection>

            {/* Evidencia de UI: El Modal de Desposte */}
            <ProjectSection
                icon="⚖️"
                title="El flujo de desposte: Registro de cortes y cálculo en vivo"
                text="La interfaz del modal permite que el operario ingrese los kilos reales obtenidos en la balanza para cada corte. El sistema compara el peso en tiempo real contra la receta sugerida, calculando la merma y permitiendo guardar borradores para no interrumpir la jornada de trabajo."
                image="/registrar-desposte-parcial-dark.webp"
                imageCaption="Modal de registro de desposte (Modo Oscuro): Carga de cortes, cálculo de rendimiento y guardado asincrónico."
                onImageClick={openLightbox}
            />

            {/* ════════════════════════════════
                GRUPO 4: Principios de Diseño
            ════════════════════════════════ */}
            <ProjectGroupLabel label="4. Principios de Diseño" id="despiece-principios" />

            <ProjectSection
                icon="💡"
                title="Los 6 principios que guiaron el diseño de Despiece"
                text="Para mantener la consistencia en cada iteración y discusión técnica con el equipo de desarrollo, definí un conjunto de reglas claras de diseño de producto:"
            >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
                    {[
                        { num: '01', title: 'Hablar el idioma de la operación', desc: 'La interfaz utiliza conceptos del trabajo real (tropa, desposte, media res) antes que abstracciones técnicas de base de datos.' },
                        { num: '02', title: 'No forzar el proceso físico', desc: 'El software acompaña la dinámica de trabajo; no obliga a que todas las etapas sucedan en una única sesión ininterrumpida.' },
                        { num: '03', title: 'Separar referencia de realidad', desc: 'Una receta orienta el rendimiento, pero el sistema siempre registra con fidelidad lo que ocurrió en la balanza.' },
                        { num: '04', title: 'Prevenir inconsistencias, no castigar variaciones', desc: 'Se bloquean estados físicamente imposibles, nunca las diferencias naturales de un producto biológico.' },
                        { num: '05', title: 'Mantener trazabilidad absoluta', desc: 'Transformar stock no significa perder su origen: cada kilo de carne conserva su relación con la tropa o remito inicial.' },
                        { num: '06', title: 'Mostrar a cada persona lo necesario', desc: 'La profundidad del sistema no debe convertirse automáticamente en complejidad o sobrecarga visual en la pantalla del operador.' }
                    ].map((principle) => (
                        <div key={principle.num} className="glass-card" style={{
                            padding: 'var(--space-4)',
                            borderRadius: '20px',
                            border: '1.5px solid var(--border-inactive)',
                            backgroundColor: 'var(--surface-color)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '10px',
                                right: '16px',
                                fontSize: '2.5rem',
                                fontWeight: 'var(--fw-black)',
                                opacity: 0.1,
                                fontFamily: 'var(--font-heading)'
                            }}>
                                {principle.num}
                            </div>
                            <div style={{ marginBottom: 'var(--space-2)' }}>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '4px 8px', 
                                    borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.05em', 
                                    fontWeight: 'var(--fw-bold)',
                                    display: 'inline-block'
                                }}>
                                    Principio {principle.num}
                                </span>
                            </div>
                            <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', margin: '0 0 8px', color: 'var(--text-color)' }}>
                                {principle.title}
                            </p>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                                {principle.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </ProjectSection>

            {/* ════════════════════════════════
                GRUPO 5: Validación y Mi Aporte
            ════════════════════════════════ */}
            <ProjectGroupLabel label="5. Estado, Validación y Aporte" id="despiece-impacto" />

            <ProjectSection
                icon="🚀"
                title="Estado de Implementación y Honestidad Metodológica"
                text="Despiece fue implementado dentro de Smartock como parte de la experiencia de inventario. El flujo permite representar una operación que un modelo genérico de stock no podía resolver correctamente."
            >
                {/* Alerta de Honestidad de Diseño */}
                <div style={{
                    padding: 'var(--space-4) var(--space-6)',
                    borderRadius: 'var(--radius-card)',
                    backgroundColor: 'var(--surface-color)',
                    border: '1.5px solid var(--border-inactive)',
                    borderLeft: '4px solid var(--accent-primary)',
                    borderLeftWidth: '4px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
                }}>
                    <div style={{ marginBottom: 'var(--space-2)' }}>
                        <span style={{ 
                            fontSize: '0.65rem', 
                            padding: '4px 8px', 
                            borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                            textTransform: 'uppercase', 
                            letterSpacing: '0.05em', 
                            fontWeight: 'var(--fw-bold)',
                            display: 'inline-block'
                        }}>
                            Transparencia Metodológica
                        </span>
                    </div>
                    <p style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-2)', color: 'var(--text-color)' }}>
                        ⚠️ Implementado no significa automáticamente validado
                    </p>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.6, opacity: 0.9, margin: 0 }}>
                        La implementación demuestra que el modelo pudo integrarse técnicamente al producto con éxito. Sin embargo, el siguiente nivel de evidencia proviene del uso real en campo (comprensión del flujo, tasa de errores de pesaje, tiempo de carga, uso de borradores). Hasta contar con esa métrica consolidada, no corresponde atribuir mejoras cuantitativas prematuras al diseño.
                    </p>
                </div>

                {/* Mi Aporte — 3 Pilares Estratégicos */}
                <div style={{ marginTop: 'var(--space-16)' }}>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 'var(--fw-black)', marginBottom: 'var(--space-6)', color: 'var(--text-color)' }}>
                        Mi aporte integral como Product Designer
                    </h4>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 'var(--space-6)'
                    }}>
                        {[
                            {
                                pilar: 'Descubrimiento & Dominio',
                                icon: '🔍',
                                tag: 'Pilar 01',
                                items: [
                                    'Comprender y descomponer la operación física real en carnicerías.',
                                    'Identificar incertidumbres y límites de conocimiento del negocio.',
                                    'Modelar la convergencia operativa de tropas e ingresos directos.'
                                ]
                            },
                            {
                                pilar: 'Lógica de Producto & Arquitectura',
                                icon: '🏛️',
                                tag: 'Pilar 02',
                                items: [
                                    'Reestructurar la arquitectura de información dentro de Inventario.',
                                    'Definir estados del sistema (Pendiente, Borrador, Confirmado).',
                                    'Desacoplar recetas teóricas del pesaje real en balanza.'
                                ]
                            },
                            {
                                pilar: 'Trazabilidad & Delivery Técnico',
                                icon: '🚀',
                                tag: 'Pilar 03',
                                items: [
                                    'Preservar el linaje de origen de cada corte y dimensiones de costo.',
                                    'Separar necesidades operativas de la vista administrativa.',
                                    'Trabajar codo a codo con 2 desarrolladores hasta producción.'
                                ]
                            }
                        ].map((col, idx) => (
                            <div key={idx} className="glass-card" style={{
                                padding: 'var(--space-6)',
                                borderRadius: '20px',
                                border: '1.5px solid var(--border-inactive)',
                                backgroundColor: 'var(--surface-color)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--space-4)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
                                        {col.tag}
                                    </span>
                                    <span style={{ fontSize: '1.25rem' }}>{col.icon}</span>
                                </div>
                                <h5 style={{ fontSize: '1.1rem', fontWeight: 'var(--fw-bold)', margin: 0, color: 'var(--text-color)' }}>
                                    {col.pilar}
                                </h5>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                                    {col.items.map((it, itemIdx) => (
                                        <div key={itemIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                                            <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '0.95rem', lineHeight: 1.2 }}>•</span>
                                            <span style={{ opacity: 0.9 }}>{it}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ProjectSection>

            {/* Resumen Final / Aprendizaje */}
            <ProjectSummary
                title="La complejidad del negocio no debe ser complejidad de interfaz"
                content={
                    <>
                        Diseñar Despiece no consistió en simplificar la operación eliminando información crítica. Consistió en <strong>entender el dominio lo suficiente como para que el software pudiera absorber esa complejidad</strong>, liberando a quien realiza la tarea física de lidiar con abstracciones técnicas o restricciones artificiales.
                    </>
                }
            />

            {/* Switcher Banner de vuelta al caso general */}
            <div className="container" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-4)' }}>
                <div 
                    onClick={onSwitchToMain}
                    className="glass-card btn-elegant"
                    style={{
                        padding: 'var(--space-8)',
                        borderRadius: 'var(--radius-card)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 'var(--space-4)',
                        border: '1.5px solid var(--accent-primary)',
                        backgroundColor: 'var(--surface-color)',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.06)'
                    }}
                >
                    <div>
                        <div style={{ marginBottom: 'var(--space-1)' }}>
                            <span style={{ 
                                fontSize: '0.65rem', 
                                padding: '4px 8px', 
                                borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)', color: 'var(--accent-primary)', border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)', 
                                textTransform: 'uppercase', 
                                letterSpacing: '0.05em', 
                                fontWeight: 'var(--fw-bold)',
                                display: 'inline-block'
                            }}>
                                Vista General
                            </span>
                        </div>
                        <h4 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: 'var(--fw-black)', margin: 0, color: 'var(--text-color)' }}>
                            ← Ver el Rediseño General de Smartock (Dashboard, POS, White-Label)
                        </h4>
                    </div>
                    <div style={{
                        padding: '10px 24px',
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: 'var(--accent-primary)',
                        color: '#fff',
                        fontWeight: 'var(--fw-bold)',
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        Volver a General
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SmartockDespieceSection;




