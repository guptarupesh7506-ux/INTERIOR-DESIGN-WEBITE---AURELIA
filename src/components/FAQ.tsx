import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import styles from './FAQ.module.css';

const faqs = [
  { question: "What is your typical project timeline?", answer: "A bespoke project typically ranges from 4 to 8 months, depending on the scale and complexity. This includes concept development, procurement of international materials, and final execution." },
  { question: "How do we establish the budget?", answer: "During our initial consultation, we discuss your vision and provide a realistic investment range. We manage the budget transparently throughout the entire process." },
  { question: "Do you handle material sourcing and procurement?", answer: "Yes. We source exclusive materials, furniture, and art from our global network of artisans and suppliers, ensuring every piece meets our exacting standards." },
  { question: "What is involved in the initial consultation?", answer: "The consultation is an intimate dialogue about your lifestyle, aesthetic preferences, and aspirations for the space. We also conduct a preliminary spatial analysis." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection} ref={ref}>
      <div className={`container ${styles.layout}`}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <p className={styles.subtitle}>Clarity and transparency are the foundations of our client relationships.</p>
        </motion.div>

        <motion.div 
          className={styles.accordion}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {faqs.map((faq, index) => (
            <div key={index} className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}>
              <button className={styles.questionBtn} onClick={() => toggleOpen(index)}>
                <span className={styles.question}>{faq.question}</span>
                <span className={styles.icon}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={styles.answerWrapper}
                  >
                    <p className={styles.answer}>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
