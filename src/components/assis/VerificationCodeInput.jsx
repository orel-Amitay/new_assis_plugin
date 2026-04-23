import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Inline verification code card rendered inside the chat thread.
 * onSubmit(code: string) — called when user confirms the code.
 */
export default function VerificationCodeInput({ onSubmit }) {
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim() || submitted) return;
    setSubmitted(true);
    onSubmit(code.trim());
  };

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
      <form onSubmit={handleSubmit} className="px-3 py-2.5 flex items-center gap-2">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="קוד אימות"
          value={code}
          onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
          disabled={submitted}
          className="flex-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1.5 focus:border-blue-300 transition-all text-center tracking-widest"
          style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'ltr' }}
        />
        <button
          type="submit"
          disabled={!code.trim() || submitted}
          className="px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-95 flex-shrink-0"
          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
        >
          {submitted ? '...' : 'אשרי'}
        </button>
      </form>
    </motion.div>
  );
}