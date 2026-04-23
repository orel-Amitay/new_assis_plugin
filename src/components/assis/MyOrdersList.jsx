import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, CheckCircle2, Clock, RefreshCw, ChevronDown, ChevronUp, MessageCircle, RotateCcw, AlertCircle, MapPin, HelpCircle } from 'lucide-react';
import CourierMap from './CourierMap';

// Mock orders for a logged-in user
export const USER_MOCK_ORDERS = [
  {
    id: 1,
    orderNumber: '12345',
    date: '8 במרץ 2026',
    status: 'בדרך אלייך',
    statusKey: 'shipped',
    estimatedDelivery: '14 במרץ 2026',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop',
    summary: 'ספה 3 מושבים + שולחן סלון',
    products: [
      { id: 1, name: 'ספה 3 מושבים ריו', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=120&h=90&fit=crop', qty: 1, variant: 'בד אפור בהיר', price: 2890 },
      { id: 2, name: 'שולחן סלון אורן', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&h=90&fit=crop', qty: 1, variant: 'עץ טבעי', price: 690 },
    ],
    items: [
      { id: 1, name: 'ספה 3 מושבים ריו', price: 2890 },
      { id: 2, name: 'שולחן סלון אורן', price: 690 },
    ],
    shipmentInfo: 'נשלחה ב-10 במרץ. מספר מעקב: IL-789456123',
  },
  {
    id: 2,
    orderNumber: '12378',
    date: '1 במרץ 2026',
    status: 'סופקה',
    statusKey: 'delivered',
    estimatedDelivery: null,
    thumbnail: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=80&h=80&fit=crop',
    summary: 'כורסת נוח + מנורת עמידה',
    products: [
      { id: 3, name: 'כורסת נוח בוסטון', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=120&h=90&fit=crop', qty: 1, variant: 'עור חום', price: 1490 },
    ],
    items: [
      { id: 3, name: 'כורסת נוח בוסטון', price: 1490 },
    ],
    shipmentInfo: 'סופקה ב-5 במרץ.',
  },
];

const STATUS_STYLES = {
  received:   { label: 'התקבלה',     bg: '#F3F4F6', text: '#6B7280', Icon: Clock },
  processing: { label: 'בטיפול',     bg: '#F3F4F6', text: '#6B7280', Icon: RefreshCw },
  shipped:    { label: 'בדרך אלייך', bg: '#D9E6FB', text: '#026EE7', Icon: Truck },
  delivered:  { label: 'סופקה',      bg: '#DCFCE7', text: '#16A34A', Icon: CheckCircle2 },
};

function StatusBadge({ statusKey }) {
  const s = STATUS_STYLES[statusKey] || STATUS_STYLES.received;
  const IconComponent = s.Icon;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ backgroundColor: s.bg, color: s.text }}>
      <IconComponent size={10} />
      {s.label}
    </span>
  );
}

function OrderCard({ order, onAction }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: '#FFFFFF', border: '1px solid #EBEBF0', boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)' }}
    >
      {/* Summary row */}
      <button
        onClick={() => setExpanded(v => !v)}
        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50/40 transition-colors"
      >
        <img src={order.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" style={{ border: '1px solid #EBEBF0' }} />
        <div className="flex-1 text-right min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <StatusBadge statusKey={order.statusKey} />
            <span className="text-[9px]" style={{ color: '#9CA3AF' }}>#{order.orderNumber}</span>
          </div>
          <p className="text-[11px] font-medium truncate" style={{ color: '#1F2937' }}>{order.summary}</p>
          <p className="text-[10px] mt-0.5" style={{ color: '#9CA3AF' }}>{order.date}</p>
        </div>
        <div className="flex-shrink-0" style={{ color: '#D1D5DB' }}>
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </div>
      </button>

      {/* Expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
            style={{ borderTop: '1px solid #EBEBF0' }}
          >
            <div className="px-3 py-2.5 space-y-2">
              {order.statusKey === 'shipped' && <CourierMap />}
              {order.products.map((p, i) => (
                <div key={i} className="flex items-start gap-2">
                  <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" style={{ border: '1px solid #EBEBF0' }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium" style={{ color: '#1F2937' }}>{p.name}</p>
                    <p className="text-[10px]" style={{ color: '#9CA3AF' }}>{p.variant} · {p.qty}</p>
                  </div>
                  <span className="text-[10px] font-medium flex-shrink-0" style={{ color: '#1F2937' }}>{p.price}</span>
                </div>
              ))}
              {order.shipmentInfo && (
                <div className="flex items-start gap-1.5 pt-1" style={{ borderTop: '1px solid #EBEBF0' }}>
                  <Truck size={11} style={{ color: '#026EE7', opacity: 0.6, flexShrink: 0, marginTop: 2 }} />
                  <p className="text-[10px]" style={{ color: '#6B7280' }}>{order.shipmentInfo}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action buttons */}
      <div className="px-3 py-2 flex items-center gap-1.5 flex-wrap" style={{ borderTop: '1px solid #EBEBF0' }}>
        <button
          onClick={() => onAction('shipping_status', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#026EE7', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}
        >
          <Truck size={9} />
          סטטוס משלוח
        </button>
        <button
          onClick={() => onAction('return', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <RotateCcw size={9} />
          החזרה / החלפה
        </button>
        <button
          onClick={() => onAction('defect', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <AlertCircle size={9} />
          מוצר פגום
        </button>
        <button
          onClick={() => onAction('address', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <MapPin size={9} />
          שינוי כתובת
        </button>
        <button
          onClick={() => onAction('question', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <HelpCircle size={9} />
          שאלה
        </button>
        <button
          onClick={() => onAction('human', order)}
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium transition-all hover:opacity-80"
          style={{ color: '#6B7280', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}
        >
          <MessageCircle size={9} />
          דברו עם נציג
        </button>
      </div>
    </motion.div>
  );
}

/**
 * Props:
 *   onAction(type: 'shipping_status'|'return'|'defect'|'address'|'question'|'human', order)
 */
export default function MyOrdersList({ onAction }) {
  return (
    <div className="flex flex-col gap-2 mt-1.5" style={{ direction: 'rtl' }}>
      {USER_MOCK_ORDERS.map((order, i) => (
        <motion.div
          key={order.orderNumber}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrderCard order={order} onAction={onAction} />
        </motion.div>
      ))}
    </div>
  );
}