import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';

const footerSections = [
  {
    title: 'About Us',
    links: ['About LFashion', 'Careers', 'Press & Media', 'Blog', 'Sustainability'],
  },
  {
    title: 'Customer Service',
    links: ['Contact Us', 'Returns & Refunds', 'FAQ', 'Shipping Info', 'Order Tracking'],
  },
  {
    title: 'Policies',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Cancellation Policy', 'GST Invoice'],
  },
  {
    title: 'Quick Links',
    links: ["Men's Fashion", "Women's Fashion", 'Kids Collection', 'Ethnic Wear', 'Gift Cards'],
  },
];

const socialLinks = [
  { icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: Instagram, label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: Twitter, label: 'Twitter / X', color: 'hover:bg-sky-500' },
  { icon: Youtube, label: 'YouTube', color: 'hover:bg-red-600' },
  { icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-blue-700' },
];

const paymentMethods = ['UPI', 'Visa', 'Mastercard', 'Rupay', 'Paytm', 'PhonePe', 'Net Banking', 'COD', 'EMI'];

export function Footer() {
  return (
    <footer className="bg-[#0f1111] text-gray-400">
      {/* Main Footer */}
      <div className="max-w-screen-xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <h3 className="text-2xl text-white mb-3" style={{ fontFamily: 'Georgia, serif', fontWeight: 700 }}>
              L<span className="text-orange-400">Fashion</span>
            </h3>
            <p className="text-sm text-gray-400 mb-5 leading-relaxed">
              India's fastest growing fashion platform — connecting you with the best local retailers and top brands with same-day delivery.
            </p>

            {/* Social Links */}
            <div className="flex gap-2 mb-5">
              {socialLinks.map(({ icon: Icon, label, color }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-9 h-9 bg-gray-800 ${color} rounded-full flex items-center justify-center transition-colors`}
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-white" />
                </motion.a>
              ))}
            </div>

            {/* Download App */}
            <div>
              <p className="text-xs text-gray-500 mb-2">DOWNLOAD OUR APP</p>
              <div className="flex flex-col gap-2">
                <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg px-3 py-2 transition-colors w-fit">
                  <span className="text-white text-lg">🍎</span>
                  <div>
                    <div className="text-xs text-gray-400">Download on</div>
                    <div className="text-white text-sm" style={{ fontWeight: 600 }}>App Store</div>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg px-3 py-2 transition-colors w-fit">
                  <span className="text-white text-lg">▶️</span>
                  <div>
                    <div className="text-xs text-gray-400">Get it on</div>
                    <div className="text-white text-sm" style={{ fontWeight: 600 }}>Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Link Sections */}
          {footerSections.map(section => (
            <div key={section.title}>
              <h4 className="text-white text-sm mb-4" style={{ fontWeight: 700, letterSpacing: '0.05em' }}>
                {section.title.toUpperCase()}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 pt-8 mb-6">
          <p className="text-xs text-gray-500 mb-3 text-center">ACCEPTED PAYMENT METHODS</p>
          <div className="flex flex-wrap justify-center gap-2">
            {paymentMethods.map(method => (
              <div key={method} className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-300">
                {method}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>
              © 2026 LFashion Commerce Pvt. Ltd. All rights reserved.
              &nbsp;·&nbsp; GST: 07AAPCL1234H1Z5
              &nbsp;·&nbsp; CIN: U74999DL2020PTC365123
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Grievance Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
