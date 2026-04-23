import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, RefreshCw, MessageCircle, X } from 'lucide-react';

const QUICK_ACTIONS = [
  { id: 'consultation', label: 'התייעצות',        Icon: MessageCircle },
  { id: 'order',        label: 'סטטוס הזמנה',      Icon: Package       },
  { id: 'exchange',     label: 'החלפות / החזרות',  Icon: RefreshCw     },
];

// Premium bubble shadow — soft, diffused, floating feel
const BUBBLE_SHADOW = '0 4px 16px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)';
const BUBBLE_SHADOW_HOVER = '0 6px 20px rgba(0,0,0,0.13), 0 1px 4px rgba(0,0,0,0.06), 0 0 0 3px rgba(147,197,253,0.18)';

export default function FloatingHeartButton({ onClick, isOpen, onQuickAction, unreadCount = 0 }) {
  const hasUnread = unreadCount > 0 && !isOpen;
  const [bubblesDismissed, setBubblesDismissed] = useState(false);

  const handleActionClick = (action) => {
    onQuickAction?.(action);
    onClick();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">

      {/* Pills stack */}
      <AnimatePresence>
        {!isOpen && !bubblesDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end gap-2 mb-4"
          >
            {/* Close button — sits just above the first bubble */}
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setBubblesDismissed(true)}
              className="self-end w-[18px] h-[18px] rounded-full flex items-center justify-center"
              style={{
                marginBottom: '-2px',
                marginRight: '2px',
                background: 'rgba(255,255,255,0.95)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.10)',
                border: '1px solid rgba(220,228,240,0.55)',
                transition: 'all 0.18s ease-out',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.13)';
                e.currentTarget.style.background = 'rgba(0,0,0,0.04)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.10)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
              }}
            >
              <X size={9} strokeWidth={2.2} className="text-slate-400" />
            </motion.button>

            {/* Action bubbles — staggered fade-in */}
            {QUICK_ACTIONS.map((action, i) => {
              const isLast = i === QUICK_ACTIONS.length - 1;
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (QUICK_ACTIONS.length - 1 - i) * 0.12 + 0.08, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Pill button */}
                  <button
                    onClick={() => handleActionClick(action)}
                    className="flex items-center gap-2 px-4 py-2.5 text-[12.5px] font-medium text-slate-600 whitespace-nowrap active:scale-95 transition-all duration-200"
                    style={{
                      direction: 'rtl',
                      background: 'rgba(255,255,255,0.98)',
                      border: '1px solid rgba(220,228,240,0.65)',
                      borderRadius: '20px',
                      boxShadow: BUBBLE_SHADOW,
                      transition: 'all 0.18s ease-out',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.border = '1px solid rgba(59,130,246,0.7)';
                      e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.18), 0 1px 4px rgba(0,0,0,0.06)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.border = '1px solid rgba(220,228,240,0.65)';
                      e.currentTarget.style.boxShadow = BUBBLE_SHADOW;
                    }}
                  >
                    <action.Icon size={13} strokeWidth={1.7} className="text-blue-400 flex-shrink-0" />
                    {action.label}
                  </button>

                  {/* Softer, more rounded chat bubble tail on the last pill */}
                  {isLast && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '-9px',
                        left: '76%',
                        transform: 'translateX(-50%)',
                        overflow: 'visible',
                        filter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.06))',
                      }}
                    >
                      <svg
                        width="20"
                        height="11"
                        viewBox="0 0 20 11"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Wide, very rounded tail — blunt tip, gentle curves */}
                        <path
                          d="M1 0 C3 0 5 1.5 6.5 3.5 C8 5.5 9 9.5 10 10.5 C11 9.5 12 5.5 13.5 3.5 C15 1.5 17 0 19 0 Z"
                          fill="rgba(255,255,255,0.98)"
                        />
                      </svg>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heart launcher */}
      <div className="relative flex items-center justify-center" style={{ width: '90px', height: '90px', marginRight: '-4px' }}>
        {/* Base glow halo — breathes with heartbeat */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={isOpen ? { opacity: 0, scale: 1 } : {
            scale: hasUnread
              ? [1.35, 1.48, 1.38, 1.52, 1.40, 1.40, 1.40]
              : [1.35, 1.45, 1.38, 1.48, 1.40, 1.40, 1.40],
            opacity: hasUnread
              ? [0.85, 1, 0.85, 1, 0.85, 0.85, 0.85]
              : [0.7, 0.9, 0.72, 0.92, 0.75, 0.75, 0.75],
          }}
          transition={{
            scale: { duration: hasUnread ? 1.6 : 1.8, repeat: Infinity, repeatDelay: 0.7, ease: 'easeInOut', times: [0, 0.12, 0.22, 0.34, 0.46, 0.7, 1] },
            opacity: { duration: hasUnread ? 1.6 : 1.8, repeat: Infinity, repeatDelay: 0.7, ease: 'easeInOut', times: [0, 0.12, 0.22, 0.34, 0.46, 0.7, 1] },
          }}
          style={{
            background: 'radial-gradient(circle, rgba(147,197,253,0.32) 0%, rgba(191,219,254,0.14) 50%, transparent 75%)',
            filter: 'blur(11px)',
          }}
        />
        {/* Hover glow layer */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          initial={{ opacity: 0, scale: 1.2 }}
          whileHover={{ opacity: 1, scale: 1.6 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{
            background: 'radial-gradient(circle, rgba(99,163,255,0.22) 0%, rgba(147,197,253,0.10) 55%, transparent 78%)',
            filter: 'blur(14px)',
          }}
        />

        <motion.button
          onClick={onClick}
          className="relative w-full h-full rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={isOpen ? { scale: 0, opacity: 0 } : {
            scale: hasUnread
              ? [1, 1.08, 0.97, 1.12, 1, 1, 1]
              : [1, 1.05, 0.97, 1.08, 1, 1, 1],
            opacity: 1,
          }}
          transition={isOpen ? { duration: 0.3 } : {
            scale: {
              duration: hasUnread ? 1.6 : 1.8,
              repeat: Infinity,
              repeatDelay: 0.7,
              ease: 'easeInOut',
              times: [0, 0.12, 0.22, 0.34, 0.46, 0.7, 1],
            },
            opacity: { duration: 0.3 },
          }}
        >
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b46b5577ecbba8be7169e0/85330c65e_Hereforyou.png"
            alt="Assis"
            className="w-full h-full object-contain"
            style={{ filter: 'drop-shadow(0 3px 8px rgba(59,130,246,0.18)) drop-shadow(0 1px 3px rgba(0,0,0,0.06))' }}
          />
        </motion.button>

        {/* Unread badge - disabled */}
      </div>
    </div>
  );
}