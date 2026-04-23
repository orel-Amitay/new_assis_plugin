import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle2, Clock, ChevronDown, ChevronUp, RefreshCw, MessageCircle } from 'lucide-react';
import CourierMap from './CourierMap';

// --- Mock order data ---
const MOCK_ORDERS = {
  '12345': {
    orderNumber: '12345',
    date: '8 במרץ 2026',
    status: 'בדרך אלייך',
    statusKey: 'shipped',
    estimatedDelivery: '14 במרץ 2026',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop',
    summary: 'ספה 3 מושבים + שולחן סלון',
    products: [
      {
        name: 'ספה 3 מושבים ריו',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=120&h=90&fit=crop',
        qty: 1,
        variant: 'בד אפור בהיר',
        price: '₪2,890',
      },
      {
        name: 'שולחן סלון אורן',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&h=90&fit=crop',
        qty: 1,
        variant: 'עץ טבעי',
        price: '₪690',
      },
    ],
    shipmentInfo: 'נשלחה ב-10 במרץ. מספר מעקב: IL-789456123',
  },
  '99999': {
    orderNumber: '99999',
    date: '1 במרץ 2026',
    status: 'סופקה',
    statusKey: 'delivered',
    estimatedDelivery: null,
    thumbnail: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=80&h=80&fit=crop',
    summary: 'כורסת נוח + מנורת עמידה',
    products: [
      {
        name: 'כורסת נוח בוסטון',
        image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=120&h=90&fit=crop',
        qty: 1,
        variant: 'עור חום',
        price: '₪1,490',
      },
    ],
    shipmentInfo: 'סופקה ב-5 במרץ.',
  },
};

const STATUS_STYLES = {
  received:  { label: 'התקבלה',       bg: '#F3F4F6',  text: '#6B7280',   Icon: Clock        },
  processing:{ label: 'בטיפול',       bg: '#F3F4F6',  text: '#6B7280',    Icon: RefreshCw    },
  shipped:   { label: 'בדרך אלייך',   bg: '#D9E6FB',  text: '#026EE7', Icon: Truck        },
  delivered: { label: 'סופקה',        bg: '#F3F4F6',  text: '#6B7280',  Icon: CheckCircle2 },
};

function StatusBadge({ statusKey }) {
  const s = STATUS_STYLES[statusKey] || STATUS_STYLES.received;
  const IconComponent = s.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium" style={{ backgroundColor: s.bg, color: s.text }}>
      <IconComponent size={11} style={{ color: s.text, opacity: 0.7 }} />
      {s.label}
    </span>
  );
}

