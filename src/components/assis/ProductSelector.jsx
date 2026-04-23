import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function ProductSelector({ products, onSelect, onCancel }) {
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleSelect = (product) => {
    setSelectedProductId(product.id);
    onSelect(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-1.5 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      <div className="flex flex-col gap-1 p-2">
        <AnimatePresence>
          {products.map((product) => (
            <motion.button
              key={product.id}
              type="button"
              onClick={() => handleSelect(product)}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal transition-all hover:bg-blue-50 active:scale-95"
              style={{
                backgroundColor: selectedProductId === product.id ? '#EFF6FF' : '#F9FAFB',
                borderColor: selectedProductId === product.id ? '#BFDBFE' : '#EBEBF0',
                color: '#1F2937',
                textAlign: 'right',
              }}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span>{product.name}</span>
                <span style={{ color: '#9CA3AF' }}>₪{product.price}</span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <div className="px-3 pb-2.5 pt-1 flex items-center gap-2 border-t" style={{ borderColor: '#EBEBF0' }}>
        <button
          type="button"
          onClick={onCancel}
          className="px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-100"
          style={{ color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          ביטול
        </button>
      </div>
    </motion.div>
  );
}