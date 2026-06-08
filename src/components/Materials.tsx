import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Materials.module.css';

const materials = [
  { name: 'Calacatta Marble', desc: 'Stunning organic veining on white stone', image: '/images/marble.png' },
  { name: 'Brushed Brass', desc: 'Hand-finished metallic accents', image: '/images/brass.png' },
  { name: 'White Oak', desc: 'Fine-grained natural timber texture', image: '/images/oak.png' },
  { name: 'Textured Linen', desc: 'Tactile, sophisticated organic weave', image: '/images/linen.png' }
];

const Materials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className={styles.materialsSection} ref={ref}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>The Material Experience</h2>
          <p className={styles.subtitle}>Our designs are rooted in tactile luxury. We source the finest materials globally to create spaces that feel as extraordinary as they look.</p>
        </div>

        <div className={styles.grid}>
          {materials.map((mat, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <div className={styles.imageWrapper}>
                <div 
                  className={styles.image} 
                  style={{ backgroundImage: `url(${mat.image})` }}
                />
                <div className={styles.overlay}>
                  <span className={styles.discoverText}>Discover</span>
                </div>
              </div>
              <div className={styles.info}>
                <h3>{mat.name}</h3>
                <p>{mat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Materials;
