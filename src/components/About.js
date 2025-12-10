import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <div className="about-content">
          <motion.div 
            className="about-image-container"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1631&q=80" 
              alt="Architectural Plans" 
              className="about-image"
            />
            <div className="experience-badge">
              <span className="years">10+</span>
              <span className="text">Years Experience</span>
            </div>
          </motion.div>

          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title" style={{ textAlign: 'left' }}>About Us</h2>
            <span className="section-subtitle" style={{ textAlign: 'left' }}>Passion for Precision</span>
            
            <p>
              We are a team of dedicated Architectural AutoCAD Designers with a shared passion for transforming ideas into tangible structures. Our mission is to create functional, aesthetic, and sustainable designs that stand the test of time.
            </p>
            <p>
              From initial concept sketches to detailed construction documentation, we handle every aspect of the design process with meticulous attention to detail. Whether it's a cozy family home or a complex commercial renovation, we bring creativity and technical expertise to every project.
            </p>
            <p>
              Our goal is to not just design buildings, but to craft environments that enhance the lives of those who inhabit them.
            </p>
            
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">150+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
