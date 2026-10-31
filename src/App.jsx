import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectSepara from './pages/ProjectSepara';
import ProjectTienda from './pages/ProjectTienda';
import ProjectAzafran from './pages/ProjectAzafran';
import ProjectSmartock from './pages/ProjectSmartock';
import Cursor from './components/Cursor';
import ScrollUpButton from './components/ScrollToTop';
import CompanionChat from './components/CompanionChat';
import { PerformanceProvider } from './context/PerformanceContext';
import { VisitorProvider } from './context/VisitorContext';
import NotFound from './pages/NotFound';
import AboutPage from './pages/AboutPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [theme, setTheme] = useState(() => {
    // 1. Ver si el usuario ya eligió manualmente un tema en una visita anterior
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    
    // 2. Si no, consultar la preferencia del sistema operativo del usuario
    if (typeof window !== 'undefined' && window.matchMedia) {
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    }
    
    // 3. Por defecto absoluto (si no se puede detectar o no tiene preferencia explícita)
    return 'dark';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', 'es');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleFirstTab = (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('using-keyboard');
        window.removeEventListener('keydown', handleFirstTab);
      }
    };
    window.addEventListener('keydown', handleFirstTab);
    return () => window.removeEventListener('keydown', handleFirstTab);
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="App">
      <PerformanceProvider>
        <VisitorProvider>
          <MotionConfig reducedMotion="user">
          <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
          <Cursor />
          <ScrollToTop />
          <ScrollUpButton />
          <CompanionChat />
          <Header theme={theme} toggleTheme={toggleTheme} />
          <main id="main-content">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/separa" element={<ProjectSepara />} />
                <Route path="/tienda-tecno" element={<ProjectTienda />} />
                <Route path="/azafran" element={<ProjectAzafran />} />
                <Route path="/smartock" element={<ProjectSmartock />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
          </MotionConfig>
        </VisitorProvider>
      </PerformanceProvider>
    </div>
  );
}

export default App;
