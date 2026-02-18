import React from 'react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

const Card = ({ children, className, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "bg-white rounded-lg shadow-custom p-6 border border-transparent hover:border-hoverBorder transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
