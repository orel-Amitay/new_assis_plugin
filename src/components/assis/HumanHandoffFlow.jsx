import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, ArrowRight, MessageCircle } from 'lucide-react';

const METHODS = [
  { id: 'phone', label: 'WhatsApp', icon: Phone, color: 'green' },
  { id: 'email', label: 'אימייל', icon: Mail, color: 'blue' },
];

export default function HumanHandoffFlow({ onClose, onSubmit }) {
  const [method, setMethod] = useState('phone');
  const [value, setValue] = useState('');

  const isPhone = method === 'phone';

  const isValid = isPhone
    ? value.replace(/[^\d]/g, '').length >= 10
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleChange = (e) => {
    if (isPhone) {
      setValue(e.target.value.replace(/[^\d+\-\s()]/g, ''));
    } else {
      setValue(e.target.value);
    }
  };

  const handleMethodChange = (id) => {
    setMethod(id);
    setValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) onSubmit({ type: method, value });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        <div className="w-8" />
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-semibold tracking-wide text-gray-400 uppercase"
        >
          נציג אנושי
        </motion.div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-6">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          className="mb-7"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-[1.35rem] font-bold text-gray-900 mb-2 text-center"
        >
          איך נחזור אליך?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="text-gray-400 text-sm text-center max-w-[240px] leading-relaxed mb-8"
        >
          הנציג שלנו יצור איתך קשר בהקדם
        </motion.p>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-sm mb-6"
        >
          <div className="relative flex bg-gray-100 rounded-2xl p-1">
            {/* Sliding pill */}
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm"
              style={{ left: method === 'phone' ? 4 : 'calc(50% + 0px)' }}
            />
            {METHODS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleMethodChange(id)}
                className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-xl transition-colors duration-200 ${
                  method === id ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Input */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26 }}
          onSubmit={handleSubmit}
          className="w-full max-w-sm space-y-3"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={method}
              initial={{ opacity: 0, x: isPhone ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isPhone ? 12 : -12 }}
              transition={{ duration: 0.18 }}
              className="relative"
            >
              {isPhone ? (
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              ) : (
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              )}
              <input
                autoFocus
                type={isPhone ? 'tel' : 'email'}
                value={value}
                onChange={handleChange}
                placeholder={isPhone ? '050-000-0000' : 'you@example.com'}
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all text-[15px]"
                dir={isPhone ? 'ltr' : 'ltr'}
              />
            </motion.div>
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={!isValid}
            className="w-full py-3.5 bg-gray-900 text-white text-sm font-semibold rounded-2xl flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
            whileHover={{ scale: isValid ? 1.015 : 1 }}
            whileTap={{ scale: isValid ? 0.975 : 1 }}
          >
            שלח
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.form>

        {/* Trust */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-6 text-xs text-gray-300 flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          המידע שלך מאובטח
        </motion.p>
      </div>

      {/* Branding */}
      <div className="py-4 text-center">
        <span className="text-[11px] text-gray-300 tracking-wide">Cared by Assis 💙</span>
      </div>
    </div>
  );
}
