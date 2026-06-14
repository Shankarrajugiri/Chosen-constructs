import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';
import SectionHeader from './SectionHeader';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

const services = [
  {
    id: 1,
    icon: '🏠',
    name: 'Modern House Construction',
    description: 'Contemporary homes and modern farmhouses built with precision — designed to meet market demands while staying eco-friendly and timeless.',
  },
  {
    id: 2,
    icon: '🏗️',
    name: 'Building Construction',
    description: 'End-to-end building construction with an uncompromised commitment to Quality, Health, Safety, and Environment at every stage.',
  },
  {
    id: 3,
    icon: '🎨',
    name: 'Interior Design',
    description: 'Thoughtfully designed interiors that reflect your personality — from space planning and finishes to lighting and custom details.',
  },
  {
    id: 4,
    icon: '🌿',
    name: 'Landscape Works',
    description: 'Complete hardscape and softscape solutions — gardens, pathways, lawns, planters, and outdoor spaces that bring life to every project.',
  },
];

const ServiceCard = ({ service, index }) => {
  const { ref, visible } = useRevealOnScroll({ threshold: 0.15, delay: index * 100 });

  return (
    <div ref={ref} className={`service-card ${visible ? 'visible' : ''}`}>
      <div className="service-icon">{service.icon}</div>
      <h3 className="service-name">{service.name}</h3>
      <p className="service-description">{service.description}</p>
      <a href="#contact" className="service-link">
        Get a quote <span>→</span>
      </a>
    </div>
  );
};

const Services = () => {
  return (
    <motion.section
      id="services"
      className="services-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="services-container">
        <SectionHeader
          label="What We Do"
          title="Our Services"
          subtitle="End-to-end construction services for every need"
        />
        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Services;
