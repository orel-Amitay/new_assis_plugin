import React, { useState, useEffect, useRef } from 'react';
import MockEcommerceSite from '@/components/demo/MockEcommerceSite';
import FloatingHeartButton from '@/components/assis/FloatingHeartButton';
import AssisPlugin from '@/components/assis/AssisPlugin';

// Proactive chat configuration
const PROACTIVE_CONFIG = {
  enabled: true,
  inactivityDelay: 10000, // 10 seconds for demo (use 30000+ for production)
  proactiveMessage: "היי! 👋 שמתי לב שאת גולשת באתר. יש משהו שאני יכולה לעזור לך למצוא?"
};

export default function Home() {
  const [isPluginOpen, setIsPluginOpen] = useState(false);
  const [bubbleKey, setBubbleKey] = useState(0);
  const [scenario, setScenario] = useState('businessHours'); // 'businessHours' or 'outsideHours'
  const [proactiveTriggered, setProactiveTriggered] = useState(false);
  const [quickActionMessage, setQuickActionMessage] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const inactivityTimerRef = useRef(null);
  const hasInteractedRef = useRef(false);

  // Proactive chat logic - trigger after inactivity
  useEffect(() => {
    if (!PROACTIVE_CONFIG.enabled || hasInteractedRef.current || isPluginOpen) {
      return;
    }

    const resetTimer = () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }

      inactivityTimerRef.current = setTimeout(() => {
        if (!hasInteractedRef.current && !isPluginOpen) {
          setProactiveTriggered(true);
          setUnreadCount(1);
        }
      }, PROACTIVE_CONFIG.inactivityDelay);
    };

    const handleActivity = () => {
      if (!hasInteractedRef.current) {
        resetTimer();
      }
    };

    // Track user activity
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('click', handleActivity);
    window.addEventListener('keypress', handleActivity);

    // Start initial timer
    resetTimer();

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('keypress', handleActivity);
    };
  }, [isPluginOpen]);

  const handlePluginOpen = () => {
    hasInteractedRef.current = true;
    setIsPluginOpen(true);
    setUnreadCount(0);
  };

  const handleQuickAction = (action) => {
    const actionMessages = {
      consultation: 'התייעצות',
      order: 'סטטוס הזמנה',
      exchange: 'החלפות / החזרות',
    };
    hasInteractedRef.current = true;
    setProactiveTriggered(false);
    setUnreadCount(0);
    setQuickActionMessage(actionMessages[action.id] || null);
  };

  const handlePluginClose = () => {
    setIsPluginOpen(false);
    setProactiveTriggered(false);
    setQuickActionMessage(null);
  };

  return (
    <div className="relative">
      {/* Mock eCommerce Website */}
      <MockEcommerceSite />
      
      {/* External Demo Toggle */}
      <div className="bg-zinc-50 px-4 py-3 rounded-2xl fixed bottom-6 left-6 z-50 backdrop-blur-sm border border-gray-200 shadow-xl">
        <div className="flex items-center gap-3" style={{ direction: 'rtl' }}>
          <span className="text-xs font-medium text-gray-600">דמו:</span>
          <button
            onClick={() => setScenario('businessHours')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            scenario === 'businessHours' ?
            'bg-green-500 text-white shadow-sm' :
            'bg-gray-100 text-gray-600 hover:bg-gray-200'}`
            }>

            שעות פעילות
          </button>
          <button
            onClick={() => setScenario('outsideHours')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            scenario === 'outsideHours' ?
            'bg-orange-500 text-white shadow-sm' :
            'bg-gray-100 text-gray-600 hover:bg-gray-200'}`
            }>

            לא בשעות פעילות
          </button>
        </div>
      </div>
      
      {/* DEV: Replay bubble intro */}
      <button
        onClick={() => setBubbleKey(k => k + 1)}
        className="fixed top-4 right-4 z-50 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-full shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-150"
      >
        ↺ Replay Bubble Intro
      </button>

      {/* Assis Plugin Components */}
      <FloatingHeartButton
        key={bubbleKey}
        onClick={handlePluginOpen}
        isOpen={isPluginOpen}
        onQuickAction={handleQuickAction}
        unreadCount={unreadCount} />

      
      <AssisPlugin
        isOpen={isPluginOpen}
        onClose={handlePluginClose}
        scenario={scenario}
        proactiveMessage={quickActionMessage || (proactiveTriggered ? PROACTIVE_CONFIG.proactiveMessage : null)} />

    </div>);

}