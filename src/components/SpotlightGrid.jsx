import React, { createRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';
import { useScrollSpotlight } from '../hooks/useScrollSpotlight';

const defaultRenderItem = (item) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {item.teoria && (
            <div style={{ marginBottom: '4px' }}>
                <span style={{ 
                    fontSize: '0.65rem', 
                    padding: '4px 8px', 
                    borderRadius: 'var(--radius-pill)', 
                    background: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
                    color: 'var(--accent-primary)',
                    border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                    fontWeight: 'var(--fw-bold)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    {item.teoria}
                </span>
            </div>
        )}
        <h4 style={{ fontSize: '1.05rem', fontWeight: 'var(--fw-bold)', margin: 0, color: 'var(--text-color)' }}>
            {item.label}
        </h4>
        <p style={{ fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.85, margin: 0 }}>
            {item.desc || item.text}
        </p>
    </div>
);

const SpotlightGrid = ({ items, renderItem = defaultRenderItem, columns = 'repeat(auto-fit, minmax(260px, 1fr))', showCelestial = false }) => {
    const { isLowEnd, isMobile } = usePerformance();
    const isLowPerf = isLowEnd || isMobile;
    
    const refs = useMemo(() => items.map(() => createRef()), [items]);
    
    const activeIndex = useScrollSpotlight(refs, isLowPerf);

    return (
        <motion.div 
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
            initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}
            style={{
                display: 'grid',
                gridTemplateColumns: columns,
                gap: 'var(--space-4)',
                marginTop: 'var(--space-6)'
            }}
        >
            {items.map((item, i) => {
                const isActive = activeIndex === i;
                const dynamicStyle = isLowPerf && activeIndex !== null ? {
                    borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-inactive)',
                    opacity: isActive ? 1 : 0.4,
                    transform: 'none'
                } : {};

                return (
                    <motion.div 
                        key={i} 
                        ref={refs[i]}
                        whileHover={!isLowPerf ? { y: -4, scale: 1.01, borderColor: 'var(--accent-primary)' } : {}} 
                        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } } }} 
                        className={`glass-card ${showCelestial ? 'celestial-card' : ''}`} 
                        style={{
                            padding: 'var(--space-4)',
                            borderRadius: '20px',
                            transition: 'all 0.4s ease',
                            ...dynamicStyle
                        }}
                    >
                        {renderItem(item, i, isActive)}
                    </motion.div>
                );
            })}
        </motion.div>
    );
};

export default SpotlightGrid;
