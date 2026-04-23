import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck } from 'lucide-react';

export default function OrderStatusSideTab({ onActivate }) {
  return (
    <motion.button
      onClick={onActivate}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }} className="my-48 absolute right-0 flex items-center justify-center"

      style={{
        width: '36px',
        height: '36px',
        borderRadius: '8px',
        background: '#026ee7',
        border: 'none',
        boxShadow: '0 2px 6px rgba(2,110,231,0.16)',
        cursor: 'pointer',
        transition: 'all 0.2s ease-out',
        bottom: '58px'
      }}
      whileTap={{
        scale: 0.95
      }}>

      <Truck
        size={16}
        strokeWidth={1.8}
        className="text-white flex-shrink-0" />

    </motion.button>);

}