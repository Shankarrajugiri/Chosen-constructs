import React from 'react';
import { motion } from 'framer-motion';
import './SectionHeader.css';

/**
 * Reusable animated section header used across Services, Projects, etc.
 * Props: label, title, subtitle
 */
const SectionHeader = ({ label, title, subtitle }) => (
  <motion.div
    className="section-header"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
  >
    {label && <span className="section-label">{label}</span>}
    {title && <h2 className="section-title">{title}</h2>}
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </motion.div>
);

export default SectionHeader;
