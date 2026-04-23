import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCircle2 } from 'lucide-react';

function GoogleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

/**
 * Compact in-chat form for creating an account.
 * mode: 'signup' | 'login'
 * onSubmit({ firstName, phone, email? }) for signup
 * onSubmit({ phone }) for login
 * onUserAction(text) — inject user bubble
 * onCancel()
 */
export default function InChatAccountForm({ mode = 'signup', onSubmit, onUserAction, onCancel }) {
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    if (mode === 'signup') {
      if (!firstName.trim()) return;
      const bubbleText = `יצירת חשבון\nשם: ${firstName.trim()}\nטלפון: ${phone.trim()}`;
      if (onUserAction) onUserAction(bubbleText);
      onSubmit({ firstName: firstName.trim(), phone: phone.trim(), email: email.trim() || null });
    } else {
      if (onUserAction) onUserAction(`בדיקת חשבון\nטלפון: ${phone.trim()}`);
      onSubmit({ phone: phone.trim() });
    }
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
      <div className="px-3 pt-2.5 pb-1 flex items-center gap-2">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#EFF6FF' }}>
          <UserCircle2 className="w-3.5 h-3.5" style={{ color: '#026EE7' }} />
        </div>
        <p className="text-[11px] font-semibold" style={{ color: '#026EE7' }}>
          {mode === 'signup' ? 'יצירת חשבון' : 'התחברות'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="px-3 pb-2.5 flex flex-col gap-2 mt-1">
        {mode === 'signup' && (
          <input
            type="text"
            placeholder="שם פרטי *"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            required
            className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
            style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'rtl' }}
          />
        )}
        <input
          type="tel"
          placeholder="טלפון *"
          value={phone}
          onChange={e => setPhone(e.target.value.replace(/[^\d-]/g, ''))}
          required
          className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
          style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'ltr', textAlign: 'right' }}
        />
        {mode === 'signup' && (
          <input
            type="email"
            placeholder="אימייל (אופציונלי)"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
            style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'ltr', textAlign: 'right' }}
          />
        )}
        <div className="flex items-center gap-2 mt-0.5">
          <button
            type="submit"
            className="px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
          >
            {mode === 'signup' ? 'המשך' : 'בדקו'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-100"
            style={{ color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
          >
            ביטול
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 h-px" style={{ backgroundColor: '#F3F4F6' }} />
          <span className="text-[9px]" style={{ color: '#9CA3AF' }}>או</span>
          <div className="flex-1 h-px" style={{ backgroundColor: '#F3F4F6' }} />
        </div>

        {/* Google button */}
        <button
          type="button"
          onClick={() => {
            if (onUserAction) onUserAction('המשך עם Google');
            if (onSubmit) onSubmit({ google: true });
          }}
          className="flex items-center justify-center gap-2 w-full py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-50 active:scale-95"
          style={{ border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF', color: '#374151' }}
        >
          <GoogleIcon />
          המשיכו עם Google
        </button>
      </form>
    </motion.div>
  );
}