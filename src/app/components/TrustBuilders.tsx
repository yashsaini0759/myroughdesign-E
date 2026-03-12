import { motion } from 'motion/react';
import { Truck, Shield, RefreshCcw, BadgeCheck, Lock, Headphones } from 'lucide-react';

const trustPoints = [
  {
    icon: Truck,
    title: 'Same-Day Delivery',
    desc: 'Order before 2 PM, get it within 6 hours in select cities.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Sellers',
    desc: 'All sellers are verified, rated, and approved by our team.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    icon: RefreshCcw,
    title: '30-Day Easy Returns',
    desc: 'Return within 30 days for a full refund, no questions asked.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  {
    icon: Shield,
    title: '100% Authentic',
    desc: 'All products are 100% genuine. Not authentic? Full refund.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
  },
  {
    icon: Lock,
    title: 'Secure Payments',
    desc: 'SSL encrypted checkout. Pay via UPI, Card, COD, or Wallets.',
    color: 'text-gray-700',
    bg: 'bg-gray-50',
    border: 'border-gray-200',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Chat, Email, or call us anytime — we\'re always here for you.',
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
];

export function TrustBuilders() {
  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-gray-900 mb-2" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            WHY SHOP WITH LFASHION?
          </h2>
          <p className="text-gray-500 text-sm">India's most trusted fashion platform — here's why millions love us</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustPoints.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className={`flex flex-col items-center text-center p-5 rounded-xl border ${item.bg} ${item.border} transition-all duration-300 hover:shadow-md cursor-default`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${item.bg}`} style={{ border: '2px solid currentColor' }}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-gray-900 mb-1 leading-tight" style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                  {item.title}
                </h3>
                <p className="text-gray-500" style={{ fontSize: '0.75rem', lineHeight: 1.4 }}>
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Payment Methods */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500 mb-4">ACCEPTED PAYMENT METHODS</p>
          <div className="flex flex-wrap justify-center items-center gap-3">
            {['UPI', 'Visa', 'Mastercard', 'Paytm', 'PhonePe', 'Net Banking', 'COD', 'EMI'].map(method => (
              <div key={method} className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-700" style={{ fontWeight: 600 }}>
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
