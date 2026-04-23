import React from 'react';
import { motion } from 'framer-motion';
import { Link2, X } from 'lucide-react';

/**
 * Shown when a logged-in user checks an order whose phone doesn't match their account.
 * onLink() / onDismiss() — parent handles injecting user bubble + success message.
 */
export default function OrderLinkCta({ userName, onLink, onDismiss }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mt-1.5 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      <div className="px-3 pt-2.5 pb-2 flex items-start gap-2">
        <div
          className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: '#EFF6FF' }}
        >
          <Link2 className="w-4 h-4" style={{ color: '#026EE7' }} />
        </div>
        <p className="text-[11px] leading-relaxed font-normal whitespace-pre-line" style={{ color: '#374151' }}>
          {`ההזמנה נמצאה אבל עדיין לא מקושרת לחשבון שלך.\nרוצה לקשר אותה עכשיו ל-${userName}?`}
        </p>
      </div>
      <div className="px-3 pb-2.5 flex items-center gap-2">
        <button
          onClick={onLink}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95"
          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
        >
          קשרו הזמנה
        </button>
        <button
          onClick={onDismiss}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-100"
          style={{ color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <X className="w-3 h-3" />
          לא עכשיו
        </button>
      </div>
    </motion.div>
  );
}