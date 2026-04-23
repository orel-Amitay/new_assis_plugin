import React from 'react';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';

export default function OrderStatusCard({ onActivate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mt-2"
    >
      <button
        onClick={onActivate}
        className="group flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-200 text-right w-full"
        style={{
          direction: 'rtl',
          background: 'linear-gradient(135deg, rgba(239,246,255,0.9) 0%, rgba(219,234,254,0.6) 100%)',
          border: '1px solid rgba(191,219,254,0.7)',
          boxShadow: '0 2px 10px rgba(59,130,246,0.07), 0 1px 3px rgba(0,0,0,0.04)',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(59,130,246,0.14), 0 1px 4px rgba(0,0,0,0.06)';
          e.currentTarget.style.border = '1px solid rgba(147,197,253,0.9)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 2px 10px rgba(59,130,246,0.07), 0 1px 3px rgba(0,0,0,0.04)';
          e.currentTarget.style.border = '1px solid rgba(191,219,254,0.7)';
        }}
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(59,130,246,0.1)' }}>
          <Package size={18} strokeWidth={1.7} className="text-blue-500" />
        </div>
        <div className="flex-1">
          <p className="text-[13px] font-semibold text-slate-700 leading-tight">סטטוס הזמנה</p>
          <p className="text-[11px] text-slate-400 mt-0.5">בדקי איפה ההזמנה שלך נמצאת</p>
        </div>
        <svg className="w-4 h-4 text-blue-300 group-hover:text-blue-400 transition-colors flex-shrink-0 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </motion.div>
  );
}