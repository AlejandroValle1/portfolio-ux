import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useVisitor } from '../context/VisitorContext';

const Header = ({ theme, toggleTheme }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { isChatUnlocked } = useVisitor();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCompact, setIsCompact] = useState(false);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Detectar si el usuario está dentro de la sección de proyectos a pantalla completa
    useEffect(() => {
        let ticking = false;

        const checkProjectsSection = () => {
            if (ticking) return;
            window.requestAnimationFrame(() => {
                const el = document.getElementById('projects');
                if (el) {
                    const rect = el.getBoundingClientRect();
                    // Cuando el inicio de proyectos llega a la pantalla y antes de que salga por abajo
                    const inside = rect.top <= 60 && rect.bottom >= 150;
                    setIsCompact(inside);
                } else {
                    setIsCompact(false);
                }
                ticking = false;
            });
            ticking = true;
        };

        window.addEventListener('scroll', checkProjectsSection, { passive: true });
        // Verificación inicial
        const timer = setTimeout(checkProjectsSection, 100);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', checkProjectsSection);
        };
    }, []);

    const handleNavigation = (id) => {
        setIsMenuOpen(false);
        if (location.pathname !== '/') {
            navigate('/', { state: { scrollTo: id } });
        } else {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    // Si estamos en la Home y el chat no ha sido completado ni omitido, mantenemos solo el chat
    if (location.pathname === '/' && !isChatUnlocked) {
        return null;
    }

    return (
        <>
            {/* ─── MODO COMPACTO (Píldora flotante minimalista durante los proyectos full vh) ─── */}
            <AnimatePresence>
                {isCompact && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'fixed',
                            top: '16px',
                            right: '20px',
                            zIndex: 110,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '6px 14px',
                                borderRadius: 'var(--radius-pill)',
                                backgroundColor: 'var(--surface-color)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                border: '1.5px solid var(--border-inactive)',
                                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15), 0 0 15px var(--accent-glow)'
                            }}
                        >
                            <Link
                                to="/"
                                onClick={(e) => {
                                    if (location.pathname === '/') {
                                        e.preventDefault();
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                }}
                                style={{
                                    textDecoration: 'none',
                                    fontSize: '0.78rem',
                                    fontWeight: 'var(--fw-black)',
                                    color: 'var(--text-color)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.04em'
                                }}
                            >
                                AV
                            </Link>

                            <div style={{ width: '1px', height: '14px', backgroundColor: 'var(--border-inactive)' }} />

                            {/* Botón de Hamburguesa para desplegar navegación */}
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                aria-label="Abrir menú de navegación"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-color)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontSize: '0.74rem',
                                    fontWeight: 'var(--fw-bold)',
                                    padding: '2px 4px'
                                }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    {isMenuOpen ? (
                                        <>
                                            <line x1="18" y1="6" x2="6" y2="18" />
                                            <line x1="6" y1="6" x2="18" y2="18" />
                                        </>
                                    ) : (
                                        <>
                                            <line x1="3" y1="12" x2="21" y2="12" />
                                            <line x1="3" y1="6" x2="21" y2="6" />
                                            <line x1="3" y1="18" x2="21" y2="18" />
                                        </>
                                    )}
                                </svg>
                                <span>Menú</span>
                            </button>

                            <div style={{ width: '1px', height: '14px', backgroundColor: 'var(--border-inactive)' }} />

                            {/* Theme Toggle */}
                            <button
                                type="button"
                                onClick={toggleTheme}
                                aria-label="Cambiar tema de color"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-color)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    padding: '2px'
                                }}
                            >
                                {theme === 'light' ? (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                                ) : (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                                )}
                            </button>
                        </div>

                        {/* Dropdown Flyout al abrir el menú en modo compacto */}
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    style={{
                                        position: 'absolute',
                                        top: '48px',
                                        right: 0,
                                        width: '180px',
                                        borderRadius: '16px',
                                        backgroundColor: 'var(--surface-color)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1.5px solid var(--accent-primary)',
                                        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.2)',
                                        padding: '8px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px'
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => handleNavigation('projects')}
                                        style={{
                                            textAlign: 'left',
                                            padding: '8px 12px',
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-color)',
                                            fontSize: '0.82rem',
                                            fontWeight: 'var(--fw-bold)',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-glow)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                                    >
                                        PROYECTOS
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleNavigation('about')}
                                        style={{
                                            textAlign: 'left',
                                            padding: '8px 12px',
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-color)',
                                            fontSize: '0.82rem',
                                            fontWeight: 'var(--fw-bold)',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-glow)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                                    >
                                        SOBRE MÍ
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleNavigation('contact')}
                                        style={{
                                            textAlign: 'left',
                                            padding: '8px 12px',
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-color)',
                                            fontSize: '0.82rem',
                                            fontWeight: 'var(--fw-bold)',
                                            cursor: 'pointer',
                                            borderRadius: '8px',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-glow)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                                    >
                                        CONTACTO
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ─── MODO COMPLETO (Barra estándar en Hero, About y Contacto) ─── */}
            <motion.header
                animate={{
                    opacity: isCompact ? 0 : 1,
                    y: isCompact ? -70 : 0
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    padding: 'var(--space-3) 0',
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    zIndex: 100,
                    background: 'var(--header-bg)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    borderBottom: '1.5px solid var(--text-color)',
                    pointerEvents: isCompact ? 'none' : 'auto'
                }}
            >
                <motion.div style={{ scaleX, position: 'absolute', bottom: 0, left: 0, width: '100%', height: '3px', background: 'var(--accent-primary)', transformOrigin: '0%' }} />

                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-color)' }}>
                    <Link
                        to="/"
                        aria-current={location.pathname === '/' ? 'page' : undefined}
                        onClick={(e) => {
                            if (location.pathname === '/') {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }
                        }}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <span style={{
                            fontSize: '1.2rem',
                            fontWeight: 'var(--fw-black)',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            margin: 0,
                        }}>
                            Alejandro Valle
                        </span>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <motion.button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                        style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 'var(--space-1)' }}
                        className="mobile-menu-toggle"
                        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            {isMenuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </>
                            )}
                        </svg>
                    </motion.button>

                    <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`} style={{ gap: 'var(--space-6)', alignItems: 'center' }}>
                        <motion.button whileTap={{ scale: 0.95 }} className="nav-link-elegant" onClick={() => handleNavigation('projects')}>PROYECTOS</motion.button>
                        <motion.button whileTap={{ scale: 0.95 }} className="nav-link-elegant" onClick={() => handleNavigation('about')}>SOBRE MÍ</motion.button>
                        <motion.button whileTap={{ scale: 0.95 }} className="nav-link-elegant" onClick={() => handleNavigation('contact')}>CONTACTO</motion.button>
                        <motion.button 
                            whileTap={{ rotate: 15, scale: 0.9 }} 
                            onClick={toggleTheme} 
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', display: 'flex', padding: 'var(--space-1)' }}
                            aria-label={theme === 'light' ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
                        >
                            {theme === 'light' ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                            )}
                        </motion.button>
                    </nav>
                </div>
            </motion.header>
        </>
    );
};

export default Header;
