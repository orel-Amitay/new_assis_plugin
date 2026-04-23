import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function AddressChangeForm({ onSubmit, onCancel }) {
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (street.trim() && city.trim() && zipCode.trim()) {
      onSubmit({ street: street.trim(), city: city.trim(), zipCode: zipCode.trim() });
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-1.5 rounded-2xl overflow-hidden font-['Inter',system-ui,-apple-system,sans-serif] p-3 flex flex-col gap-2"
      style={{
        direction: 'rtl',
        backgroundColor: '#FFFFFF',
        border: '1px solid #EBEBF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      <input
        type="text"
        placeholder="רחוב וביתא *"
        value={street}
        onChange={(e) => setStreet(e.target.value)}
        required
        className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
        style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937' }}
      />
      <input
        type="text"
        placeholder="עיר *"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
        className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
        style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937' }}
      />
      <input
        type="text"
        placeholder="מיקוד *"
        value={zipCode}
        onChange={(e) => setZipCode(e.target.value)}
        required
        className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all"
        style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937', direction: 'ltr', textAlign: 'right' }}
      />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={!street.trim() || !city.trim() || !zipCode.trim()}
          className="px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
        >
          שמרו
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
    </motion.form>
  );
}