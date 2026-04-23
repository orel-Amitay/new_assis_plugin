import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function HeartAnimation({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0, 
                y: '100%',
                x: `${20 + i * 12}%`,
                scale: 0.5
              }}
              animate={{ 
                opacity: [0, 0.15, 0.15, 0], 
                y: ['100%', '60%', '20%', '-10%'],
                scale: [0.5, 0.8, 0.8, 0.6],
                rotate: [0, 5, -5, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 2.5,
                delay: i * 0.15,
                ease: 'easeOut'
              }}
              className="absolute"
            >
              <Heart 
                className="text-blue-400 fill-blue-400" 
                size={16 + (i % 2) * 4}
              />
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}