import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle2, LogIn, UserPlus, MessageSquarePlus, Package, Settings, LogOut, Search, Edit } from 'lucide-react';

/**
 * Props:
 *   userIdentity: { status: 'guest'|'verified', name, contact }
 *   onNewChat()
 *   onMenuAction(action: 'login' | 'signup' | 'my_orders' | 'my_details' | 'logout' | 'new_chat' | 'check_order' | 'edit_details')
 */
export default function AccountMenu({ onNewChat, userIdentity, onMenuAction, onOpenDrawer }) {
  const isVerified = userIdentity?.status === 'verified';
  const displayLabel = isVerified && userIdentity?.name ? userIdentity.name : 'אורח';

  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAction = (action) => {
    setOpen(false);
    if (action === 'new_chat') {
      onNewChat();
    } else if (onMenuAction) {
      onMenuAction(action);
    }
  };

  const guestItems = [
    { id: 'login', label: 'התחברות', Icon: LogIn },
    { id: 'signup', label: 'יצירת חשבון', Icon: UserPlus },
    { id: 'divider' },
    { id: 'new_chat', label: 'התחל צ׳אט חדש', Icon: MessageSquarePlus },
  ];

  const verifiedItems = [
    { id: 'my_orders', label: 'ההזמנות שלי', Icon: Package },
    { id: 'check_order', label: 'בדיקת הזמנה חדשה', Icon: Search },
    { id: 'divider' },
    { id: 'my_details', label: 'הפרטים שלי', Icon: Settings },
    { id: 'edit_details', label: 'עריכת פרטים', Icon: Edit },
    { id: 'divider2' },
    { id: 'new_chat', label: 'צ׳אט חדש', Icon: MessageSquarePlus },
    { id: 'logout', label: 'התנתקות', Icon: LogOut },
  ];

  const items = isVerified ? verifiedItems : guestItems;

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        onClick={() => isVerified && onOpenDrawer ? onOpenDrawer() : setOpen(v => !v)}
        className="flex items-center gap-1 px-1.5 py-0.5 rounded-full hover:bg-gray-100 transition-colors"
        aria-label="Account menu"
      >
        <UserCircle2
          className="w-4 h-4 flex-shrink-0"
          style={{ color: open || isVerified ? '#026EE7' : '#9CA3AF' }}
        />
        <span
          className="text-[9px] font-medium leading-none"
          style={{ color: isVerified ? '#026EE7' : '#9CA3AF' }}
        >
          {displayLabel}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-9 z-50 bg-white rounded-2xl overflow-hidden"
            style={{
              width: 200,
              border: '1px solid #EBEBF0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)',
              direction: 'rtl',
            }}
          >
            {isVerified && (
              <div className="px-3.5 py-2 border-b border-gray-50">
                <p className="text-[10px] text-gray-400 font-medium">מחובר כ</p>
                <p className="text-[12px] font-semibold" style={{ color: '#026EE7' }}>{userIdentity.name}</p>
              </div>
            )}
            <div className="py-1.5">
              {items.map((item) =>
                item.id === 'divider' || item.id === 'divider2' ? (
                  <div key={item.id} style={{ borderTop: '1px solid #F3F4F6', margin: '4px 0' }} />
                ) : (
                  <button
                    key={item.id}
                    onClick={() => handleAction(item.id)}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-right hover:bg-gray-50 transition-colors"
                  >
                    <item.Icon
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: item.id === 'logout' ? '#EF4444' : item.id === 'new_chat' ? '#026EE7' : '#6B7280' }}
                    />
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: item.id === 'logout' ? '#EF4444' : item.id === 'new_chat' ? '#026EE7' : '#374151' }}
                    >
                      {item.label}
                    </span>
                  </button>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}