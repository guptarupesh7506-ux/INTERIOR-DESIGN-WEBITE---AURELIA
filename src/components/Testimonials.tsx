import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    client: "Amit & Priya Shah",
    project: "4 BHK Residence, Mumbai",
    story: {
      challenge: "Transforming a generic apartment into a highly personalized family sanctuary without losing the essence of high-end luxury.",
      solution: "Implemented custom millwork, completely reimagined the spatial flow, and curated a palette of warm, timeless materials.",
      result: "\"Working with Aurelia was a masterclass in professionalism. They didn't just redesign our home; they reimagined how we live.\""
    }
  },
  {
    client: "Rohit Mehta",
    project: "Luxury Penthouse, Delhi",
    story: {
      challenge: "Creating a dramatic, entertaining-ready space that also offered a deeply relaxing, tactile retreat for private moments.",
      solution: "Balanced grand architectural gestures with intimate, tactile luxury, sourcing exclusive art and bespoke joinery.",
      result: "\"A truly bespoke experience from concept to final reveal. Our penthouse is now a true reflection of our lifestyle.\""
    }
  }
];

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className={styles.testimonialsSection} ref={ref}>
      <div className={`container`}>
        <motion.div 
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Client Stories
        </motion.div>
        
        <div className={styles.grid}>
          {testimonials.map((test, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className={styles.author}>
                <h4>{test.client}</h4>
                <span>{test.project}</span>
              </div>
              <div className={styles.storyOutline}>
                <div className={styles.storySection}>
                  <span className={styles.storyLabel}>The Challenge</span>
                  <p>{test.story.challenge}</p>
                </div>
                <div className={styles.storySection}>
                  <span className={styles.storyLabel}>The Solution</span>
                  <p>{test.story.solution}</p>
                </div>
                <div className={styles.storySection}>
                  <span className={styles.storyLabel}>The Result</span>
                  <p className={styles.quote}>{test.story.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
