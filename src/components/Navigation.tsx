import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navigation.module.css';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          AURELIA
        </div>
        
        <nav className={`${styles.desktopNav}`}>
          <a href="#work" className={styles.navLink}>Work</a>
          <a href="#studio" className={styles.navLink}>Studio</a>
          <a href="#process" className={styles.navLink}>Process</a>
          <a href="#contact" className={`${styles.navLink} ${styles.navBtn}`}>Book Consultation</a>
        </nav>

        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <nav className={styles.mobileNav}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#studio" onClick={() => setMenuOpen(false)}>Studio</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className={styles.mobileNavBtn}>Book Consultation</a>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
