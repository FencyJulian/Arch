import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaBuilding, FaDraftingCompass, FaLayerGroup, FaRulerCombined, FaCouch, FaTools } from 'react-icons/fa';
import './Services.css';

const servicesData = [
  {
    icon: <FaHome />,
    title: "Home Design",
    description: "Custom residential designs tailored to your lifestyle and preferences."
  },
  {
    icon: <FaBuilding />,
    title: "Building Design",
    description: "Comprehensive architectural planning for commercial and residential buildings."
  },
  {
    icon: <FaDraftingCompass />,
    title: "2D/3D AutoCAD Drafting",
    description: "Precise technical drawings and 3D visualizations using industry-standard software."
  },
  {
    icon: <FaLayerGroup />,
    title: "Floor Plans",
    description: "Detailed layouts optimizing space, flow, and functionality."
  },
  {
    icon: <FaRulerCombined />,
    title: "Elevation Designs",
    description: "Aesthetic and structural exterior views to visualize the final look."
  },
  {
    icon: <FaCouch />,
    title: "Interior Layouts",
    description: "Space planning and furniture layouts for beautiful, functional interiors."
  },
  {
    icon: <FaTools />,
    title: "Renovation Design",
    description: "Transforming existing spaces with modern updates and structural improvements."
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding services-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Services</h2>
          <span className="section-subtitle">Expertise & Solutions</span>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
