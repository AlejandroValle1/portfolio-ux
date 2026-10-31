import React, { useState, useRef, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageCircle,
    X,
    FileText,
    Briefcase,
    Code2,
    Calendar,
    Sparkles
} from 'lucide-react';
import { useVisitor } from '../context/VisitorContext';
import { usePerformance } from '../context/PerformanceContext';

const QUICK_PROMPTS = [
    {
        id: 'cv',
        icon: FileText,
        label: 'Descargar CV actualizado',
        reply: 'Podés descargar mi Curriculum Vitae completo con detalle de experiencia, formación en Telecom y certificaciones desde acá:',
        action: {
            text: 'Descargar CV (PDF) ↗',
            url: '/CV_Alejandro_Valle.pdf',
            isExternal: true
        }
    },
    {
        id: 'availability',
        icon: Briefcase,
        label: '¿Cuál es tu disponibilidad?',
        reply: 'Actualmente estoy disponible para roles Full-time remoto/híbrido como Diseñador UX/UI, y también tomo proyectos selectos de consultoría y diseño de producto punta a punta.'
    },
    {
        id: 'dev_handoff',
        icon: Code2,
        label: '¿Cómo trabajás con desarrolladores?',
        reply: 'Trabajo con tokens de diseño en Figma sincronizados con código (variables CSS, Tailwind o MUI), especificaciones de espaciado en grilla de 8px, estados completos de UI (loading, empty, error) y documentación exhaustiva para evitar fricciones en el sprint.'
    },
    {
        id: 'whatsapp',
        icon: Calendar,
        label: 'Escribirme directo por WhatsApp',
        reply: 'Si querés coordinar una videollamada de 15 minutos o hacerme una consulta directa, podés escribirme a mi WhatsApp personal:',
        action: {
            text: 'Abrir WhatsApp (+54 9 381 547 7722) ↗',
            url: 'https://wa.me/5493815477722',
            isExternal: true
        }
    }
];

const INTENT_OPTIONS = [
    { id: 'job', label: 'Reclutador', icon: '🏢' },
    { id: 'freelance', label: 'Cliente', icon: '💼' },
    { id: 'explore', label: 'Explorar', icon: '🚀' }
];

