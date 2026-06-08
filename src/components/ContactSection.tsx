import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ContactSection.module.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactSection = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) newErrors.message = 'Please tell us about your project';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Mock API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.contactGrid}`}>
        
        <div className={styles.contactInfo}>
          <p className={styles.eyebrow}>Book Consultation</p>
          <h2 className={styles.title}>Start Your Journey</h2>
          <p className={styles.description}>
            Whether you are envisioning a complete architectural overhaul or a meticulous interior curation, our team is ready to bring your vision to life.
          </p>
          
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Studio</span>
              <p>125 Luxury Avenue, Floor 45<br/>New York, NY 10022</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Direct</span>
              <p>hello@aurelia-studio.com<br/>+1 (212) 555-0198</p>
            </div>
          </div>
        </div>

        <div className={styles.formContainer}>
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={styles.successMessage}
            >
              <div className={styles.successIcon}>✓</div>
              <h3>Inquiry Received</h3>
              <p>Thank you for reaching out, {formData.name}. A senior designer from our team will contact you within 24 hours to discuss your project.</p>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({ name: '', email: '', phone: '', projectType: 'Residential', message: '' });
                }}
                style={{ marginTop: '2rem' }}
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.leadForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange}
                  className={errors.name ? styles.inputError : ''}
                  placeholder="John Doe"
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange}
                    className={errors.email ? styles.inputError : ''}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="projectType">Project Type</label>
                <div className={styles.selectWrapper}>
                  <select 
                    id="projectType" 
                    name="projectType" 
                    value={formData.projectType} 
                    onChange={handleChange}
                  >
                    <option value="Residential">Luxury Residential</option>
                    <option value="Commercial">Premium Commercial</option>
                    <option value="Hospitality">Boutique Hospitality</option>
                    <option value="Renovation">Complete Renovation</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Project Details *</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange}
                  className={errors.message ? styles.inputError : ''}
                  placeholder="Tell us about your space, timeline, and vision..."
                  rows={4}
                />
                {errors.message && <span className={styles.errorText}>{errors.message}</span>}
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Request Consultation'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
