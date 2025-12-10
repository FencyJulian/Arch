import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState(''); // 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.target);
    const data = {
      user_name: formData.get('user_name'),
      user_email: formData.get('user_email'),
      user_phone: formData.get('user_phone'),
      project_type: formData.get('project_type'),
      message: formData.get('message')
    };

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.status === 'success') {
        setStatus('success');
        e.target.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <span className="section-subtitle">Start Your Project</span>
        </motion.div>

        <div className="contact-container">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Let's Discuss Your Vision</h3>
            <p>Ready to bring your architectural dreams to life? Contact us for a consultation or quote.</p>
            
            <div className="info-item">
              <div className="icon-box"><FaEnvelope /></div>
              <div>
                <h4>Email</h4>
                <p>fencymarkets@gmail.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon-box"><FaMapMarkerAlt /></div>
              <div>
                <h4>Location</h4>
                <p>Kanyakumari, Tamil Nadu</p>
              </div>
            </div>

            <div className="social-buttons">
              <a  disabled href="https://wa.me/15551234567" className="social-btn whatsapp">
                <FaWhatsapp /> Chat on WhatsApp
              </a>
              <a href="mailto:juliehans653@gmail.com" className="social-btn email">
                <FaEnvelope /> Send Email
              </a>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form" 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="form-group">
              <label>Name</label>
              <input type="text" name="user_name" placeholder="Your Name" required />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="user_email" placeholder="Your Email" required />
            </div>
            
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="user_phone" placeholder="Your Phone Number" />
            </div>
            
            <div className="form-group">
              <label>Project Type</label>
              <select name="project_type">
                <option value="New Home Design">New Home Design</option>
                <option value="Renovation">Renovation</option>
                <option value="Commercial Building">Commercial Building</option>
                <option value="Interior Design">Interior Design</option>
                <option value="AutoCAD Drafting">AutoCAD Drafting</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-group full-width">
              <label>Message</label>
              <textarea name="message" rows="5" placeholder="Tell us about your project..." required></textarea>
            </div>
            
            <button type="submit" className="submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="status-message success">Message sent successfully! We'll be in touch soon.</p>
            )}
            {status === 'error' && (
              <p className="status-message error">Failed to send message. Please try again or email us directly.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
