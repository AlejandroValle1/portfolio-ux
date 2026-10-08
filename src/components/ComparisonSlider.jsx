import React from 'react';
import { motion } from 'framer-motion';

const ComparisonSlider = ({
    itemOne,
    itemTwo,
    altOne = "Versión anterior (Wireframe / Antes)",
    altTwo = "Versión actualizada (Diseño final / Después)",
    labelBefore = "Antes",
    labelAfter = "Después",
    caption,
    description,
    mobileFrame = false,
    desktopFrame = false
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
            }}
        >
            {/* Contenedor comparativo editorial */}
            <div
                className="before-after-container"
                style={{
                    width: '100%',
                    overflow: 'hidden',
                    borderRadius: '20px',
                    backgroundColor: 'var(--surface-color)',
                    border: '1px solid var(--border-inactive)',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
                    display: 'grid',
                    alignItems: 'stretch'
                }}
            >
                {/* Panel 1: ANTES */}
                <div
                    className="before-after-panel before-panel"
                    style={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.02)',
                        padding: '24px 16px',
                        minHeight: '340px'
                    }}
                >
                    {/* Badge editorial superior izquierdo */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            background: 'rgba(0, 0, 0, 0.55)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            color: '#ffffff',
                            padding: '5px 12px',
                            borderRadius: '999px',
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            zIndex: 2,
                            pointerEvents: 'none',
                            lineHeight: 1
                        }}
                    >
                        {labelBefore}
                    </div>

                    <img
                        src={itemOne}
                        alt={altOne}
                        loading="lazy"
                        style={{
                            width: mobileFrame ? 'auto' : '100%',
                            maxWidth: mobileFrame ? '240px' : '100%',
                            height: 'auto',
                            maxHeight: mobileFrame ? '420px' : '440px',
                            objectFit: 'contain',
                            display: 'block',
                            borderRadius: mobileFrame ? '28px' : (desktopFrame ? '12px' : '0'),
                            border: mobileFrame ? '10px solid #111111' : (desktopFrame ? '12px solid #222222' : 'none'),
                            boxShadow: mobileFrame || desktopFrame ? '0 16px 36px rgba(0, 0, 0, 0.22)' : 'none'
                        }}
                    />
                </div>

                {/* Panel 2: DESPUÉS */}
                <div
                    className="before-after-panel after-panel"
                    style={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.04)',
                        padding: '24px 16px',
                        minHeight: '340px'
                    }}
                >
                    {/* Badge editorial superior izquierdo (mismo peso y estilo) */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            background: 'rgba(0, 0, 0, 0.55)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            color: '#ffffff',
                            padding: '5px 12px',
                            borderRadius: '999px',
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            zIndex: 2,
                            pointerEvents: 'none',
                            lineHeight: 1
                        }}
                    >
                        {labelAfter}
                    </div>

                    <img
                        src={itemTwo}
                        alt={altTwo}
                        loading="lazy"
                        style={{
                            width: mobileFrame ? 'auto' : '100%',
                            maxWidth: mobileFrame ? '240px' : '100%',
                            height: 'auto',
                            maxHeight: mobileFrame ? '420px' : '440px',
                            objectFit: 'contain',
                            display: 'block',
                            borderRadius: mobileFrame ? '28px' : (desktopFrame ? '12px' : '0'),
                            border: mobileFrame ? '10px solid #111111' : (desktopFrame ? '12px solid #222222' : 'none'),
                            boxShadow: mobileFrame || desktopFrame ? '0 16px 36px rgba(0, 0, 0, 0.22)' : 'none'
                        }}
                    />
                </div>
            </div>

            {/* Texto de contexto opcional */}
            {(caption || description) && (
                <div
                    style={{
                        padding: '8px 4px 0',
                        fontSize: '0.88rem',
                        lineHeight: 1.55,
                        color: 'var(--text-color)',
                        opacity: 0.85
                    }}
                >
                    {caption && (
                        <div style={{ fontWeight: 'var(--fw-bold)', marginBottom: '4px', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.06em', color: 'var(--accent-primary)' }}>
                            {caption}
                        </div>
                    )}
                    {description && (
                        <div>{description}</div>
                    )}
                </div>
            )}
        </motion.div>
    );
};

export default ComparisonSlider;
