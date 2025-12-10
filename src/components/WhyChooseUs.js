import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaPencilRuler, FaUsers, FaLeaf } from 'react-icons/fa';
import './WhyChooseUs.css';

const features = [
  {
    icon: <FaClock />,
    title: "Fast Turnaround",
    description: "We understand the value of time. Our efficient workflow ensures your designs are delivered on schedule without compromising quality."
  },
  {
    icon: <FaPencilRuler />,
    title: "Precision & Detail",
    description: "Every line matters. Our AutoCAD drafts are meticulously crafted to meet industry standards and local building codes."
  },
  {
    icon: <FaUsers />,
    title: "Client-Centric Approach",
    description: "Your vision is our blueprint. We collaborate closely with you to ensure the final design exceeds your expectations."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainable Design",
    description: "We incorporate eco-friendly principles to create spaces that are energy-efficient and environmentally responsible."
  }
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding why-us-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Why Choose Us</h2>
          <span className="section-subtitle">The ArchiDesign Advantage</span>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
