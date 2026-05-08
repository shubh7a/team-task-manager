import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : {}}
      className={`bg-white rounded-lg border border-neutral-200 shadow-sm hover:shadow-md transition ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
