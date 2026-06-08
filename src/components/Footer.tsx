import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Footer.module.css';

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <footer className={styles.footer} ref={ref}>
      <div className={styles.ctaSection}>
        <motion.div 
          className="container"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <div className={styles.ctaContent}>
            <h2>Let's Design Something <br/><span className={styles.italic}>Extraordinary.</span></h2>
            <p>Your dream space starts with a conversation. Let's explore what's possible.</p>
            <a href="#contact" className={`btn ${styles.ctaBtn}`}>Book Your Design Consultation</a>
          </div>
        </motion.div>
      </div>

      <div className={`container ${styles.footerBottom}`}>
        <div className={styles.footerGrid}>
          <div className={styles.brand}>
            <h3>AURELIA</h3>
            <p>A luxury interior design atelier crafting bespoke spaces for discerning clients.</p>
            <div className={styles.addressBlock} style={{ marginTop: '2rem' }}>
              <h4>Studio</h4>
              <p>125 Luxury Avenue, Floor 45<br/>Mumbai, India 400001</p>
            </div>
          </div>
          
          <div className={styles.links}>
            <h4>Service & Availability</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--color-stone-gray)' }}>
              <li><strong>Areas Served:</strong> Mumbai, Delhi, Dubai</li>
              <li><strong>Consultations:</strong> Currently accepting new commissions for Q4 2026.</li>
              <li><a href="#contact" style={{ color: 'var(--color-subtle-gold)', textDecoration: 'none', marginTop: '1rem', display: 'inline-block' }}>Inquire &rarr;</a></li>
            </ul>
          </div>
          
          <div className={styles.contact}>
            <h4>Recognition</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--color-stone-gray)' }}>
              <li>Architectural Digest 100 (2025)</li>
              <li>Elle Decor India Designer of the Year</li>
              <li>Featured in Vogue Living</li>
              <li>Winner: Global Luxury Property Awards</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} Aurelia Interior Design. All Rights Reserved.</p>
          <div className={styles.socials}>
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
            <a href="#">Architectural Digest</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
