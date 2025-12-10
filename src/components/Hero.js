import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-bg" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-2a4d9fdd4070?ixlib=rb-4.0.3&auto=format&fit=crop&w=2672&q=80')` }}></div>
      
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="hero-subtitle">Architectural Design & Drafting</h2>
          <h1 className="hero-title">
            Designing Dreams,<br />
            Building <span className="text-gold">Reality</span>.
          </h1>
          <p className="hero-description">
            Specializing in modern home design, 2D/3D AutoCAD drafting, and renovation planning.
            Let's bring your vision to life.
          </p>
          
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get a Quote</a>
            <a href="#services" className="btn btn-outline">Our Services</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
