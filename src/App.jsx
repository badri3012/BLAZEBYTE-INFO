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

const analyticsId = 'G-L3BM6H7J21';
const consentKey = 'bb-info-analytics';
function AnalyticsChoice() {
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem(consentKey); } catch { return null; }
  });
  const [open, setOpen] = useState(!choice);
  useEffect(() => {
    if (choice !== 'allow' || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', analyticsId, {
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.appendChild(script);
  }, [choice]);

  function choose(value) {
    try { localStorage.setItem(consentKey, value); } catch { /* Session only */ }
    setOpen(false);
    setChoice(value);
    if (value === 'deny' && window.gtag) {
      window['ga-disable-' + analyticsId] = true;
      window.gtag('consent', 'update', {analytics_storage: 'denied'});
      window.location.reload();
    }
  }
  const button = { background: '#fff', color: '#14202a', border: '1px solid #555', borderRadius: 6, padding: '8px 12px', cursor: 'pointer' };
  return <aside aria-label="Analytics settings" style={{position:'fixed', bottom:12, left:12, zIndex:9999, maxWidth:'min(340px, 92vw)', fontSize:14}}>
    {open ? <div style={{background:'#fff', color:'#14202a', border:'1px solid #888', borderRadius:10, padding:16}}>
      <p style={{marginBottom:12}}>May we use Google Analytics cookies to see which pages people visit? You can change your choice here anytime.</p>
      <button type="button" style={button} onClick={() => choose('allow')}>Allow</button>{' '}
      <button type="button" style={button} onClick={() => choose('deny')}>Decline</button>
    </div> : <button type="button" style={button} onClick={() => setOpen(true)}>Analytics settings</button>}
  </aside>;
}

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
      {!loading && <AnalyticsChoice />}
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
