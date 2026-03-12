import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ShoppingCart, Star, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

const trendingProducts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1723218627007-d4d86c3c1509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Oversized Graphic Tee',
    brand: 'H&M',
    price: 799,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 1243,
    badge: '🆕 NEW',
    badgeColor: 'bg-blue-500',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1601291415700-e5d34e15f7f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Chic Fusion Crop Top',
    brand: 'Zara',
    price: 1149,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 987,
    badge: '🔥 SALE',
    badgeColor: 'bg-red-500',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1522169092203-1cce6d311a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Denim Utility Jacket',
    brand: 'Levis',
    price: 2499,
    originalPrice: 3999,
    rating: 4.7,
    reviews: 2341,
    badge: '⭐ TOP PICK',
    badgeColor: 'bg-yellow-500',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1761125064798-530c13c32b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Bandhani Print Kurta',
    brand: 'FabIndia',
    price: 899,
    originalPrice: 1499,
    rating: 4.9,
    reviews: 3421,
    badge: '🪔 FESTIVE',
    badgeColor: 'bg-orange-500',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1737229490905-179cc73daeec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Slim Fit Track Pants',
    brand: 'Nike',
    price: 1599,
    originalPrice: 2299,
    rating: 4.5,
    reviews: 4102,
    badge: '🏃 SPORTY',
    badgeColor: 'bg-green-600',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1571587289339-cb7da03fb5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Flowy Summer Maxi Dress',
    brand: 'Global Desi',
    price: 1349,
    originalPrice: 2199,
    rating: 4.6,
    reviews: 765,
    badge: '☀️ SUMMER',
    badgeColor: 'bg-pink-500',
  },
];

export function TrendingSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
    }
  };

  const toggleWishlist = (id: number) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  return (
    <section className="py-10 bg-gray-50 border-b border-gray-100">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-gray-900 flex items-center gap-2" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              🔥 TRENDING FOR YOU
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Based on what's popular right now</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 bg-white border border-gray-200 rounded-full hover:bg-orange-50 hover:border-orange-300 transition-colors shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 bg-white border border-gray-200 rounded-full hover:bg-orange-50 hover:border-orange-300 transition-colors shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
            <a href="#" className="hidden sm:inline text-orange-500 hover:text-orange-600 text-sm ml-2">
              View All →
            </a>
          </div>
        </div>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {trendingProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex-shrink-0 w-48 md:w-56 bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group"
              style={{ scrollSnapAlign: 'start' }}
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
                <div className={`absolute top-2 left-2 ${product.badgeColor} text-white text-xs px-2 py-0.5 rounded`}>
                  {product.badge}
                </div>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="text-xs text-gray-400">{product.brand}</p>
                <h3 className="text-sm text-gray-900 line-clamp-2 mt-0.5 mb-1" style={{ fontWeight: 600 }}>
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center gap-0.5 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 fill-white" />
                  </div>
                  <span className="text-xs text-gray-400">({product.reviews.toLocaleString('en-IN')})</span>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-orange-600" style={{ fontWeight: 800 }}>₹{product.price.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white border border-orange-300 hover:border-orange-500 text-sm rounded-lg transition-all duration-200"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 text-center sm:hidden">
          <a href="#" className="text-orange-500 hover:text-orange-600 text-sm">
            View All Trending →
          </a>
        </div>
      </div>
    </section>
  );
}
