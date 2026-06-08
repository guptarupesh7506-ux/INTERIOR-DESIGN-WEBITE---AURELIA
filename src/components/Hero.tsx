import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.imageContainer}>
        <motion.img 
          src="/images/hero_premium.png" 
          alt="Luxury Interior Living Room" 
          className={styles.heroImage}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.textContent}>
          <div className="reveal-text">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
            >
              We Don't Design Rooms.
            </motion.h1>
          </div>
          <div className="reveal-text">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.4 }}
            >
              We Design The Way You Live.
            </motion.h1>
          </div>
        </div>

        <motion.div 
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <a href="#contact" className="btn btn-primary">Book Consultation</a>
          <a href="#work" className="btn btn-secondary" style={{ color: 'var(--color-warm-white)', borderColor: 'var(--color-warm-white)' }}>Explore Our Work</a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
