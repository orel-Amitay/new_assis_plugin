import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, MessageSquare, User, ChevronLeft, ChevronRight, Truck, CheckCircle2, Clock, RefreshCw, MessageCircle } from 'lucide-react';

// Mock saved conversations
const SAVED_CONVERSATIONS = [
  { id: 1, brand: 'Roomi', preview: 'בדקנו את סטטוס ההזמנה שלך...', timestamp: 'היום, 14:32' },
  { id: 2, brand: 'Cybex', preview: 'שאלה על מדיניות החזרה', timestamp: 'אתמול' },
  { id: 3, brand: 'Sharp', preview: 'בעיה עם מוצר שהתקבל', timestamp: '10 במרץ' },
];

/**
 * Props:
 *   isOpen: boolean
 *   onClose()
 *   userIdentity: { status, name, contact }
 *   onMenuAction(action)  — reuse same actions as AccountMenu
 *   onOpenConversation(conv)
 *   onUserAction(text)    — optional callback to inject message into chat
 */
// Mock orders data
const MOCK_ORDERS = [
  {
    id: 1,
    num: '#12345',
    summary: 'ספה 3 מושבים + שולחן סלון',
    date: '8 במרץ 2026',
    status: 'בדרך אלייך',
    statusKey: 'shipped',
    statusColor: '#026EE7',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop',
    products: [
      { name: 'ספה 3 מושבים ריו', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=120&h=90&fit=crop', variant: 'בד אפור בהיר', price: '₪2,890' },
      { name: 'שולחן סלון אורן', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&h=90&fit=crop', variant: 'עץ טבעי', price: '₪690' },
    ],
    shipmentInfo: 'נשלחה ב-10 במרץ. מספר מעקב: IL-789456123',
    estimatedDelivery: '14 במרץ 2026',
  },
  {
    id: 2,
    num: '#12378',
    summary: 'כורסת נוח + מנורת עמידה',
    date: '1 במרץ 2026',
    status: 'סופקה',
    statusKey: 'delivered',
    statusColor: '#16A34A',
    thumbnail: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=80&h=80&fit=crop',
    products: [
      { name: 'כורסת נוח בוסטון', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=120&h=90&fit=crop', variant: 'עור חום', price: '₪1,490' },
    ],
    shipmentInfo: 'סופקה ב-5 במרץ.',
  },
];

const STATUS_ICONS = {
  shipped: { Icon: Truck, color: '#026EE7' },
  delivered: { Icon: CheckCircle2, color: '#16A34A' },
  processing: { Icon: RefreshCw, color: '#6B7280' },
  received: { Icon: Clock, color: '#6B7280' },
};

export default function AccountDrawer({ isOpen, onClose, userIdentity, onMenuAction, onOpenConversation, onUserAction }) {
  const [activeTab, setActiveTab] = React.useState('orders');
  const [selectedOrderId, setSelectedOrderId] = React.useState(null);

  const tabs = [
    { id: 'orders', label: 'הזמנות שלי', Icon: Package },
    { id: 'chats', label: 'שיחות שמורות', Icon: MessageSquare },
    { id: 'details', label: 'הפרטים שלי', Icon: User },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-40"
            style={{ backgroundColor: 'rgba(0,0,0,0.18)' }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 z-50 flex flex-col bg-white"
            style={{ width: '85%', maxWidth: 320, direction: 'rtl', boxShadow: '-4px 0 20px rgba(0,0,0,0.08)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid #EBEBF0' }}>
              <div>
                <p className="text-[12px] font-semibold" style={{ color: '#1F2937' }}>{userIdentity?.name || 'החשבון שלי'}</p>
                {userIdentity?.contact && (
                  <p className="text-[10px]" style={{ color: '#9CA3AF' }}>{userIdentity.contact}</p>
                )}
              </div>
              <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                <X size={14} style={{ color: '#9CA3AF' }} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex" style={{ borderBottom: '1px solid #EBEBF0' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 flex flex-col items-center gap-0.5 py-2 text-[9px] font-medium transition-colors"
                  style={{ color: activeTab === tab.id ? '#026EE7' : '#9CA3AF', borderBottom: activeTab === tab.id ? '2px solid #026EE7' : '2px solid transparent' }}
                >
                  <tab.Icon size={13} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'orders' && !selectedOrderId && (
                <div className="space-y-2">
                  {MOCK_ORDERS.map(order => (
                    <button
                      key={order.id}
                      onClick={() => setSelectedOrderId(order.id)}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 transition-colors text-right"
                      style={{ border: '1px solid #EBEBF0' }}
                    >
                      <ChevronLeft size={13} style={{ color: '#D1D5DB', flexShrink: 0 }} />
                      <div className="flex-1 mr-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: order.statusColor === '#026EE7' ? '#EFF6FF' : '#DCFCE7', color: order.statusColor }}>{order.status}</span>
                          <span className="text-[10px] font-semibold" style={{ color: '#6B7280' }}>{order.num}</span>
                        </div>
                        <p className="text-[11px] font-medium mt-1 truncate" style={{ color: '#1F2937' }}>{order.summary}</p>
                        <p className="text-[10px]" style={{ color: '#9CA3AF' }}>{order.date}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'orders' && selectedOrderId && (
                <motion.div
                  key="order-details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  {(() => {
                    const order = MOCK_ORDERS.find(o => o.id === selectedOrderId);
                    if (!order) return null;
                    const statusIcon = STATUS_ICONS[order.statusKey] || STATUS_ICONS.received;
                    const StatusIcon = statusIcon.Icon;

                    return (
                      <>
                        {/* Back button */}
                        <button
                          onClick={() => setSelectedOrderId(null)}
                          className="flex items-center gap-1.5 text-[11px] font-medium px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                          style={{ color: '#026EE7' }}
                        >
                          <ChevronRight size={13} />
                          חזרה להזמנות
                        </button>

                        {/* Order header */}
                        <div className="px-3 py-2.5 rounded-2xl" style={{ backgroundColor: '#F9FAFB', border: '1px solid #EBEBF0' }}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1" style={{ backgroundColor: order.statusColor === '#026EE7' ? '#EFF6FF' : '#DCFCE7', color: order.statusColor }}>
                              <StatusIcon size={10} />
                              {order.status}
                            </span>
                            <span className="text-[11px] font-semibold" style={{ color: '#1F2937' }}>{order.num}</span>
                          </div>
                          <p className="text-[12px] font-medium" style={{ color: '#1F2937' }}>{order.summary}</p>
                          <p className="text-[10px] mt-0.5" style={{ color: '#9CA3AF' }}>{order.date}</p>
                          {order.estimatedDelivery && (
                            <p className="text-[10px] mt-1.5 px-2 py-1 rounded-lg" style={{ backgroundColor: '#EFF6FF', color: '#026EE7' }}>
                              משלוח צפוי: {order.estimatedDelivery}
                            </p>
                          )}
                        </div>

                        {/* Products */}
                        <div className="space-y-2">
                          {order.products.map((p, i) => (
                            <div key={i} className="flex items-start gap-2 p-2.5 rounded-2xl" style={{ backgroundColor: '#F9FAFB', border: '1px solid #EBEBF0' }}>
                              <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" style={{ border: '1px solid #EBEBF0' }} />
                              <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-medium" style={{ color: '#1F2937' }}>{p.name}</p>
                                <p className="text-[10px]" style={{ color: '#9CA3AF' }}>{p.variant}</p>
                                <p className="text-[10px] font-semibold mt-0.5" style={{ color: '#1F2937' }}>{p.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Shipment info */}
                        {order.shipmentInfo && (
                          <div className="flex items-start gap-1.5 p-2.5 rounded-2xl" style={{ backgroundColor: '#F9FAFB', border: '1px solid #EBEBF0' }}>
                            <Truck size={12} style={{ color: '#026EE7', flexShrink: 0, marginTop: 1 }} />
                            <p className="text-[10px]" style={{ color: '#6B7280' }}>{order.shipmentInfo}</p>
                          </div>
                        )}

                        {/* Chat CTA */}
                        <button
                          onClick={() => {
                            onUserAction(`פתח הזמנה ${order.num}`);
                            onMenuAction('my_orders');
                            onClose();
                            setSelectedOrderId(null);
                          }}
                          className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-[11px] font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
                        >
                          <MessageCircle size={12} />
                          פתחו בצ'אט
                        </button>
                      </>
                    );
                  })()}
                </motion.div>
              )}

              {activeTab === 'chats' && (
                <div className="space-y-2">
                  {SAVED_CONVERSATIONS.map(conv => (
                    <button
                      key={conv.id}
                      onClick={() => { onOpenConversation && onOpenConversation(conv); onClose(); }}
                      className="w-full flex items-center gap-2.5 p-3 rounded-2xl hover:bg-gray-50 transition-colors text-right"
                      style={{ border: '1px solid #EBEBF0' }}
                    >
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#EFF6FF' }}>
                        <MessageSquare size={13} style={{ color: '#026EE7' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px]" style={{ color: '#9CA3AF' }}>{conv.timestamp}</span>
                          <p className="text-[11px] font-semibold" style={{ color: '#1F2937' }}>{conv.brand}</p>
                        </div>
                        <p className="text-[10px] truncate mt-0.5" style={{ color: '#9CA3AF' }}>{conv.preview}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'details' && (
                <div className="space-y-3">
                  {[
                    { label: 'שם מלא', value: userIdentity?.name || '—' },
                    { label: 'טלפון', value: userIdentity?.contact || '—' },
                  ].map(field => (
                    <div key={field.label} className="px-3 py-2.5 rounded-2xl" style={{ border: '1px solid #EBEBF0', backgroundColor: '#F9FAFB' }}>
                      <p className="text-[9px] font-medium uppercase tracking-wide mb-0.5" style={{ color: '#9CA3AF' }}>{field.label}</p>
                      <p className="text-[12px] font-medium" style={{ color: '#1F2937' }}>{field.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="px-4 py-3" style={{ borderTop: '1px solid #EBEBF0' }}>
              <button
                onClick={() => { onMenuAction('logout'); onClose(); }}
                className="w-full py-2 rounded-2xl text-[11px] font-medium transition-all hover:bg-red-50"
                style={{ color: '#EF4444', border: '1px solid #FEE2E2' }}
              >
                התנתקות
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}