import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, ShoppingBag, Heart, MapPin, Package, Truck, CheckCircle2, 
  Clock, ChevronDown, ChevronUp, Plus, Trash2, Edit2, ArrowRight,
  Star, RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Mock Data ---
const MOCK_USER = {
  name: 'מאיה כהן',
  email: 'maya@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  memberSince: 'מרץ 2024',
};

const MOCK_ORDERS = [
  {
    id: '12345',
    date: '10 במרץ 2026',
    status: 'shipped',
    statusLabel: 'בדרך אלייך',
    total: '₪3,580',
    estimatedDelivery: '14 במרץ 2026',
    products: [
      { name: 'ספה 3 מושבים ריו', variant: 'בד אפור בהיר', price: '₪2,890', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop' },
      { name: 'שולחן סלון אורן', variant: 'עץ טבעי', price: '₪690', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=80&h=80&fit=crop' },
    ],
  },
  {
    id: '99999',
    date: '1 במרץ 2026',
    status: 'delivered',
    statusLabel: 'סופקה',
    total: '₪1,490',
    estimatedDelivery: null,
    products: [
      { name: 'כורסת נוח בוסטון', variant: 'עור חום', price: '₪1,490', image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=80&h=80&fit=crop' },
    ],
  },
  {
    id: '88123',
    date: '12 בינואר 2026',
    status: 'delivered',
    statusLabel: 'סופקה',
    total: '₪940',
    estimatedDelivery: null,
    products: [
      { name: 'מנורת עמידה נורדית', variant: 'שחור מט', price: '₪940', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=80&h=80&fit=crop' },
    ],
  },
];

const MOCK_FAVORITES = [
  { id: 1, name: 'ספה פינתית מרלין', price: '₪4,290', rating: 4.8, reviews: 42, image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=200&h=160&fit=crop' },
  { id: 2, name: 'מיטה זוגית טוסקנה', price: '₪3,100', rating: 4.6, reviews: 28, image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=200&h=160&fit=crop' },
  { id: 3, name: 'שידת לילה מינימל', price: '₪480', rating: 4.9, reviews: 15, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=160&fit=crop' },
  { id: 4, name: 'כסא אוכל ריג׳נסי', price: '₪320', rating: 4.7, reviews: 31, image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=200&h=160&fit=crop' },
];

const MOCK_ADDRESSES = [
  { id: 1, label: 'בית', name: 'מאיה כהן', street: 'רחוב הרצל 42', city: 'תל אביב', zip: '6578901', phone: '054-1234567', isDefault: true },
  { id: 2, label: 'עבודה', name: 'מאיה כהן', street: 'שד׳ רוטשילד 22', city: 'תל אביב', zip: '6688123', phone: '054-1234567', isDefault: false },
];

const STATUS_STYLES = {
  shipped:   { bg: '#D9E6FB', text: '#026EE7', Icon: Truck },
  delivered: { bg: '#D1FAE5', text: '#059669', Icon: CheckCircle2 },
  processing:{ bg: '#FEF3C7', text: '#D97706', Icon: RefreshCw },
  received:  { bg: '#F3F4F6', text: '#6B7280', Icon: Clock },
};

function StatusBadge({ status, label }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.received;
  const IconComponent = s.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: s.bg, color: s.text }}>
      <IconComponent size={12} />
      {label}
    </span>
  );
}

// --- Tab: Orders ---
function OrdersTab() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="space-y-3">
      {MOCK_ORDERS.map(order => (
        <motion.div
          key={order.id}
          layout
          className="rounded-2xl overflow-hidden bg-white"
          style={{ border: '1px solid #EBEBF0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
        >
          <button
            onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
            className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-gray-50/50 transition-colors"
            style={{ direction: 'rtl' }}
          >
            <img
              src={order.products[0].image}
              alt=""
              className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
              style={{ border: '1px solid #EBEBF0' }}
            />
            <div className="flex-1 text-right min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <StatusBadge status={order.status} label={order.statusLabel} />
                <span className="text-xs text-gray-400">#{order.id}</span>
              </div>
              <p className="text-sm font-medium text-gray-800 truncate">
                {order.products.map(p => p.name).join(' + ')}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-400">{order.date}</span>
                <span className="text-xs text-gray-300">·</span>
                <span className="text-xs font-semibold text-gray-700">{order.total}</span>
              </div>
            </div>
            <div className="text-gray-300 flex-shrink-0">
              {expandedId === order.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </button>

          <AnimatePresence>
            {expandedId === order.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
                style={{ borderTop: '1px solid #EBEBF0' }}
              >
                <div className="px-4 py-3 space-y-3" style={{ direction: 'rtl' }}>
                  {order.products.map((p, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" style={{ border: '1px solid #EBEBF0' }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.variant}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-700 flex-shrink-0">{p.price}</span>
                    </div>
                  ))}
                  {order.estimatedDelivery && (
                    <div className="flex items-center gap-2 pt-1 pb-0.5">
                      <Truck size={12} style={{ color: '#026EE7', opacity: 0.7 }} />
                      <span className="text-xs text-gray-500">משלוח משוער: <span className="font-medium text-gray-700">{order.estimatedDelivery}</span></span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

// --- Tab: Favorites ---
function FavoritesTab() {
  const [favorites, setFavorites] = useState(MOCK_FAVORITES);

  const removeFavorite = (id) => setFavorites(prev => prev.filter(f => f.id !== id));

  return (
    <div className="grid grid-cols-2 gap-3">
      {favorites.map(item => (
        <motion.div
          key={item.id}
          layout
          exit={{ opacity: 0, scale: 0.9 }}
          className="rounded-2xl overflow-hidden bg-white"
          style={{ border: '1px solid #EBEBF0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
        >
          <div className="relative">
            <img src={item.image} alt={item.name} className="w-full h-28 object-cover" />
            <button
              onClick={() => removeFavorite(item.id)}
              className="absolute top-2 left-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-red-50 transition-colors"
              style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}
            >
              <Heart size={13} className="fill-red-400 text-red-400" />
            </button>
          </div>
          <div className="p-2.5" style={{ direction: 'rtl' }}>
            <p className="text-xs font-semibold text-gray-800 leading-tight">{item.name}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={10} className="fill-amber-400 text-amber-400" />
              <span className="text-[10px] text-gray-500">{item.rating} ({item.reviews})</span>
            </div>
            <p className="text-sm font-bold mt-1" style={{ color: '#026EE7' }}>{item.price}</p>
          </div>
        </motion.div>
      ))}
      {favorites.length === 0 && (
        <div className="col-span-2 text-center py-12 text-gray-400">
          <Heart size={32} className="mx-auto mb-2 opacity-30" />
          <p className="text-sm">אין מוצרים מועדפים עדיין</p>
        </div>
      )}
    </div>
  );
}

// --- Tab: Addresses ---
function AddressesTab() {
  const [addresses, setAddresses] = useState(MOCK_ADDRESSES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: '', name: '', street: '', city: '', zip: '', phone: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.street || !form.city) return;
    setAddresses(prev => [...prev, { ...form, id: Date.now(), isDefault: false }]);
    setForm({ label: '', name: '', street: '', city: '', zip: '', phone: '' });
    setShowForm(false);
  };

  const removeAddress = (id) => setAddresses(prev => prev.filter(a => a.id !== id));

  const setDefault = (id) => setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));

  return (
    <div className="space-y-3" style={{ direction: 'rtl' }}>
      {addresses.map(addr => (
        <div
          key={addr.id}
          className="rounded-2xl bg-white p-4"
          style={{ border: addr.isDefault ? '1.5px solid #026EE7' : '1px solid #EBEBF0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: addr.isDefault ? '#D9E6FB' : '#F3F4F6' }}>
                <MapPin size={14} style={{ color: addr.isDefault ? '#026EE7' : '#9CA3AF' }} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-800">{addr.label || 'כתובת'}</span>
                  {addr.isDefault && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#D9E6FB', color: '#026EE7' }}>ברירת מחדל</span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{addr.street}, {addr.city} {addr.zip}</p>
                {addr.phone && <p className="text-xs text-gray-400">{addr.phone}</p>}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {!addr.isDefault && (
                <button
                  onClick={() => setDefault(addr.id)}
                  className="text-[10px] px-2 py-1 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  הגדר כברירת מחדל
                </button>
              )}
              <button
                onClick={() => removeAddress(addr.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-400 transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Add Address */}
      <AnimatePresence>
        {showForm ? (
          <motion.form
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            onSubmit={handleAdd}
            className="rounded-2xl bg-white p-4 space-y-2.5"
            style={{ border: '1px solid #EBEBF0' }}
          >
            <p className="text-sm font-semibold text-gray-800">כתובת חדשה</p>
            {[
              { key: 'label', placeholder: 'תווית (בית / עבודה)' },
              { key: 'name', placeholder: 'שם מלא' },
              { key: 'street', placeholder: 'רחוב ומספר' },
              { key: 'city', placeholder: 'עיר' },
              { key: 'zip', placeholder: 'מיקוד' },
              { key: 'phone', placeholder: 'טלפון' },
            ].map(f => (
              <input
                key={f.key}
                placeholder={f.placeholder}
                value={form[f.key]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border text-sm text-gray-800 focus:outline-none focus:border-blue-400 transition-colors"
                style={{ borderColor: '#EBEBF0', backgroundColor: '#FAFAFA' }}
              />
            ))}
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 py-2 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#026EE7' }}
              >
                שמור
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                style={{ backgroundColor: '#F3F4F6' }}
              >
                ביטול
              </button>
            </div>
          </motion.form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
            style={{ border: '1.5px dashed #E5E7EB' }}
          >
            <Plus size={15} />
            הוסיפי כתובת חדשה
          </button>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Main Profile Page ---
const TABS = [
  { id: 'orders', label: 'הזמנות', icon: ShoppingBag },
  { id: 'favorites', label: 'מועדפים', icon: Heart },
  { id: 'addresses', label: 'כתובות', icon: MapPin },
];

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',system-ui,-apple-system,sans-serif]" style={{ direction: 'rtl' }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400">
            <ArrowRight size={18} />
          </Link>
          <h1 className="text-base font-bold text-gray-900">הפרופיל שלי</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* User Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-2xl p-4 flex items-center gap-4"
          style={{ border: '1px solid #EBEBF0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <img
            src={MOCK_USER.avatar}
            alt={MOCK_USER.name}
            className="w-14 h-14 rounded-full object-cover flex-shrink-0"
            style={{ border: '2px solid #D9E6FB' }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-base font-bold text-gray-900">{MOCK_USER.name}</p>
            <p className="text-sm text-gray-400">{MOCK_USER.email}</p>
            <p className="text-xs text-gray-400 mt-0.5">לקוחה מאז {MOCK_USER.memberSince}</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-center px-3 py-2 rounded-xl flex-shrink-0" style={{ backgroundColor: '#F0F6FF' }}>
            <span className="text-lg font-bold" style={{ color: '#026EE7' }}>{MOCK_ORDERS.length}</span>
            <span className="text-[10px] text-gray-500">הזמנות</span>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-2xl p-1 flex gap-1"
          style={{ border: '1px solid #EBEBF0' }}
        >
          {TABS.map(tab => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  backgroundColor: isActive ? '#026EE7' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#9CA3AF',
                }}
              >
                <IconComponent size={14} />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'favorites' && <FavoritesTab />}
          {activeTab === 'addresses' && <AddressesTab />}
        </motion.div>
      </div>
    </div>
  );
}