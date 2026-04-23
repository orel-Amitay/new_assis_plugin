import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';

export default function DefectReportForm({ onSubmit, onCancel }) {
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim()) {
      onSubmit({ description: description.trim(), imageUrl });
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
      <textarea
        placeholder="תאר את הבעיה *"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        className="w-full px-2.5 py-1.5 rounded-lg border text-[11px] font-normal focus:outline-none focus:ring-1 focus:border-blue-300 transition-all resize-none"
        rows="3"
        style={{ backgroundColor: '#F9FAFB', borderColor: '#EBEBF0', color: '#1F2937' }}
      />

      <div
        className="relative flex items-center justify-center p-4 rounded-lg border-2 border-dashed cursor-pointer hover:border-blue-300 transition-colors"
        style={{ backgroundColor: '#FAFBFC', borderColor: '#D9E6FB' }}
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.style.borderColor = '#026EE7';
        }}
        onDragLeave={(e) => {
          e.currentTarget.style.borderColor = '#D9E6FB';
        }}
      >
        <label className="flex flex-col items-center gap-1 cursor-pointer w-full">
          <Upload className="w-4 h-4" style={{ color: '#026EE7' }} />
          <span className="text-[10px] font-medium" style={{ color: '#6B7280' }}>
            {imageUrl ? 'תמונה נבחרה' : 'העלו תמונה'}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => setImageUrl(evt.target?.result || '');
                reader.readAsDataURL(file);
              }
            }}
            className="hidden"
          />
        </label>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={!description.trim()}
          className="px-3 py-1.5 rounded-full text-[10px] font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#026EE7', boxShadow: '0 2px 6px rgba(2,110,231,0.18)' }}
        >
          שלחו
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