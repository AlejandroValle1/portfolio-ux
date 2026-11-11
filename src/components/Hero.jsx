import React, { useState, useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { usePerformance } from '../context/PerformanceContext';
import { useVisitor } from '../context/VisitorContext';

const CHAT_INTENTS = [
    {
        id: 'job',
        icon: '🏢',
        label: 'Busco sumar a alguien al equipo',
        role: 'Reclutador / Oportunidad',
        reply: '¡Excelente! Prioricé en mis proyectos la arquitectura de información, sistemas de diseño con tokens y la colaboración técnica con ingeniería.',
    },
    {
        id: 'freelance',
        icon: '💼',
        label: 'Tengo un proyecto o producto en mente',
        role: 'Cliente / Nuevo Proyecto',
        reply: '¡Buenísimo! Te voy a mostrar cómo desarrollo productos de punta a punta, desde requerimientos de negocio hasta interfaces listas para producción.',
    },
    {
        id: 'explore',
        icon: '🚀',
        label: 'Solo quiero explorar libremente',
        role: 'Exploración abierta',
        reply: '¡Genial! Podés recorrer libremente los casos de estudio, mis decisiones de diseño y metodología de trabajo.',
    }
];

const Hero = () => {
    const { isMobile, prefersReducedMotion } = usePerformance();
    const {
        name,
        intent,
        isChatUnlocked,
        setName,
        setIntent,
        unlockChat,
        resetVisitor
    } = useVisitor();

    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(true);
    const [chatStep, setChatStep] = useState(1); // 1 = nombre, 2 = propósito, 3 = finalizado
    const [inputVal, setInputVal] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStep, setLoadingStep] = useState(0);
    const chatBodyRef = useRef(null);
    const inputRef = useRef(null);

    // Efecto para pasos del loader / onboarding
    useEffect(() => {
        if (!isLoading) return;
        const totalSteps = 4;
        const interval = setInterval(() => {
            setLoadingStep((prev) => {
                if (prev < totalSteps - 1) {
                    return prev + 1;
                } else {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsLoading(false);
                        unlockChat();
                        setTimeout(() => {
                            const el = document.getElementById('projects');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                    }, 500);
                    return prev;
                }
            });
        }, 850);

        return () => clearInterval(interval);
    }, [isLoading, unlockChat]);

    // Asegurar que la ventana esté en el tope si no está desbloqueado
    useEffect(() => {
        if (!isChatUnlocked) {
            window.scrollTo(0, 0);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isChatUnlocked]);

    // Auto-scroll interno del contenedor del chat (SIN mover el scroll de la ventana)
    const scrollToBottom = () => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTo({
                top: chatBodyRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatMessages, isTyping]);

    // Secuencia de bienvenida inicial directamente en el Chat UI
    useEffect(() => {
        if (chatMessages.length === 0) {
            const timer1 = setTimeout(() => {
                setChatMessages([
                    {
                        id: 'msg-1',
                        sender: 'ale',
                        text: '¡Hola! 👋 Te doy la bienvenida a mi portfolio. Soy Alejandro Valle, diseñador UX/UI.'
                    }
                ]);

                const timer2 = setTimeout(() => {
                    setChatMessages((prev) => [
                        ...prev,
                        {
                            id: 'msg-2',
                            sender: 'ale',
                            text: 'Diseño productos digitales donde cada flujo tiene una intención y cada pantalla explica su función sin manuales de usuario.'
                        }
                    ]);

                    const timer3 = setTimeout(() => {
                        setChatMessages((prev) => [
                            ...prev,
                            {
                                id: 'msg-3',
                                sender: 'ale',
                                text: 'Antes de mostrarte mis casos de estudio, ¿cómo te llamás? (Podés omitirlo si preferís).'
                            }
                        ]);
                        setIsTyping(false);
                        if (!isMobile) {
                            setTimeout(() => inputRef.current?.focus(), 200);
                        }
                    }, 800);

                    return () => clearTimeout(timer3);
                }, 800);

                return () => clearTimeout(timer2);
            }, 400);

            return () => clearTimeout(timer1);
        }
    }, [chatMessages.length, isMobile]);

    // Enviar nombre
    const handleSendName = (e) => {
        e?.preventDefault();
        const clean = inputVal.trim();
        setName(clean);
        setInputVal('');

        setChatMessages((prev) => [
            ...prev,
            {
                id: `user-${Date.now()}`,
                sender: 'user',
                text: clean ? `Soy ${clean}` : 'Prefiero omitir mi nombre'
            }
        ]);

        setChatStep(2);
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setChatMessages((prev) => [
                ...prev,
                {
                    id: `ale-${Date.now()}`,
                    sender: 'ale',
                    text: clean
                        ? `¡Un gusto, ${clean}! Para mostrarte los proyectos con el enfoque que más te sirva, ¿cuál es tu objetivo hoy?`
                        : '¡Perfecto! Para mostrarte los proyectos con el enfoque que más te sirva, ¿cuál es tu objetivo hoy?',
                    showOptions: true
                }
            ]);
        }, 700);
    };

    // Omitir nombre pero continuar en el chat para elegir propósito
    const handleSkipName = () => {
        setName('');
        setChatMessages((prev) => [
            ...prev,
            {
                id: `user-${Date.now()}`,
                sender: 'user',
                text: 'Prefiero omitir mi nombre'
            }
        ]);

        setChatStep(2);
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setChatMessages((prev) => [
                ...prev,
                {
                    id: `ale-${Date.now()}`,
                    sender: 'ale',
                    text: '¡Sin problema! Para orientar los proyectos a lo que buscás, ¿cuál es tu objetivo hoy?',
                    showOptions: true
                }
            ]);
        }, 650);
    };

    // Seleccionar intención: desbloquea el scroll y navega a proyectos
    const handleSelectOption = (opt) => {
        setIntent(opt.id, false);
        setChatStep(3);

        setChatMessages((prev) => [
            ...prev,
            {
                id: `user-${Date.now()}`,
                sender: 'user',
                text: `${opt.icon} ${opt.label}`
            }
        ]);

        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setChatMessages((prev) => [
                ...prev,
                {
                    id: `ale-${Date.now()}`,
                    sender: 'ale',
                    text: `${opt.reply} Te invito a recorrer los proyectos a continuación.`,
                    isConclusion: true
                }
            ]);

            // En lugar de desbloquear directo, damos tiempo para leer la respuesta de Ale antes de activar el onboarding loader
            setTimeout(() => {
                setLoadingStep(0);
                setIsLoading(true);
            }, 2600);
        }, 700);
    };

    // Omitir todo: desbloquea scroll y salta directo a proyectos
    const handleSkipAll = () => {
        unlockChat();
        setTimeout(() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
    };

    // Reiniciar chat
    const handleRestartChat = () => {
        resetVisitor();
        setChatStep(1);
        setInputVal('');
        setIsTyping(true);
        setChatMessages([]);
    };

    const scrollToProjects = () => {
        unlockChat();
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const getTransformedHeroText = () => {
        const clean = (name || '').trim();
        if (intent === 'job') {
            return clean
                ? `${clean}, pienso el diseño como un puente entre producto e ingeniería. Como tu foco hoy es sumar diseño al equipo, te preparé un recorrido centrado en cómo resuelvo la arquitectura de sistemas, diseño con tokens atómicos y facilito la vida de los desarrolladores en el hand-off.`
                : 'Pienso el diseño como un puente entre producto e ingeniería. Como tu foco hoy es sumar diseño al equipo, te preparé un recorrido centrado en cómo resuelvo la arquitectura de sistemas, diseño con tokens atómicos y facilito la vida de los desarrolladores en el hand-off.';
        }
        if (intent === 'freelance') {
            return clean
                ? `${clean}, me enfoco en que cada pantalla y cada flujo responda a un objetivo de negocio concreto. Te voy a mostrar cómo trabajo productos de punta a punta: desde entender el problema comercial hasta dejar una interfaz clara, viable y lista para vender.`
                : 'Me enfoco en que cada pantalla y cada flujo responda a un objetivo de negocio concreto. Te voy a mostrar cómo trabajo productos de punta a punta: desde entender el problema comercial hasta dejar una interfaz clara, viable y lista para vender.';
        }
        return clean
            ? `${clean}, te invito a recorrer mi proceso de trabajo con total transparencia: los desafíos reales con los que me encontré, los caminos que descarté y el criterio con el que tomé cada decisión de diseño.`
            : 'Te invito a recorrer mi proceso de trabajo con total transparencia: los desafíos reales con los que me encontré, los caminos que descarté y el criterio con el que tomé cada decisión de diseño.';
    };

    return (
        <section
            style={{
                minHeight: !isChatUnlocked ? '100vh' : (isMobile ? 'auto' : '100vh'),
                paddingTop: !isChatUnlocked ? (isMobile ? '16px' : '24px') : (isMobile ? '80px' : '150px'),
                paddingBottom: !isChatUnlocked ? (isMobile ? '16px' : '24px') : (isMobile ? 'var(--space-12)' : 'var(--space-16)'),
                position: 'relative',
                overflow: 'hidden',
                backgroundImage: 'var(--main-gradient)',
                backgroundSize: 'cover',
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingLeft: isMobile ? '16px' : '24px',
                paddingRight: isMobile ? '16px' : '24px',
                boxSizing: 'border-box'
            }}
        >
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        key="onboarding-loader-view"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 9999,
                            backgroundColor: 'var(--bg-color)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '24px',
                            textAlign: 'center'
                        }}
                    >
                        {/* Indicador superior sutil */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{
                                fontSize: '0.78rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 'var(--fw-bold)',
                                color: 'var(--accent-primary)',
                                marginBottom: '24px'
                            }}
                        >
                            Onboarding & Personalización
                        </motion.div>

                        {/* Barra de progreso visual con estilo editorial */}
                        <div style={{
                            width: isMobile ? '260px' : '360px',
                            height: '6px',
                            backgroundColor: 'var(--border-inactive)',
                            borderRadius: 'var(--radius-pill)',
                            overflow: 'hidden',
                            marginBottom: '32px',
                            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)'
                        }}>
                            <motion.div
                                animate={{ width: `${((loadingStep + 1) / 4) * 100}%` }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                    height: '100%',
                                    backgroundColor: 'var(--accent-primary)',
                                    borderRadius: 'var(--radius-pill)',
                                    boxShadow: '0 0 12px var(--accent-glow)'
                                }}
                            />
                        </div>

                        {/* Mensaje dinámico según el paso */}
                        <div style={{ minHeight: '90px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={loadingStep}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.28 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '12px'
                                    }}
                                >
                                    <span style={{ fontSize: '2.2rem' }}>
                                        {['⚙️', '🎯', '✨', '🚀'][loadingStep]}
                                    </span>
                                    <h2 style={{
                                        fontSize: isMobile ? '1.15rem' : '1.35rem',
                                        fontWeight: 'var(--fw-black)',
                                        letterSpacing: '-0.02em',
                                        color: 'var(--text-color)',
                                        margin: 0
                                    }}>
                                        {[
                                            'Configurando tu perfil de visita...',
                                            'Priorizando casos y decisiones técnicas...',
                                            'Generando arquitectura de información...',
                                            '¡Todo listo! Iniciando recorrido...'
                                        ][loadingStep]}
                                    </h2>
                                    <p style={{
                                        fontSize: '0.85rem',
                                        opacity: 0.7,
                                        margin: 0,
                                        maxWidth: '420px',
                                        fontWeight: 'var(--fw-medium)'
                                    }}>
                                        {[
                                            'Adaptando la perspectiva a tus objetivos',
                                            'Ordenando proyectos y métricas clave',
                                            'Sincronizando vistas de scrollytelling',
                                            'Accediendo al portafolio adaptativo'
                                        ][loadingStep]}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Puntos de estado */}
                        <div style={{ display: 'flex', gap: '8px', marginTop: '36px' }}>
                            {[0, 1, 2, 3].map((stepIdx) => (
                                <div
                                    key={stepIdx}
                                    style={{
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        backgroundColor: stepIdx <= loadingStep ? 'var(--accent-primary)' : 'var(--border-inactive)',
                                        transition: 'background-color 0.3s ease',
                                        transform: stepIdx === loadingStep ? 'scale(1.25)' : 'scale(1)'
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>
                ) : !isChatUnlocked ? (
                    <motion.div
                        key="onboarding-chat-view"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96, y: -20 }}
                        transition={{ duration: 0.4 }}
                        style={{
                            width: '100%',
                            maxWidth: '1040px',
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '14px'
                        }}
                    >
                {/* ══════════════════════════════════════════════════════════════
                    CHAT CONVERSACIONAL UI (ENFOCADO & CENTRADO EN PANTALLA)
                   ══════════════════════════════════════════════════════════════ */}
                <div
                    className="glass-card"
                    style={{
                        width: '100%',
                        borderRadius: '26px',
                        backgroundColor: 'var(--surface-color)',
                        border: '1.5px solid var(--border-inactive)',
                        backdropFilter: 'blur(24px)',
                        WebkitBackdropFilter: 'blur(24px)',
                        boxShadow: '0 25px 60px rgba(0,0,0,0.14)',
                        display: 'flex',
                        flexDirection: 'column',
                        height: isMobile ? '78vh' : 'min(560px, 72vh)',
                        overflow: 'hidden'
                    }}
                >
                    {/* Cabecera del Chat con Avatar, Nombre y Estado En Línea */}
                    <div style={{
                        padding: isMobile ? '12px 16px' : '14px 22px',
                        borderBottom: '1.5px solid var(--border-inactive)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: 'var(--chat-header-bg)',
                        width: '100%'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ position: 'relative', width: isMobile ? '38px' : '44px', height: isMobile ? '38px' : '44px' }}>
                                <img
                                    src="/ale-valle-selfie.webp"
                                    alt="Alejandro Valle"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        border: '2px solid var(--accent-primary)',
                                        boxShadow: '0 4px 12px var(--accent-glow)'
                                    }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    bottom: '1px',
                                    right: '1px',
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--status-online)',
                                    border: '2px solid var(--online-border)'
                                }} />
                            </div>

                            <div>
                                <div style={{
                                    fontSize: isMobile ? '0.94rem' : '1.05rem',
                                    fontWeight: 'var(--fw-black)',
                                    letterSpacing: '-0.01em',
                                    lineHeight: 1.1,
                                    color: 'var(--text-color)'
                                }}>
                                    Alejandro Valle {name.trim() ? `· Hola, ${name.trim()}` : ''}
                                </div>
                                <div style={{
                                    fontSize: isMobile ? '0.72rem' : '0.78rem',
                                    color: 'var(--status-online)',
                                    fontWeight: 'var(--fw-medium)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    marginTop: '2px'
                                }}>
                                    En línea · Diseñador UX/UI
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button
                                type="button"
                                onClick={handleRestartChat}
                                title="Reiniciar conversación"
                                style={{
                                    background: 'var(--control-bg)',
                                    border: '1px solid var(--border-inactive)',
                                    color: 'var(--text-color)',
                                    opacity: 0.75,
                                    fontSize: '0.78rem',
                                    fontWeight: 'var(--fw-medium)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    padding: '5px 12px',
                                    borderRadius: 'var(--radius-pill)',
                                    fontFamily: 'inherit',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.opacity = '1';
                                    e.currentTarget.style.borderColor = 'var(--accent-primary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.opacity = '0.75';
                                    e.currentTarget.style.borderColor = 'var(--border-inactive)';
                                }}
                            >
                                ↺ Reiniciar
                            </button>
                        </div>
                    </div>

                    {/* Contenedor de Mensajes con Scroll Interno Controlado */}
                    <div
                        ref={chatBodyRef}
                        style={{
                            flex: 1,
                            overflowY: 'auto',
                            padding: isMobile ? '16px' : '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            width: '100%'
                        }}
                    >
                        {chatMessages.map((msg) => {
                            const isAle = msg.sender === 'ale';

                            return (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.25 }}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: isAle ? 'flex-start' : 'flex-end',
                                        width: '100%'
                                    }}
                                >
                                    <div style={{
                                        maxWidth: isMobile ? '92%' : '82%',
                                        padding: isMobile ? '11px 15px' : '13px 18px',
                                        borderRadius: isAle ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                                        backgroundColor: isAle
                                            ? 'rgba(255, 255, 255, 0.08)'
                                            : 'var(--accent-primary)',
                                        color: isAle ? 'var(--text-color)' : 'var(--accent-contrast)',
                                        fontSize: isMobile ? '0.92rem' : '1.02rem',
                                        lineHeight: 1.5,
                                        border: isAle ? '1px solid var(--border-inactive)' : 'none',
                                        boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
                                        wordBreak: 'break-word'
                                    }}>
                                        {msg.text}
                                    </div>

                                    {/* Quick Replies dentro del chat */}
                                    {msg.showOptions && chatStep === 2 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.15 }}
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '8px',
                                                marginTop: '10px',
                                                width: '100%',
                                                maxWidth: isMobile ? '100%' : '88%'
                                            }}
                                        >
                                            {CHAT_INTENTS.map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    onClick={() => handleSelectOption(opt)}
                                                    style={{
                                                        width: '100%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '12px',
                                                        padding: isMobile ? '11px 14px' : '13px 18px',
                                                        borderRadius: '14px',
                                                        border: '1.5px solid var(--accent-primary)',
                                                        backgroundColor: 'color-mix(in srgb, var(--accent-primary) 10%, var(--surface-color))',
                                                        color: 'var(--text-color)',
                                                        fontSize: isMobile ? '0.85rem' : '0.94rem',
                                                        fontWeight: 'var(--fw-bold)',
                                                        textAlign: 'left',
                                                        cursor: 'pointer',
                                                        fontFamily: 'inherit',
                                                        transition: 'all 0.2s ease',
                                                        boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.backgroundColor = 'var(--accent-primary)';
                                                        e.currentTarget.style.color = 'var(--accent-contrast)';
                                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--accent-primary) 10%, var(--surface-color))';
                                                        e.currentTarget.style.color = 'var(--text-color)';
                                                        e.currentTarget.style.transform = 'translateY(0)';
                                                    }}
                                                >
                                                    <span style={{ fontSize: isMobile ? '1.2rem' : '1.35rem' }}>{opt.icon}</span>
                                                    <span style={{ flex: 1, lineHeight: 1.3 }}>{opt.label}</span>
                                                    <span style={{ opacity: 0.8, fontSize: '1rem' }}>→</span>
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}

                                    {/* Botón CTA al finalizar el chat */}
                                    {msg.isConclusion && (
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.25 }}
                                            type="button"
                                            onClick={scrollToProjects}
                                            className="btn-elegant"
                                            style={{
                                                marginTop: '10px',
                                                padding: isMobile ? '11px 22px' : '13px 28px',
                                                borderRadius: 'var(--radius-pill)',
                                                backgroundColor: 'var(--accent-primary)',
                                                color: 'var(--accent-contrast)',
                                                border: '1.5px solid var(--accent-primary)',
                                                fontSize: isMobile ? '0.86rem' : '0.94rem',
                                                fontWeight: 'var(--fw-bold)',
                                                letterSpacing: '0.04em',
                                                textTransform: 'uppercase',
                                                cursor: 'pointer',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                boxShadow: '0 8px 25px var(--accent-glow)'
                                            }}
                                        >
                                            Ver proyectos en scrollytelling ↓
                                        </motion.button>
                                    )}
                                </motion.div>
                            );
                        })}

                        {/* Indicador de "Escribiendo..." */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    padding: '8px 14px',
                                    borderRadius: '18px 18px 18px 4px',
                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                    border: '1px solid var(--border-inactive)',
                                    width: 'fit-content'
                                }}
                            >
                                {[0, 1, 2].map((i) => (
                                    <motion.span
                                        key={i}
                                        animate={{ y: [0, -4, 0] }}
                                        transition={{
                                            duration: 0.6,
                                            repeat: Infinity,
                                            delay: i * 0.15
                                        }}
                                        style={{
                                            width: '6px',
                                            height: '6px',
                                            borderRadius: '50%',
                                            backgroundColor: 'var(--accent-primary)',
                                            display: 'inline-block'
                                        }}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </div>

                    {/* Barra de Entrada de Nombre / Control */}
                    <div style={{
                        padding: isMobile ? '11px 14px' : '13px 20px',
                        borderTop: '1.5px solid var(--border-inactive)',
                        backgroundColor: 'var(--control-bg-subtle)',
                        width: '100%'
                    }}>
                        {chatStep === 1 ? (
                            <form
                                onSubmit={handleSendName}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    width: '100%'
                                }}
                            >
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputVal}
                                    onChange={(e) => setInputVal(e.target.value)}
                                    placeholder="Escribí tu nombre..."
                                    maxLength={30}
                                    aria-label="Escribí tu nombre"
                                    style={{
                                        flex: 1,
                                        padding: isMobile ? '10px 14px' : '12px 18px',
                                        fontSize: isMobile ? '0.9rem' : '0.98rem',
                                        fontFamily: 'inherit',
                                        color: 'var(--text-color)',
                                        backgroundColor: 'var(--chat-input-bg)',
                                        border: '1.5px solid var(--border-inactive)',
                                        borderRadius: 'var(--radius-pill)',
                                        outline: 'none',
                                        transition: 'border-color 0.2s, box-shadow 0.2s'
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = 'var(--accent-primary)';
                                        e.target.style.boxShadow = '0 0 14px var(--accent-glow)';
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.borderColor = 'var(--border-inactive)';
                                        e.target.style.boxShadow = 'none';
                                    }}
                                />

                                <button
                                    type="submit"
                                    aria-label="Enviar mensaje"
                                    title="Enviar"
                                    style={{
                                        width: isMobile ? '40px' : '44px',
                                        height: isMobile ? '40px' : '44px',
                                        padding: 0,
                                        margin: 0,
                                        lineHeight: 0,
                                        borderRadius: '50%',
                                        backgroundColor: inputVal.trim() ? 'var(--accent-primary)' : 'var(--control-bg)',
                                        color: inputVal.trim() ? 'var(--accent-contrast)' : 'var(--text-color)',
                                        border: 'none',
                                        cursor: inputVal.trim() ? 'pointer' : 'default',
                                        display: 'grid',
                                        placeItems: 'center',
                                        flexShrink: 0,
                                        boxShadow: inputVal.trim() ? '0 4px 14px var(--accent-glow)' : 'none',
                                        transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                                        transform: inputVal.trim() ? 'scale(1)' : 'scale(0.95)',
                                        opacity: inputVal.trim() ? 1 : 0.55
                                    }}
                                    onMouseEnter={(e) => {
                                        if (inputVal.trim()) {
                                            e.currentTarget.style.transform = 'scale(1.08)';
                                            e.currentTarget.style.boxShadow = '0 6px 18px var(--accent-glow)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (inputVal.trim()) {
                                            e.currentTarget.style.transform = 'scale(1)';
                                            e.currentTarget.style.boxShadow = '0 4px 14px var(--accent-glow)';
                                        }
                                    }}
                                >
                                    <svg
                                        width={isMobile ? "17" : "19"}
                                        height={isMobile ? "17" : "19"}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        style={{
                                            display: 'block',
                                            transform: 'translate(-1.5px, 1.5px)'
                                        }}
                                    >
                                        <line x1="22" y1="2" x2="11" y2="13"></line>
                                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                    </svg>
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSkipName}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-color)',
                                        opacity: 0.65,
                                        fontSize: isMobile ? '0.78rem' : '0.84rem',
                                        cursor: 'pointer',
                                        textDecoration: 'underline',
                                        whiteSpace: 'nowrap',
                                        padding: '4px 6px'
                                    }}
                                >
                                    Omitir
                                </button>
                            </form>
                        ) : (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                fontSize: isMobile ? '0.78rem' : '0.86rem',
                                opacity: 0.85,
                                padding: '3px 6px',
                                width: '100%'
                            }}>
                                <span>
                                    {chatStep === 2
                                        ? 'Elegí una opción arriba para personalizar tu recorrido...'
                                        : (intent ? `Recorrido activo: ${CHAT_INTENTS.find((i) => i.id === intent)?.role || 'Personalizado'}` : 'Recorrido configurado correctamente.')}
                                </span>
                                {chatStep === 3 && (
                                    <button
                                        type="button"
                                        onClick={handleRestartChat}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--accent-primary)',
                                            fontWeight: 'var(--fw-bold)',
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                            fontSize: isMobile ? '0.78rem' : '0.86rem'
                                        }}
                                    >
                                        Cambiar selección
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Vía de escape permanente: Saltar chat y desbloquear scroll */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '2px'
                }}>
                    <button
                        type="button"
                        onClick={handleSkipAll}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-color)',
                            opacity: 0.75,
                            fontSize: isMobile ? '0.82rem' : '0.88rem',
                            fontWeight: 'var(--fw-medium)',
                            cursor: 'pointer',
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px',
                            padding: '6px 14px',
                            fontFamily: 'inherit',
                            transition: 'opacity 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.75'}
                    >
                        Saltar chat y explorar proyectos directamente ↓
                    </button>
                </div>
            </motion.div>
        ) : (
            <motion.div
                key="editorial-hero-view"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="container hero-container"
                style={{
                    width: '100%',
                    maxWidth: '1040px',
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    margin: '0 auto'
                }}
            >
                {/* Título Brutalista */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="brutalist-title"
                    style={{
                        fontSize: 'clamp(2.5rem, 9.5vw, 7rem)',
                        marginBottom: isMobile ? 'var(--space-4)' : 'var(--space-4)',
                        lineHeight: 1,
                        letterSpacing: '-0.04em'
                    }}
                >
                    DISEÑO CON <br />
                    DIRECCIÓN
                </motion.h1>

                {/* Párrafo editorial adaptado a la intención del visitante */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.7 }}
                    className="editorial-paragraph"
                    style={{
                        maxWidth: '720px',
                        fontSize: isMobile ? '1.05rem' : '1.25rem',
                        lineHeight: 1.6,
                        marginBottom: isMobile ? 'var(--space-8)' : 'var(--space-8)',
                        fontWeight: 'var(--fw-medium)',
                        opacity: 0.95
                    }}
                >
                    {getTransformedHeroText()}
                </motion.p>

                {/* Botones de acción centrados */}
                <motion.div
                    className="hero-cta-wrapper"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '16px',
                        width: '100%',
                        marginTop: 'var(--space-4)'
                    }}
                >
                    <motion.button
                        onClick={scrollToProjects}
                        className="btn-elegant"
                        whileTap={{ scale: 0.98 }}
                        style={{
                            padding: isMobile ? '0 24px' : '0 32px',
                            height: isMobile ? '48px' : '52px',
                            minHeight: isMobile ? '48px' : '52px',
                            fontSize: isMobile ? '0.88rem' : '0.96rem',
                            lineHeight: 1,
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--accent-contrast)',
                            border: '1.5px solid var(--accent-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            borderRadius: 'var(--radius-pill)',
                            fontWeight: 'var(--fw-bold)',
                            letterSpacing: '0.05em',
                            cursor: 'pointer',
                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
                            boxSizing: 'border-box',
                            margin: 0
                        }}
                    >
                        <span>EXPLORÁ MI TRABAJO</span>
                        <motion.span
                            animate={{ y: [-3, 3, -3] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            style={{ display: 'inline-flex', alignItems: 'center', fontSize: '1.1rem', lineHeight: 1 }}
                        >
                            ↓
                        </motion.span>
                    </motion.button>

                    <a
                        href="/CV_Alejandro_Valle.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-elegant"
                        style={{
                            padding: isMobile ? '0 24px' : '0 32px',
                            height: isMobile ? '48px' : '52px',
                            minHeight: isMobile ? '48px' : '52px',
                            fontSize: isMobile ? '0.88rem' : '0.96rem',
                            lineHeight: 1,
                            backgroundColor: 'var(--surface-color)',
                            backdropFilter: 'blur(16px)',
                            WebkitBackdropFilter: 'blur(16px)',
                            color: 'var(--text-color)',
                            border: '1.5px solid var(--border-inactive)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            borderRadius: 'var(--radius-pill)',
                            fontWeight: 'var(--fw-bold)',
                            letterSpacing: '0.05em',
                            textDecoration: 'none',
                            cursor: 'pointer',
                            boxSizing: 'border-box',
                            margin: 0
                        }}
                    >
                        <span>DESCARGAR CV</span>
                        <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>↗</span>
                    </a>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>

            {/* Gradiente de transición inferior hacia proyectos */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '60px',
                background: 'linear-gradient(to bottom, transparent, var(--bg-color))',
                pointerEvents: 'none',
                zIndex: 1
            }} />
        </section>
    );
};

export default Hero;
