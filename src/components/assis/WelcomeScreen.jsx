import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, Zap, MessageCircle } from 'lucide-react';

export default function WelcomeScreen({ onSendMessage, onClose }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        <div className="w-8" />
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-1.5 text-sm font-medium text-blue-600"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Assis
        </motion.div>
        <button 
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-8">
        {/* Assis Heart Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="mb-6"
        >
          <div className="w-24 h-24 flex items-center justify-center">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694d2cbaab15a3a08a96d3a8/3df65c129_Hereforyou.png"
              alt="Assis Heart"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-2xl font-semibold text-gray-900 mb-3 text-center"
        >
          Assis Care to Roomi
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-gray-500 text-center max-w-sm leading-relaxed mb-6 text-base"
        >
          We're here to help with anything you need. Our AI provides instant answers, and if needed, we'll connect you with a real person.
        </motion.p>

        {/* Simple Flow Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex items-center gap-3 mb-6 text-sm"
        >
          <div className="flex items-center gap-1.5 text-blue-600 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>AI assistance</span>
          </div>
          <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <div className="flex items-center gap-1.5 text-gray-600 font-medium">
            <MessageCircle className="w-4 h-4" />
            <span>Human support</span>
          </div>
        </motion.div>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap justify-center gap-2 mb-auto"
        >
          <span className="px-4 py-2 bg-blue-50 text-blue-600 text-sm rounded-full font-medium flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            Instant answers
          </span>
          <span className="px-4 py-2 bg-blue-50 text-blue-600 text-sm rounded-full font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Order tracking
          </span>
          <span className="px-4 py-2 bg-blue-50 text-blue-600 text-sm rounded-full font-medium flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5" />
            Human support
          </span>
        </motion.div>
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="px-5 pb-6"
      >
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask us anything..."
            className="w-full px-5 py-4 pr-14 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}