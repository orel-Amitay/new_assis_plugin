import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle2, X } from 'lucide-react';
import VerificationCodeInput from './VerificationCodeInput';
import InChatAccountForm from './InChatAccountForm';

// ─── Mock utilities ──────────────────────────────────────────────
export function mockCheckAccount(contact) {
  const existingContacts = ['maya@example.com', '054-1234567', '0541234567'];
  return existingContacts.some(c => contact.toLowerCase().includes(c.toLowerCase()));
}

export function mockGetName(contact) {
  const names = { 'maya@example.com': 'Maya', '054-1234567': 'Orel', '0541234567': 'Orel' };
  for (const [key, name] of Object.entries(names)) {
    if (contact.toLowerCase().includes(key.toLowerCase())) return name;
  }
  return 'Orel'; // demo fallback
}

// Google icon SVG
function GoogleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

/**
 * accountContext:
 *   'order'        — guest looked up an order, offer to create/link account + order
 *   'order_login'  — guest order found + existing account → login to link
 *   'login'        — direct login from header (no order)
 *   'signup'       — direct signup; if duplicate detected, switches to login prompt
 *   'signup_duplicate' — signup attempted on existing phone, offer to login instead
 *   'whatsapp'     — user gave only a WhatsApp number, identity-only flow
 *   'save_chat'    — guest wants to save the current conversation
 *
 * Callbacks:
 *   onDismiss()
 *   onUserAction(text)                        — inject a user bubble with this text
 *   onLinked(contact, hasExisting, name)      — identity confirmed
 *   onVerificationRequested()                 — chat should show OTP prompt message from Assis
 */
