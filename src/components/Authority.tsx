import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Authority.module.css';

const metrics = [
  { value: "250+", label: "Projects Completed" },
  { value: "₹100Cr+", label: "Project Value Delivered" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" }
];

const Authority = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className={styles.authoritySection} ref={ref}>
      <motion.div 
        className={`container ${styles.grid}`}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {metrics.map((metric, index) => (
          <motion.div key={index} className={styles.metricCard} variants={itemVariants}>
            <h2 className={styles.metricValue}>{metric.value}</h2>
            <p className={styles.metricLabel}>{metric.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Authority;
