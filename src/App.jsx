import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LenisProvider, useLenis } from './context/LenisContext';
import SiteHeader from './components/SiteHeader';
import SocialRail from './components/SocialRail';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import { useContentProtection } from './hooks/useContentProtection';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useLenis();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) scrollTo(target);
      }, 120);
      return () => clearTimeout(timer);
    }
    scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, hash, scrollTo]);

  return null;
}

function AppShell() {
  useContentProtection();

  return (
    <>
      <ScrollManager />
      <SiteHeader />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <SocialRail />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <AppShell />
      </LenisProvider>
    </BrowserRouter>
  );
}