export default function AccountLinkPrompt({
  contact,
  name: nameProp,
  hasExistingAccount,
  accountContext = 'order',
  initialStep = 'prompt',
  onDismiss,
  onLinked,
  onUserAction,
  onVerificationRequested,
}) {
  const [step, setStep] = useState(initialStep);
  const [resolvedContact, setResolvedContact] = useState(contact);
  const [resolvedName, setResolvedName] = useState(nameProp || mockGetName(contact));
  const [googleNoPhone, setGoogleNoPhone] = useState(false);

  const name = resolvedName || nameProp || mockGetName(contact);

  // ── CTA copy by context ───────────────────────────────────────
  let promptText, actionLabel;

  if (accountContext === 'login') {
    promptText = `מצאנו חשבון על המספר הזה 🙂\n\nרוצה להתחבר כ-${name}?`;
    actionLabel = 'התחברו';
  } else if (accountContext === 'signup_duplicate') {
    promptText = `נראה שכבר יש חשבון על המספר הזה 🙂\n\nרוצה להתחבר אליו במקום ליצור חשבון חדש?`;
    actionLabel = 'כן, התחברו';
  } else if (accountContext === 'order_login') {
    promptText = `שמנו לב שיש לך כבר חשבון Assis 🙂\n\nרוצה להתחבר ולשמור את ההזמנה והשיחה?`;
    actionLabel = 'התחברו';
  } else if (accountContext === 'save_chat') {
    promptText = 'רוצה ליצור חשבון כדי לשמור את השיחה שלך?';
    actionLabel = 'כן, צרו חשבון';
  } else if (hasExistingAccount) {
    promptText = `מצאנו חשבון על המספר הזה.\nרוצה להתחבר כ-${name}?`;
    actionLabel = 'כן, התחברו';
  } else if (accountContext === 'order') {
    promptText = 'רוצה ליצור חשבון מהפרטים שכבר הזנת?\nנחבר אליו גם את ההזמנה.';
    actionLabel = 'כן, צרו חשבון';
  } else {
    promptText = 'רוצה ליצור חשבון מהמספר הזה?';
    actionLabel = 'כן, צרו חשבון';
  }

  // ── User-bubble text when CTA clicked ─────────────────────────
  const getUserBubbleText = () => {
    const isLoginCtx = accountContext === 'login' || accountContext === 'order_login' || accountContext === 'signup_duplicate' || hasExistingAccount;
    if (isLoginCtx) return 'כן, התחברו';
    if (accountContext === 'order') return 'אני רוצה ליצור חשבון ולחבר את ההזמנה';
    if (accountContext === 'save_chat') return 'אני רוצה ליצור חשבון כדי לשמור את השיחה';
    return 'אני רוצה ליצור חשבון';
  };

  // Show Google button for login/signup contexts
  const showGoogleOption = ['login', 'signup', 'signup_duplicate', 'order_login', 'save_chat', 'whatsapp'].includes(accountContext) || !hasExistingAccount;

  // ── Handlers ──────────────────────────────────────────────────
  const handleCta = () => {
    if (onUserAction) onUserAction(getUserBubbleText());
    if (accountContext === 'save_chat' && !resolvedContact) {
      setStep('collect');
      return;
    }
    setStep('verify');
    setTimeout(() => {
      if (onVerificationRequested) onVerificationRequested();
    }, 50);
  };

  const handleDismiss = () => {
    if (onUserAction) onUserAction('לא עכשיו');
    if (onDismiss) onDismiss();
  };

  const handleGoogleLogin = () => {
    if (onUserAction) onUserAction('המשך עם Google');
    // Simulate Google OAuth — mock: returns name but no phone
    setGoogleNoPhone(true);
    setResolvedName('Maya (Google)');
    setStep('google_phone');
    setTimeout(() => {
      if (onVerificationRequested) onVerificationRequested();
    }, 50);
  };

  const handleGooglePhoneSubmit = ({ phone }) => {
    if (onUserAction) onUserAction(`מספר טלפון: ${phone}`);
    setResolvedContact(phone);
    // Finalize — treat as new/existing based on context
    setStep('done');
    if (onLinked) onLinked(phone, false, resolvedName);
  };

  const handleCollectSubmit = ({ firstName, phone }) => {
    setResolvedContact(phone);
    setResolvedName(firstName);
    if (onUserAction) onUserAction(`יצירת חשבון\nשם: ${firstName}\nטלפון: ${phone}`);
    setStep('verify');
    setTimeout(() => {
      if (onVerificationRequested) onVerificationRequested();
    }, 50);
  };

  const handleCodeSubmit = (code) => {
    if (onUserAction) onUserAction(`קוד אימות: ${code}`);
    setStep('done');
    if (onLinked) onLinked(resolvedContact, hasExistingAccount, resolvedName);
  };

  return (
    <AnimatePresence mode="wait">
      {step === 'prompt' && (
        <motion.div
          key="prompt"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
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
            <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#EFF6FF' }}>
              <UserCircle2 className="w-4 h-4" style={{ color: '#026EE7' }} />
            </div>
            <p className="text-[11px] leading-relaxed font-normal whitespace-pre-line" style={{ color: '#374151' }}>
              {promptText}
            </p>
          </div>
          <div className="px-3 pb-2.5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleCta}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
              >
                {actionLabel}
              </button>
              <button
                onClick={handleDismiss}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-100"
                style={{ color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
              >
                <X className="w-3 h-3" />
                לא עכשיו
              </button>
            </div>
            {showGoogleOption && (
              <button
                onClick={handleGoogleLogin}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-50 active:scale-95 self-start"
                style={{ border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF', color: '#374151' }}
              >
                <GoogleIcon />
                המשיכו עם Google
              </button>
            )}
          </div>
        </motion.div>
      )}

      {step === 'collect' && (
        <motion.div
          key="collect"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <InChatAccountForm
            mode="signup"
            onSubmit={handleCollectSubmit}
            onCancel={onDismiss}
          />
        </motion.div>
      )}

      {step === 'verify' && (
        <motion.div
          key="verify"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <VerificationCodeInput onSubmit={handleCodeSubmit} />
        </motion.div>
      )}

      {step === 'google_phone' && (
        <motion.div
          key="google_phone"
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
          <div className="px-3 pt-2.5 pb-1 flex items-center gap-2">
            <GoogleIcon />
            <p className="text-[11px] font-semibold" style={{ color: '#026EE7' }}>השלמת חשבון Google</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const val = e.target.phone.value.trim();
              if (val) handleGooglePhoneSubmit({ phone: val });
            }}
            className="px-3 pb-2.5 flex flex-col gap-2 mt-1"
          >
            <input
              name="phone"
              type="tel"
              placeholder="מספר טלפון *"
              required
              className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
              style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'ltr', textAlign: 'right' }}
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
              >
                אשרו
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all hover:bg-gray-100"
                style={{ color: '#9CA3AF', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
              >
                ביטול
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}