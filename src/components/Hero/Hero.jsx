import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRouter } from '../../router/Router';
import { LIVE_BOOKING_DEMO_URL } from '../../config/contactConfig';
import GenerativeVisual from './GenerativeVisual';
import './Hero.css';

const Hero = () => {
  const { navigate } = useRouter();

  const handleNav = (e, href) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <section className="hero-section" id="hero">
      <div className="container hero-container">
        {/* Left Editorial Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-eyebrow">
            <span className="eyebrow-badge">BLAZEBYTE STUDIO</span>
            <span className="eyebrow-text">DIGITAL EXPERIENCES • TECHNOLOGY • GROWTH</span>
          </div>

          <h1 className="hero-headline">
            WEB PLATFORMS &amp;<br />
            BOOKING SYSTEMS<br />
            <span className="headline-accent">ENGINEERED FOR REVENUE.</span>
          </h1>

          <p className="hero-paragraph">
            BlazeByte Studio builds custom websites, mobile booking flows, and WhatsApp automation for ambitious brands across India &amp; the UAE — launched in days, not months.
          </p>

          <div className="hero-actions">
            <a
              href="/contact"
              className="btn-primary"
              onClick={(e) => handleNav(e, '/contact')}
            >
              START A PROJECT <ArrowUpRight size={18} />
            </a>
            <a
              href={LIVE_BOOKING_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              LIVE BOOKING DEMO <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">4–7 Days</span>
              <span className="stat-label">Rapid Production Delivery</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">India &amp; UAE</span>
              <span className="stat-label">Coimbatore HQ • Global Clients</span>
            </div>
          </div>
        </motion.div>

        {/* Right Generative Visual Column */}
        <motion.div
          className="hero-visual-col"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="visual-card-wrapper">
            <GenerativeVisual />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
