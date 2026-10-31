import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

import { usePerformance }         from '../context/PerformanceContext';
import { workSteps }              from '../data/workSteps';
import { useWorkProcessScroll }   from '../hooks/useWorkProcessScroll';

import ProgressSVG  from './WorkProcess/ProgressSVG';
import MobileStep   from './WorkProcess/MobileStep';
import DesktopStep  from './WorkProcess/DesktopStep';
import SectionVoiceNote from './SectionVoiceNote';

/* ─── WorkProcess ────────────────────────────────────────── */
const WorkProcess = () => {
    const { isLowEnd, isMobile } = usePerformance();

    const {
        containerRef,
        cardRefs,
        stepRefs,
        svgData,
        activeIndex,
        smoothSegs,
    } = useWorkProcessScroll(isMobile, workSteps.length);

    return (
        <section
            id="process"
            className="container"
            style={{ paddingBottom: 'var(--space-24)', paddingTop: 'var(--space-12)' }}
        >
            {/* Nota de voz interactiva de Ale para Metodología */}
            <SectionVoiceNote sectionId="process" />

            <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                <motion.span
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: '0.85rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontWeight: 'var(--fw-bold)',
                        color: 'var(--accent-primary)',
                        display: 'block',
                        marginBottom: '8px'
                    }}
                >
                    Metodología & Entregables
                </motion.span>
                <motion.h2
                    className="brutalist-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize:     'clamp(2.5rem, 7vw, 5.5rem)',
                        color:        'var(--text-color)',
                        lineHeight:   1,
                        margin:       '0 0 var(--space-3) 0',
                    }}
                >
                    CÓMO TRABAJO
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15, duration: 0.7 }}
                    style={{
                        maxWidth: '620px',
                        margin: '0 auto',
                        fontSize: '1.05rem',
                        lineHeight: 1.5,
                        opacity: 0.85,
                        fontWeight: 'var(--fw-medium)'
                    }}
                >
                    De la definición estratégica a la implementación en código: qué resuelvo en cada etapa y la evidencia tangible que entrego.
                </motion.p>
            </div>

            <div ref={containerRef} style={{ position: 'relative' }}>

                {/* ── SVG progress curves (desktop only) ── */}
                {!isMobile && svgData && (
                    <ProgressSVG
                        svgData={svgData}
                        activeIndex={activeIndex}
                        smoothSegs={smoothSegs}
                        isLowEnd={isLowEnd}
                    />
                )}

                {/* ── Step rows ── */}
                {workSteps.map((step, index) => {
                    const isLeft   = index % 2 === 0;
                    const isActive = activeIndex === index;

                    if (isMobile) {
                        return (
                            <MobileStep
                                key={index}
                                step={step}
                                index={index}
                                isActive={isActive}
                                isVisited={activeIndex !== null && activeIndex >= index}
                                activeIndex={activeIndex}
                                cardRef={el => { cardRefs.current[index] = el; }}
                                stepRef={el => { stepRefs.current[index] = el; }}
                                isMobile={isMobile}
                                isLowEnd={isLowEnd}
                            />
                        );
                    }

                    return (
                        <DesktopStep
                            key={index}
                            step={step}
                            index={index}
                            isActive={isActive}
                            isLeft={isLeft}
                            isLast={index === workSteps.length - 1}
                            cardRef={el => { cardRefs.current[index] = el; }}
                            stepRef={el => { stepRefs.current[index] = el; }}
                            isMobile={isMobile}
                            isLowEnd={isLowEnd}
                        />
                    );
                })}

            </div>
        </section>
    );
};

export default WorkProcess;