function OrderResult({ order, onReset, onHuman }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="mt-2 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      {/* Summary row */}
      <button
        onClick={() => setExpanded(v => !v)}
        className="w-full flex items-center gap-3 px-3 py-2.5 bg-white hover:bg-gray-50/40 transition-colors"
      >
        <img
          src={order.thumbnail}
          alt=""
          className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
          style={{ border: '1px solid #EBEBF0' }}
        />
        <div className="flex-1 text-right min-w-0">
          <div className="flex items-center gap-2 justify-between mb-0.5">
            <StatusBadge statusKey={order.statusKey} />
            <span className="text-[9px]" style={{ color: '#9CA3AF' }}>#{order.orderNumber}</span>
          </div>
          <p className="text-[11px] font-medium" style={{ color: '#1F2937' }}>{order.summary}</p>
          <p className="text-[10px] mt-0.5" style={{ color: '#9CA3AF' }}>{order.date}</p>
        </div>
        <div className="flex-shrink-0" style={{ color: '#D1D5DB' }}>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>

      {/* Estimated delivery row */}
      {order.estimatedDelivery && (
        <div className="px-3 py-2 flex items-center gap-2 flex-shrink-0" style={{ borderTop: '1px solid #EBEBF0', backgroundColor: '#FFFFFF' }}>
          <Truck size={12} style={{ color: '#026EE7', opacity: 0.7, flexShrink: 0 }} />
          <p className="text-[10px] font-normal" style={{ color: '#6B7280' }}>משלוח משוער: <span style={{ color: '#1F2937', fontWeight: 500 }}>{order.estimatedDelivery}</span></p>
        </div>
      )}

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
            style={{ borderTop: '1px solid #EBEBF0' }}
          >
            <div className="px-3 py-2.5 space-y-2" style={{ backgroundColor: '#FFFFFF' }}>
              {/* Live courier map — only for active shipments */}
              {order.statusKey === 'shipped' && <CourierMap />}

              {/* Products */}
              {order.products.map((p, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    style={{ border: '1px solid #EBEBF0' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium" style={{ color: '#1F2937' }}>{p.name}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#9CA3AF' }}>{p.variant} · כמות: {p.qty}</p>
                  </div>
                  <span className="text-[11px] font-medium flex-shrink-0" style={{ color: '#1F2937' }}>{p.price}</span>
                </div>
              ))}

              {/* Divider before shipment info */}
              {order.shipmentInfo && order.products.length > 0 && (
                <div style={{ borderTop: '1px solid #EBEBF0', margin: '0.5rem 0' }} />
              )}

              {/* Shipment info */}
              {order.shipmentInfo && (
                <div className="flex items-start gap-2 pt-0.5">
                  <Truck size={11} style={{ color: '#026EE7', opacity: 0.6, flexShrink: 0, marginTop: '2px' }} />
                  <p className="text-[10px] font-normal" style={{ color: '#6B7280' }}>{order.shipmentInfo}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="px-3 py-2.5 flex items-center gap-2" style={{ borderTop: '1px solid #EBEBF0' }}>
        <button
          onClick={onHuman}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#EBEBF0'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#F3F4F6'}
        >
          <MessageCircle size={10} />
          דברי עם נציג
        </button>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] font-medium transition-all"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#EBEBF0'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#F3F4F6'}
        >
          <RefreshCw size={10} />
          הזמנה אחרת
        </button>
      </div>
    </motion.div>
  );
}

function OrderStatusInstruction() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mt-1 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      <div className="px-3 py-2.5 flex items-start gap-2">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F0F4F8' }}>
          <Package size={13} style={{ color: '#026EE7', opacity: 0.7 }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-medium" style={{ color: '#1F2937' }}>בדיקת סטטוס הזמנה</p>
          <p className="text-[11px] mt-1 leading-relaxed font-normal" style={{ color: '#6B7280' }}>כדי לאתר את ההזמנה, הזיני מספר הזמנה וטלפון או מייל ששימשו בעת ההזמנה.</p>
        </div>
      </div>
    </motion.div>
  );
}

function OrderStatusFormInputs({ onSubmit }) {
  const [orderNum, setOrderNum] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!orderNum.trim() || !contact.trim() || submitted) return;
    setSubmitted(true);
    // Bubble up to ChatInterface with the raw input — no lookup here
    onSubmit({ orderNum: orderNum.trim(), contact: contact.trim() });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="mt-1.5 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif]"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      <form onSubmit={handleSubmit} className="px-3 py-2.5 space-y-2">
        {/* Order number field */}
        <motion.input
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.25 }}
          type="text"
          placeholder="מספר הזמנה"
          value={orderNum}
          onChange={e => setOrderNum(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] text-gray-900 focus:outline-none focus:ring-1.5 focus:border-blue-300 transition-all font-normal font-['Inter',system-ui,-apple-system,sans-serif]"
          style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937' }}
        />

        {/* Contact field */}
        <motion.input
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.25 }}
          type="text"
          placeholder="טלפון או מייל"
          value={contact}
          onChange={e => setContact(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] text-gray-900 focus:outline-none focus:ring-1.5 focus:border-blue-300 transition-all font-normal font-['Inter',system-ui,-apple-system,sans-serif]"
          style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', direction: 'ltr', textAlign: 'right', color: '#1F2937' }}
        />

        {/* Submit button */}
        <motion.button
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.25 }}
          type="submit"
          disabled={!orderNum.trim() || !contact.trim() || submitted}
          className="w-[calc(100%+6px)] mx-[-3px] py-2 rounded-lg text-[11px] font-medium text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 hover:shadow-md active:scale-95 font-['Inter',system-ui,-apple-system,sans-serif]"
          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.14)' }}
        >
          {submitted ? (
            <>
              <svg className="animate-spin w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              שולחת
            </>
          ) : 'בדקי הזמנה'}
        </motion.button>
      </form>
    </motion.div>
  );
}

// Exported for use in ChatInterface when rendering the result card
export { OrderResult, MOCK_ORDERS };

export default function OrderStatusFlow({ onSubmit }) {
  return (
    <div className="flex flex-col gap-0">
      <OrderStatusInstruction />
      <OrderStatusFormInputs onSubmit={onSubmit} />
    </div>
  );
}