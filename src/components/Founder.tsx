import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Founder.module.css';

const Founder = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className={styles.founderSection} ref={ref}>
      <div className={`container ${styles.layout}`}>
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Using the custom generated founder portrait */}
          <img src="/images/founder.png" alt="Elena Rostova - Creative Director" className={styles.image} />
        </motion.div>
        
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className={styles.eyebrow}>Creative Director</p>
          <h2 className={styles.name}>Elena Rostova</h2>
          <span className={styles.experience}>15+ Years Experience</span>
          
          <div className={styles.story}>
            <p>
              "An extraordinary interior is never just about aesthetics—it is about an absolute obsession with detail. True luxury is found in the way a space anticipates your needs, the way morning light sweeps across natural stone, and the quiet harmony of perfectly balanced proportions."
            </p>
            <p>
              Having designed high-end residences around the world, my philosophy is simple: we design for how people actually live. We believe in creating timeless spaces that transcend passing trends, masterfully balancing breathtaking beauty with effortless functionality. When you commission our studio, you are partnering with a team that treats your sanctuary as our own masterpiece.
            </p>
          </div>
          
          <div className={styles.signature}>
            Elena Rostova
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Founder;
