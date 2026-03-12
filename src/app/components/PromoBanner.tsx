import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { useState } from 'react';

const promos = [
  '🎉 FLAT 25% OFF on your first order | Use Code: LFASHION25',
  '🚚 FREE DELIVERY on orders above ₹499',
  '⚡ SAME DAY DELIVERY available in Delhi, Mumbai, Bangalore',
  '🎁 Get ₹500 Welcome Voucher on Sign Up!',
  '🔥 Flash Sale: Up to 70% OFF on selected items | Limited time only!',
];

export function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const repeated = [...promos, ...promos, ...promos];

  return (
    <div className="bg-orange-500 text-white text-sm py-2 relative overflow-hidden">
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-33.33%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="flex gap-16 whitespace-nowrap"
        >
          {repeated.map((text, i) => (
            <span key={i} className="flex-shrink-0 px-8">
              {text}
            </span>
          ))}
        </motion.div>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 hover:bg-white/20 rounded-full p-1 transition-colors"
        aria-label="Close promo banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
