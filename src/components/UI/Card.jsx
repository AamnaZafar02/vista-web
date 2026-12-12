import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, style = {}, ...props }) => {
  return (
    <motion.div
      className={`glass vista-card ${className}`}
      whileHover={hoverEffect ? {
        y: -5,
        transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
      } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        cursor: hoverEffect ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
