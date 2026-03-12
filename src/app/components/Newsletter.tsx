import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Gift, Bell, Tag } from 'lucide-react';

const perks = [
  { icon: Tag, text: '15% OFF on first order' },
  { icon: Bell, text: 'Early sale access' },
  { icon: Gift, text: '₹500 welcome voucher' },
];

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <section className="py-14 bg-[#0f1111] text-white relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center">
            <Mail className="w-7 h-7 text-white" />
          </div>
        </div>

        <h2 className="text-white mb-2" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
          📧 STAY AHEAD OF THE TRENDS
        </h2>
        <p className="text-gray-400 mb-6 text-sm">
          Get exclusive deals, early access to sales, and a ₹500 welcome voucher — delivered straight to your inbox!
        </p>

        {/* Perks */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.text} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white">
                <Icon className="w-4 h-4 text-orange-400" />
                {perk.text}
              </div>
            );
          })}
        </div>

        {/* Form */}
        {!subscribed ? (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4"
          >
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors flex-shrink-0"
            >
              Subscribe 🎁
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-500/20 border border-green-500/40 rounded-xl px-6 py-4 max-w-md mx-auto mb-4"
          >
            <p className="text-green-400 text-sm">🎉 You're subscribed! Check your inbox for your ₹500 voucher.</p>
          </motion.div>
        )}

        <p className="text-xs text-gray-500">
          ✓ Unsubscribe anytime &nbsp;·&nbsp; No spam, we promise &nbsp;·&nbsp; Your data is safe with us
        </p>
      </div>
    </section>
  );
}
