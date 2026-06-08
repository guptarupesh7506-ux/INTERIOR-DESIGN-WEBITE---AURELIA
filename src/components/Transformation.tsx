import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Transformation.module.css';

const steps = [
  { id: '01', title: 'Empty Shell', desc: 'Every masterpiece begins with a blank canvas. We assess the raw potential of the architecture.', image: '/images/phase1.png' },
  { id: '02', title: 'Concept Development', desc: 'Translating your vision into spatial poetry. Sketches, blueprints, and architectural wireframes take shape.', image: '/images/phase2.png' },
  { id: '03', title: 'Material Selection', desc: 'Curating the finest textures from around the globe. Marble, oak, and brushed brass form our palette.', image: '/images/phase3.png' },
  { id: '04', title: 'Execution', desc: 'Meticulous craftsmanship bringing the design to life. Our artisans shape the space with precision.', image: '/images/phase4.png' },
  { id: '05', title: 'Final Reveal', desc: 'Welcome to your extraordinary new reality. A harmonious sanctuary designed entirely around you.', image: '/images/phase5.png' },
];

const Transformation = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.transformationSection} id="process">
      <div className={`container ${styles.layoutGrid}`}>
        
        {/* Left Side: Accordion Text */}
        <div className={styles.textContent}>
          <div className={styles.textStaticHeader}>
            <p className={styles.eyebrow}>The Transformation Journey</p>
            <h2 className={styles.title}>From Vision to Reality</h2>
          </div>

          <div className={styles.accordionList}>
            {steps.map((step, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={step.id} 
                  className={`${styles.accordionItem} ${isActive ? styles.active : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className={styles.accordionHeader}>
                    <span className={styles.stepId}>{step.id}</span>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                  </div>
                  
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className={styles.accordionContentWrapper}
                      >
                        <div className={styles.mobileVisual}>
                          <img src={step.image} alt={step.title} />
                        </div>
                        <p className={styles.stepDesc}>{step.desc}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Crossfading Visuals */}
        <div className={styles.visualColumn}>
          <div className={styles.visualContainer}>
            <AnimatePresence mode="wait">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className={styles.visualLayer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{ 
                    backgroundImage: `url(${step.image})`,
                    pointerEvents: activeIndex === index ? 'auto' : 'none'
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Transformation;
