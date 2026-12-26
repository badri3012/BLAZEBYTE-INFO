import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RouterProvider, useRouter } from './router/Router';
import Preloader from './components/Preloader/Preloader';
import ParticleBackground from './components/Background/ParticleBackground';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import WhatsAppButton from './components/Layout/WhatsAppButton';
import PageTransition from './components/Layout/PageTransition';

import Home from './pages/Home';
import WorkPage from './pages/WorkPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import StudioPage from './pages/StudioPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

import pages from './seo.json';

function MainContent() {
  const { currentPath } = useRouter();

  useEffect(() => {
    const path = Object.hasOwn(pages, currentPath) ? currentPath : '/';
    const [title, description] = pages[path];
    const url = 'https://www.blazebyte.info' + path;
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const [key, value] of Object.entries({title, description, url})) {
      document.querySelectorAll(`meta[name="${key}"], meta[property="og:${key}"], meta[property="twitter:${key}"]`)
        .forEach(tag => { tag.content = value });
    }
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Home />;
      case '/work':
        return <WorkPage />;
      case '/capabilities':
        return <CapabilitiesPage />;
      case '/studio':
        return <StudioPage />;
      case '/process':
        return <ProcessPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <ParticleBackground />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <PageTransition key={currentPath}>
            {renderPage()}
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  // Scroll lock while preloader displays
  useEffect(() => {
    if (loading) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [loading]);

  return (
    <RouterProvider>
      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <MainContent />
          </motion.div>
        )}
      </AnimatePresence>
    </RouterProvider>
  );
}

export default App;
