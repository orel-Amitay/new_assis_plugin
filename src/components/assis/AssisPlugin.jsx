import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatInterface from './ChatInterface';

export default function AssisPlugin({ isOpen, onClose, scenario = 'businessHours', proactiveMessage = null }) {
  const [isMaximized, setIsMaximized] = useState(false);

  const handleClose = () => {
    setIsMaximized(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:bg-transparent md:backdrop-blur-none md:pointer-events-none"
            onClick={handleClose}
          />

          {/* Plugin Container */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{
              opacity: 1, y: 0, scale: 1,
              width: isMaximized ? 'min(520px, calc(100vw - 32px))' : 'min(345px, calc(100vw - 32px))',
              height: isMaximized ? 'calc(100vh - 80px)' : '650px',
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-4 md:right-6 z-50 bg-white rounded-3xl shadow-2xl shadow-gray-900/20 overflow-hidden border border-gray-100"
            style={{ maxHeight: 'calc(100vh - 100px)' }}
          >
            <ChatInterface
              onClose={handleClose}
              scenario={scenario}
              proactiveMessage={proactiveMessage}
              isMaximized={isMaximized}
              onToggleMaximize={() => setIsMaximized(v => !v)}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}