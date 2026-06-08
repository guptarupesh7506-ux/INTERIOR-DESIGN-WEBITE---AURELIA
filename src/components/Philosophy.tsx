import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Philosophy.module.css';

const Philosophy = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className={styles.philosophySection} id="studio" ref={ref}>
      <div className={`container ${styles.layout}`}>
        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <p className={styles.eyebrow}>Our Philosophy</p>
          <h2 className={styles.title}>
            We believe that true luxury is <span className={styles.italic}>invisible</span>. It's the feeling of a space that perfectly understands you.
          </h2>
          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <h3>Space</h3>
              <p>Thoughtful spatial planning is the foundation of luxury. We engineer volume and flow to instinctively complement your daily rituals, ensuring every room breathes with quiet intentionality.</p>
            </div>
            <div className={styles.pillar}>
              <h3>Light</h3>
              <p>Light is our most powerful material. We sculpt both natural daylight and ambient illumination to define architectural mood, enhance scale, and guide the eye through the environment.</p>
            </div>
            <div className={styles.pillar}>
              <h3>Texture</h3>
              <p>True luxury is tactile. By layering deeply authentic materials—honed stone, raw silk, and brushed metal—we create an environment that demands to be touched and experienced.</p>
            </div>
            <div className={styles.pillar}>
              <h3>Function</h3>
              <p>A beautiful space must perform beautifully. We embed cutting-edge utility and seamless intuitive design within stunning aesthetics, proving that high design and high performance are inseparable.</p>
            </div>
            <div className={styles.pillar}>
              <h3>Emotion</h3>
              <p>A home should be a profound reflection of your personal narrative. We design spaces that evoke calm, inspire creativity, and resonate with the unique rhythm of your lifestyle.</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className={styles.imageContent}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className={styles.imageWrapperMain}>
            <img src="/images/hero.png" alt="Interior Detail" className={styles.image} />
          </div>
          <div className={styles.imageWrapperSub}>
            <img src="/images/aurelia.png" alt="Material Detail" className={styles.image} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Philosophy;