const CompanionChat = () => {
    const { name, intent, setIntent, isChatUnlocked } = useVisitor();
    const { isMobile } = usePerformance();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(() => [
        {
            id: 'welcome',
            sender: 'ale',
            text: '¡Hola! Estoy acá para resolver cualquier duda sobre mi experiencia, disponibilidad o metodología. Elegí un tema o cambiá tu perspectiva de navegación:'
        }
    ]);
    const [isThinking, setIsThinking] = useState(false);
    const chatContainerRef = useRef(null);

    // Scroll al final del chat interno
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isThinking]);

    if (!isChatUnlocked) {
        return null;
    }

    const handleSelectPrompt = (prompt) => {
        setMessages((prev) => [
            ...prev,
            {
                id: `user-${Date.now()}`,
                sender: 'user',
                text: prompt.label
            }
        ]);

        setIsThinking(true);

        setTimeout(() => {
            setIsThinking(false);
            setMessages((prev) => [
                ...prev,
                {
                    id: `ale-${Date.now()}`,
                    sender: 'ale',
                    text: prompt.reply,
                    action: prompt.action
                }
            ]);
        }, 500);
    };

    const handleSwitchIntent = (newIntent) => {
        setIntent(newIntent);
        const opt = INTENT_OPTIONS.find((o) => o.id === newIntent);
        setMessages((prev) => [
            ...prev,
            {
                id: `switch-${Date.now()}`,
                sender: 'ale',
                text: `¡Listo! Cambié la perspectiva de todo el portfolio al modo "${opt?.label}". Las secciones y proyectos ahora destacan información relevante para este perfil.`
            }
        ]);
    };

    const activeIntentLabel = INTENT_OPTIONS.find((o) => o.id === (intent || 'explore'))?.label || 'Explorar';
    const activeIntentIcon = INTENT_OPTIONS.find((o) => o.id === (intent || 'explore'))?.icon || '🚀';

    return (
        <aside
            aria-label="Asistente interactivo de Alejandro"
            style={{
                position: 'fixed',
                bottom: isMobile ? '16px' : '24px',
                right: isMobile ? '16px' : '24px',
                zIndex: 999
            }}
        >
            {/* Modal / Popover del Copiloto */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 25, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                        style={{
                            position: 'absolute',
                            bottom: '68px',
                            right: 0,
                            width: isMobile ? 'calc(100vw - 32px)' : '380px',
                            maxHeight: 'min(580px, 80vh)',
                            backgroundColor: 'var(--surface-color)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1.5px solid var(--accent-primary)',
                            borderRadius: '24px',
                            boxShadow: '0 20px 48px rgba(5, 16, 26, 0.2), 0 0 25px var(--accent-glow)',
                            display: 'flex',
                            flexDirection: 'column',
                            overflow: 'hidden'
                        }}
                    >
                        {/* Cabecera del Copiloto */}
                        <div style={{
                            padding: '14px 18px',
                            borderBottom: '1px solid var(--border-inactive)',
                            backgroundColor: 'var(--chat-header-bg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ position: 'relative' }}>
                                    <img
                                        src="/ale-valle-selfie.webp"
                                        alt="Alejandro Valle"
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            border: '2px solid var(--accent-primary)'
                                        }}
                                    />
                                    <span style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        right: 0,
                                        width: '10px',
                                        height: '10px',
                                        backgroundColor: 'var(--status-online)',
                                        border: '2px solid var(--online-border)',
                                        borderRadius: '50%'
                                    }} />
                                </div>
                                <div>
                                    <h4 style={{
                                        margin: 0,
                                        fontSize: '0.88rem',
                                        fontWeight: 'var(--fw-black)',
                                        color: 'var(--text-color)'
                                    }}>
                                        Alejandro Valle
                                    </h4>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--accent-primary)',
                                        fontWeight: 'var(--fw-bold)'
                                    }}>
                                        Copiloto del portfolio · En línea
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                type="button"
                                aria-label="Cerrar copiloto"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '6px',
                                    color: 'var(--text-color)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Switch de Perspectiva Rápida */}
                        <div style={{
                            padding: '10px 14px',
                            backgroundColor: 'rgba(5, 16, 26, 0.03)',
                            borderBottom: '1px solid var(--border-inactive)'
                        }}>
                            <div style={{
                                fontSize: '0.68rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                fontWeight: 'var(--fw-bold)',
                                color: 'var(--text-color)',
                                opacity: 0.7,
                                marginBottom: '6px'
                            }}>
                                Perspectiva del sitio:
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                {INTENT_OPTIONS.map((opt) => {
                                    const isSelected = (intent || 'explore') === opt.id;
                                    return (
                                        <button
                                            key={opt.id}
                                            onClick={() => handleSwitchIntent(opt.id)}
                                            type="button"
                                            style={{
                                                flex: 1,
                                                padding: '6px 8px',
                                                borderRadius: 'var(--radius-pill)',
                                                border: isSelected
                                                    ? '1.5px solid var(--accent-primary)'
                                                    : '1px solid var(--border-inactive)',
                                                backgroundColor: isSelected
                                                    ? 'var(--accent-primary)'
                                                    : 'var(--control-bg)',
                                                color: isSelected ? 'var(--accent-contrast)' : 'var(--text-color)',
                                                fontSize: '0.72rem',
                                                fontWeight: 'var(--fw-bold)',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '4px'
                                            }}
                                        >
                                            <span>{opt.icon}</span>
                                            <span>{opt.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Cuerpo de Mensajes */}
                        <div
                            ref={chatContainerRef}
                            style={{
                                flex: 1,
                                padding: '14px',
                                overflowY: 'auto',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px'
                            }}
                        >
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                                    }}
                                >
                                    <div
                                        style={{
                                            maxWidth: '85%',
                                            padding: '10px 14px',
                                            borderRadius: msg.sender === 'user'
                                                ? '16px 16px 4px 16px'
                                                : '16px 16px 16px 4px',
                                            backgroundColor: msg.sender === 'user'
                                                ? 'var(--accent-primary)'
                                                : 'var(--chat-bubble-ale)',
                                            border: msg.sender === 'user'
                                                ? 'none'
                                                : '1px solid var(--border-inactive)',
                                            color: msg.sender === 'user' ? 'var(--accent-contrast)' : 'var(--text-color)',
                                            fontSize: '0.84rem',
                                            lineHeight: 1.45,
                                            fontWeight: 'var(--fw-medium)'
                                        }}
                                    >
                                        {msg.text}
                                    </div>

                                    {/* Botón de acción asociado si lo tiene */}
                                    {msg.action && (
                                        <a
                                            href={msg.action.url}
                                            target={msg.action.isExternal ? '_blank' : '_self'}
                                            rel="noopener noreferrer"
                                            style={{
                                                marginTop: '6px',
                                                padding: '7px 14px',
                                                borderRadius: 'var(--radius-pill)',
                                                backgroundColor: 'var(--text-color)',
                                                color: 'var(--bg-color)',
                                                fontSize: '0.75rem',
                                                fontWeight: 'var(--fw-bold)',
                                                textDecoration: 'none',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px'
                                            }}
                                        >
                                            {msg.action.text}
                                        </a>
                                    )}
                                </div>
                            ))}

                            {isThinking && (
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '8px 12px',
                                    borderRadius: '16px',
                                    backgroundColor: 'var(--chat-bubble-ale)',
                                    border: '1px solid var(--border-inactive)',
                                    fontSize: '0.78rem',
                                    color: 'var(--accent-primary)',
                                    fontWeight: 'var(--fw-bold)'
                                }}>
                                    <Sparkles size={14} className="spin-slow" />
                                    <span>Alejandro está escribiendo...</span>
                                </div>
                            )}
                        </div>

                        {/* Prompts Rápidos Sugeridos */}
                        <div style={{
                            padding: '10px 14px',
                            borderTop: '1px solid var(--border-inactive)',
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px'
                        }}>
                            <div style={{
                                fontSize: '0.66rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.06em',
                                fontWeight: 'var(--fw-bold)',
                                opacity: 0.6
                            }}>
                                Preguntas frecuentes:
                            </div>
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '5px',
                                maxHeight: '110px',
                                overflowY: 'auto'
                            }}>
                                {QUICK_PROMPTS.map((prompt) => {
                                    const Icon = prompt.icon;
                                    return (
                                        <button
                                            key={prompt.id}
                                            onClick={() => handleSelectPrompt(prompt)}
                                            type="button"
                                            style={{
                                                textAlign: 'left',
                                                background: 'var(--chat-bubble-ale)',
                                                border: '1px solid var(--border-inactive)',
                                                borderRadius: '10px',
                                                padding: '6px 10px',
                                                fontSize: '0.74rem',
                                                fontWeight: 'var(--fw-medium)',
                                                color: 'var(--text-color)',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                transition: 'all 0.15s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = 'color-mix(in srgb, var(--accent-primary) 10%, transparent)';
                                                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = 'var(--chat-bubble-ale)';
                                                e.currentTarget.style.borderColor = 'var(--border-inactive)';
                                            }}
                                        >
                                            <Icon size={12} color="var(--accent-primary)" />
                                            <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {prompt.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Botón Flotante (Pill) */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                aria-label={isOpen ? 'Cerrar copiloto interactivo' : 'Abrir copiloto interactivo'}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 16px 8px 10px',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'var(--surface-color)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1.5px solid var(--accent-primary)',
                    boxShadow: '0 8px 25px rgba(5, 16, 26, 0.15), 0 0 15px var(--accent-glow)',
                    cursor: 'pointer',
                    color: 'var(--text-color)'
                }}
            >
                {/* Avatar con aura pulsante */}
                <div style={{ position: 'relative' }}>
                    <img
                        src="/ale-valle-selfie.webp"
                        alt="Alejandro Valle"
                        style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '1.5px solid var(--accent-primary)',
                            display: 'block'
                        }}
                    />
                    <span style={{
                        position: 'absolute',
                        bottom: '-1px',
                        right: '-1px',
                        width: '9px',
                        height: '9px',
                        backgroundColor: 'var(--status-online)',
                        border: '1.5px solid #fff',
                        borderRadius: '50%'
                    }} />
                </div>

                <div style={{ textAlign: 'left' }}>
                    <div style={{
                        fontSize: '0.78rem',
                        fontWeight: 'var(--fw-black)',
                        lineHeight: 1.2
                    }}>
                        {name ? `Copiloto · ${name}` : 'Copiloto de Ale'}
                    </div>
                    <div style={{
                        fontSize: '0.65rem',
                        color: 'var(--accent-primary)',
                        fontWeight: 'var(--fw-bold)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '3px'
                    }}>
                        <span>{activeIntentIcon}</span>
                        <span>{activeIntentLabel}</span>
                    </div>
                </div>

                <div style={{
                    marginLeft: '4px',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-contrast)'
                }}>
                    <MessageCircle size={13} />
                </div>
            </motion.button>
        </aside>
    );
};

export default CompanionChat;
