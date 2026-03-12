import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Heart, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const flashProducts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/flagged/photo-1571367034861-e6729ad9c2d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Premium Cotton T-Shirt',
    brand: 'Wildcraft',
    discount: 50,
    originalPrice: 1299,
    salePrice: 649,
    rating: 4.5,
    reviews: 2341,
    stock: 7,
    badge: 'BESTSELLER',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1762708592720-92912d5825e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Floral Print Kurti',
    brand: 'W for Woman',
    discount: 40,
    originalPrice: 1599,
    salePrice: 959,
    rating: 4.7,
    reviews: 1876,
    stock: 12,
    badge: 'TRENDING',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1754370199580-fe696a9fbcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Kids Ethnic Kurta Set',
    brand: 'FabIndia',
    discount: 60,
    originalPrice: 1499,
    salePrice: 599,
    rating: 4.8,
    reviews: 892,
    stock: 5,
    badge: '⚡ HOT',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1737229490905-179cc73daeec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Men\'s Track Joggers',
    brand: 'Puma',
    discount: 35,
    originalPrice: 2499,
    salePrice: 1624,
    rating: 4.4,
    reviews: 3102,
    stock: 20,
    badge: 'NEW',
  },
];

function useCountdown(targetHours: number) {
  const getTime = () => {
    const total = targetHours * 3600;
    const now = Math.floor(Date.now() / 1000) % total;
    const remaining = total - now;
    return {
      h: Math.floor(remaining / 3600),
      m: Math.floor((remaining % 3600) / 60),
      s: remaining % 60,
    };
  };
  const [time, setTime] = useState(getTime);
  useEffect(() => {
    const interval = setInterval(() => setTime(getTime()), 1000);
    return () => clearInterval(interval);
  }, []);
  return time;
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-gray-900 text-white rounded px-2 py-1 min-w-[36px] text-center" style={{ fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 700 }}>
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-xs text-gray-500 mt-0.5">{label}</span>
    </div>
  );
}

export function FlashDeals() {
  const time = useCountdown(8);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
              <h2 className="text-gray-900" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
                LIMITED TIME FLASH DEALS
              </h2>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-3 py-1.5">
              <span className="text-sm text-gray-600">Ends in:</span>
              <TimeBox value={time.h} label="hr" />
              <span className="text-gray-400 mb-3">:</span>
              <TimeBox value={time.m} label="min" />
              <span className="text-gray-400 mb-3">:</span>
              <TimeBox value={time.s} label="sec" />
            </div>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 flex items-center gap-1 text-sm">
            See More Deals →
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {flashProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                <motion.div
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                {/* Discount Badge */}
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                  -{product.discount}% OFF
                </div>
                {/* Status Badge */}
                <div className="absolute top-2 right-2 bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded">
                  {product.badge}
                </div>
                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute bottom-2 right-2 p-1.5 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="text-xs text-gray-400 mb-0.5">{product.brand}</p>
                <h3 className="text-sm text-gray-900 line-clamp-2 mb-1" style={{ fontWeight: 600 }}>
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center gap-0.5 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 fill-white" />
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews.toLocaleString('en-IN')})</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-orange-600" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                    ₹{product.salePrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Stock */}
                {product.stock <= 10 && (
                  <p className="text-xs text-red-500 mb-2">Only {product.stock} left!</p>
                )}

                {/* Add to Cart */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
