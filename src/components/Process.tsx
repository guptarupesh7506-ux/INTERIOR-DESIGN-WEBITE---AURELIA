import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Process.module.css';

const steps = [
  { id: '01', title: 'Consultation', desc: 'Understanding your lifestyle, aspirations, and the unique potential of your space.' },
  { id: '02', title: 'Concept Development', desc: 'Crafting a bespoke design narrative complete with mood boards and spatial planning.' },
  { id: '03', title: 'Design Approval', desc: 'Refining every detail, material choice, and custom element to your exact preference.' },
  { id: '04', title: 'Execution', desc: 'Our artisans and project managers bring the vision to life with uncompromising precision.' },
  { id: '05', title: 'Final Handover', desc: 'A white-glove reveal of your fully transformed, ready-to-live-in sanctuary.' }
];

const Process = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className={styles.processSection} id="process" ref={ref}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>The Atelier Process</h2>
          <p className={styles.subtitle}>A seamless, transparent journey from blank canvas to extraordinary living.</p>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <motion.div 
              key={step.id} 
              className={styles.stepCard}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.stepNumber}>{step.id}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
