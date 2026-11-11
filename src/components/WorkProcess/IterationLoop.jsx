import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

/**
 * IterationLoop — Conector en arco superior punteado con animación fluida continua.
 *
 * Movimientos dinámicos continuos:
 * - Trazo punteado que fluye de forma continua de derecha a izquierda (Validar → Diseñar).
 * - Flecha descendente (↓) sobre Diseñar con rebote rítmico continuo.
 * - Icono ↺ rotando suavemente en loop en el badge flotante.
 */
const IterationLoop = ({ isMobile, phase2Color = 'var(--wp-phase-2)' }) => {
    if (isMobile) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.3 }}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '8px 18px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: `color-mix(in srgb, ${phase2Color} 10%, var(--wp-card-bg))`,
                    border: `1px solid color-mix(in srgb, ${phase2Color} 35%, transparent)`,
                    fontSize: '0.74rem',
                    fontWeight: '800',
                    letterSpacing: '0.04em',
                    color: phase2Color,
                    width: 'fit-content',
                    margin: '8px auto 0 auto',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                }}
            >
                <motion.span
                    style={{ fontSize: '0.95rem', lineHeight: 1, display: 'inline-block' }}
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                >
                    ↺
                </motion.span>
                <span>Iteración continua: Testeo → Ajuste UI</span>
            </motion.div>
        );
    }

    // ── Desktop: Arco superior con animación continua de flujo ──
    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{
                position: 'absolute',
                top: 0,
                left: '37%', // Se alinea sobre el centro de Fase 2
                right: '12%', // Termina sobre el centro de Fase 3
                height: '44px',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                zIndex: 4,
            }}
        >
            {/* SVG del arco con animación continua de trazo dashoffset */}
            <svg
                style={{
                    position: 'absolute',
                    top: '6px',
                    left: 0,
                    width: '100%',
                    height: '38px',
                    overflow: 'visible',
                }}
                preserveAspectRatio="none"
                viewBox="0 0 100 38"
            >
                {/* Línea base sutil de fondo */}
                <path
                    d="M 96,36 L 96,14 Q 96,4 86,4 L 14,4 Q 4,4 4,14 L 4,28"
                    fill="none"
                    stroke={phase2Color}
                    strokeWidth="1.6"
                    strokeOpacity="0.2"
                />

                {/* Trazo punteado con flujo continuo de derecha a izquierda (Framer Motion) */}
                <motion.path
                    d="M 96,36 L 96,14 Q 96,4 86,4 L 14,4 Q 4,4 4,14 L 4,28"
                    fill="none"
                    stroke={phase2Color}
                    strokeWidth="1.8"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [0, 56] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
                    style={{ strokeOpacity: 0.85 }}
                />

                {/* Flecha apuntando hacia abajo (↓) sobre la Fase 2 con rebote rítmico continuo */}
                <motion.path
                    d="M 0,22 L 4,29 L 8,22"
                    fill="none"
                    stroke={phase2Color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={{ y: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                    style={{ strokeOpacity: 0.95 }}
                />
            </svg>

            {/* Badge pill flotante "Iterar" */}
            <motion.div
                whileHover={{ scale: 1.06 }}
                animate={{ y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                style={{
                    position: 'relative',
                    zIndex: 5,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 14px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'var(--wp-card-bg)',
                    border: `1.5px solid color-mix(in srgb, ${phase2Color} 50%, var(--wp-card-border))`,
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.07)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    pointerEvents: 'auto',
                    cursor: 'default',
                    marginTop: '-3px',
                }}
            >
                <motion.span
                    style={{
                        fontSize: '0.88rem',
                        lineHeight: 1,
                        color: phase2Color,
                        fontWeight: '900',
                        display: 'inline-block',
                    }}
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: 'linear' }}
                >
                    ↺
                </motion.span>
                <span
                    style={{
                        fontSize: '0.68rem',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: phase2Color,
                    }}
                >
                    Iterar
                </span>
            </motion.div>
        </motion.div>
    );
};

export default IterationLoop;
