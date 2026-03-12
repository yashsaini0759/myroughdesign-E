import { useState } from 'react';
import { Search, User, Heart, ShoppingCart, MapPin, ChevronDown, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const categories = [
  { label: 'Men', sub: ['T-Shirts', 'Casual Shirts', 'Formal Wear', 'Joggers & Shorts', 'Hoodies & Jackets', 'Ethnic Wear', 'View All Men\'s'] },
  { label: 'Women', sub: ['T-Shirts & Tops', 'Kurtis & Ethnic', 'Casual Dresses', 'Shorts & Trousers', 'Hoodies & Jackets', 'View All Women\'s'] },
  { label: 'Kids', sub: ['Boys Clothing', 'Girls Clothing', 'Ethnic Wear', 'School Wear', 'View All Kids'] },
  { label: 'Ethnic', sub: ['Kurtas', 'Sarees', 'Lehengas', 'Sherwanis', 'Salwar Suits'] },
  { label: 'New Arrivals', sub: [] },
  { label: 'Offers 🔥', sub: [] },
];

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [language, setLanguage] = useState<'EN' | 'हिंदी'>('EN');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="bg-[#0f1111] text-white">
        <div className="max-w-screen-xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-shrink-0"
          >
            <h1 className="text-2xl tracking-tight text-orange-400" style={{ fontFamily: 'Georgia, serif', fontWeight: 700 }}>
              L<span className="text-white">Fashion</span>
            </h1>
          </motion.div>

          {/* Deliver To */}
          <button className="hidden md:flex items-center gap-1 text-xs hover:text-orange-300 transition-colors flex-shrink-0">
            <MapPin className="w-4 h-4 text-orange-400" />
            <div className="text-left">
              <div className="text-gray-400">Deliver to</div>
              <div className="text-white flex items-center gap-1">
                Delhi 110001 <ChevronDown className="w-3 h-3" />
              </div>
            </div>
          </button>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <div className="flex rounded-md overflow-hidden">
              <select className="bg-gray-200 text-gray-800 text-sm px-2 border-r border-gray-300 focus:outline-none hidden sm:block">
                <option>All</option>
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
                <option>Ethnic</option>
              </select>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder='Try searching "Kurta" or "Joggers"'
                className="flex-1 px-4 py-2 text-gray-900 focus:outline-none text-sm"
              />
              <button className="bg-orange-400 hover:bg-orange-500 px-4 flex items-center justify-center transition-colors">
                <Search className="w-5 h-5 text-gray-900" />
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(l => l === 'EN' ? 'हिंदी' : 'EN')}
              className="hidden md:flex items-center gap-1 text-xs text-gray-300 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4" />
              {language}
            </button>

            {/* Account */}
            <div className="hidden sm:block text-xs text-left cursor-pointer hover:text-orange-300 transition-colors">
              <div className="text-gray-400">{language === 'EN' ? 'Hello, Priya' : 'नमस्ते, प्रिया'}</div>
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {language === 'EN' ? 'Account' : 'खाता'}
              </div>
            </div>

            {/* Returns */}
            <div className="hidden md:block text-xs text-left cursor-pointer hover:text-orange-300 transition-colors">
              <div className="text-gray-400">{language === 'EN' ? 'Returns' : 'वापसी'}</div>
              <div>{language === 'EN' ? '& Orders' : '& ऑर्डर'}</div>
            </div>

            {/* Wishlist */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-1"
              aria-label="Wishlist"
            >
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 text-gray-900 text-xs rounded-full flex items-center justify-center font-bold">3</span>
            </motion.button>

            {/* Cart */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-1"
              aria-label="Cart"
            >
              <ShoppingCart className="w-7 h-7 text-orange-400" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-400 text-gray-900 text-xs rounded-full flex items-center justify-center font-bold">2</span>
              <span className="hidden sm:inline text-sm">{language === 'EN' ? 'Cart' : 'कार्ट'}</span>
            </motion.button>

            {/* Mobile Menu */}
            <button
              className="md:hidden p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Nav */}
      <div className="bg-[#232f3e] text-white text-sm relative">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
            <button className="flex items-center gap-1 px-4 py-2.5 hover:bg-white/10 transition-colors whitespace-nowrap border-r border-white/10 flex-shrink-0">
              <Menu className="w-4 h-4" />
              <span>{language === 'EN' ? 'All' : 'सभी'}</span>
            </button>
            {categories.map((cat) => (
              <div
                key={cat.label}
                className="relative flex-shrink-0"
                onMouseEnter={() => cat.sub.length > 0 && setActiveDropdown(cat.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className={`px-4 py-2.5 hover:bg-white/10 transition-colors whitespace-nowrap flex items-center gap-1 ${activeDropdown === cat.label ? 'bg-white/10' : ''}`}>
                  {cat.label}
                  {cat.sub.length > 0 && <ChevronDown className="w-3 h-3" />}
                </button>
                <AnimatePresence>
                  {activeDropdown === cat.label && cat.sub.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 bg-white text-gray-800 shadow-xl rounded-b-lg py-2 min-w-48 z-50 border border-gray-100"
                    >
                      {cat.sub.map((item) => (
                        <a
                          key={item}
                          href="#"
                          className={`block px-4 py-2 hover:bg-orange-50 hover:text-orange-600 transition-colors text-sm ${item.startsWith('View All') ? 'text-orange-500 border-t border-gray-100 mt-1 pt-2' : ''}`}
                        >
                          {item}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <button className="px-4 py-2.5 hover:bg-white/10 transition-colors whitespace-nowrap text-yellow-300 flex-shrink-0 ml-auto">
              🔥 {language === 'EN' ? 'Today\'s Deals' : 'आज के ऑफर'}
            </button>
            <button className="px-4 py-2.5 hover:bg-white/10 transition-colors whitespace-nowrap flex-shrink-0">
              {language === 'EN' ? 'Same Day Delivery 🚚' : 'आज डिलीवरी 🚚'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#232f3e] text-white overflow-hidden"
          >
            <div className="px-4 py-3 space-y-2">
              {categories.map(cat => (
                <a key={cat.label} href="#" className="block py-2 border-b border-white/10 hover:text-orange-300 transition-colors">
                  {cat.label}
                </a>
              ))}
              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => setLanguage(l => l === 'EN' ? 'हिंदी' : 'EN')}
                  className="text-sm text-orange-300 flex items-center gap-1"
                >
                  <Globe className="w-4 h-4" />
                  {language === 'EN' ? 'Switch to हिंदी' : 'Switch to English'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
