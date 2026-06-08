import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './SignatureProject.module.css';

const SignatureProject = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className={styles.signatureSection} id="work" ref={ref}>
      <div className={`container ${styles.header}`}>
        <motion.p 
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Signature Case Study
        </motion.p>
        <div className="reveal-text">
          <motion.h2 
            className={styles.title}
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          >
            The Aurelia Residence
          </motion.h2>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <motion.img 
          src="/images/aurelia.png" 
          alt="The Aurelia Residence Penthouse"
          className={styles.mainImage}
          initial={{ scale: 1.05, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
          animate={inView ? { scale: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" } : {}}
          transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
        />
      </div>

      <div className={`container ${styles.contentGrid}`}>
        <motion.div 
          className={styles.stats}
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Typology</span>
            <span className={styles.statValue}>4 BHK Luxury Penthouse</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Scale</span>
            <span className={styles.statValue}>4,500 sq ft</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Location</span>
            <span className={styles.statValue}>Mumbai</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Investment</span>
            <span className={styles.statValue}>₹65 Lakh Transformation</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Timeline</span>
            <span className={styles.statValue}>120 Day Completion</span>
          </div>
        </motion.div>

        <motion.div 
          className={styles.story}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3>Client Objective</h3>
          <p>
            The clients, a well-traveled couple, desired a sanctuary within the bustling city of Mumbai. They sought a contemporary luxury aesthetic that felt expansive yet intimate—a space capable of hosting grand evening soirées while remaining deeply personal and grounded.
          </p>
          
          <h3>Design Challenge</h3>
          <p>
            The primary challenge was completely re-engineering the spatial flow of a standard 4,500 sq ft developer-grade penthouse within a strict 120-day timeline. The existing layout fragmented natural light and restricted the breathtaking panoramic views.
          </p>

          <h3>Design Solution</h3>
          <p>
            We introduced an open-plan architectural volume, collapsing non-structural walls to allow light to traverse the entire floor plate. We grounded the airy layout using tactile, heavy materials: vast expanses of silver-veined Calacatta marble, custom brushed brass joinery, and deeply textured smoked oak panels.
          </p>

          <h3>Final Outcome</h3>
          <p>
            The Aurelia Residence stands as a masterclass in understated elegance. The environment shifts gracefully with the sun, from a bright, energetic gallery space by day to a moody, sophisticated lounge by night. A true reflection of bespoke modern living.
          </p>
          
          <button className={`btn btn-primary ${styles.ctaBtn}`}>View Full Gallery</button>
        </motion.div>
      </div>
    </section>
  );
};

export default SignatureProject;
