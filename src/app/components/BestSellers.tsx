import { motion } from 'motion/react';
import { ShoppingCart, Star, Heart, Truck, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

const bestSellers = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1574705477102-1ff256153d63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Festival Kurta Set',
    brand: 'FabIndia',
    originalPrice: 2499,
    salePrice: 1374,
    discount: 45,
    rating: 4.8,
    reviews: 4567,
    badge: 'SALE 45%',
    badgeColor: 'bg-red-500',
    delivery: 'free',
    nearby: null,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1737229490905-179cc73daeec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Men\'s Jogger Pants',
    brand: 'Adidas',
    originalPrice: 2799,
    salePrice: 1903,
    discount: 32,
    rating: 4.2,
    reviews: 1890,
    badge: 'SALE 32%',
    badgeColor: 'bg-red-500',
    delivery: null,
    nearby: '2.3 km',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1571587289339-cb7da03fb5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Flowy Maxi Dress',
    brand: 'Global Desi',
    originalPrice: 1799,
    salePrice: 1799,
    discount: 0,
    rating: 4.9,
    reviews: 2340,
    badge: '🆕 NEW',
    badgeColor: 'bg-green-500',
    delivery: 'free',
    nearby: null,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1723218627007-d4d86c3c1509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Oversized Streetwear Tee',
    brand: 'H&M',
    originalPrice: 899,
    salePrice: 584,
    discount: 35,
    rating: 3.8,
    reviews: 672,
    badge: 'TRENDING',
    badgeColor: 'bg-orange-500',
    delivery: null,
    nearby: '5 km',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1522169092203-1cce6d311a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Classic Denim Jacket',
    brand: 'Levis',
    originalPrice: 4499,
    salePrice: 2699,
    discount: 40,
    rating: 4.7,
    reviews: 3210,
    badge: 'SALE 40%',
    badgeColor: 'bg-red-500',
    delivery: 'free',
    nearby: null,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1762708592720-92912d5825e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Block Print Kurti',
    brand: 'W for Woman',
    originalPrice: 1399,
    salePrice: 839,
    discount: 40,
    rating: 4.6,
    reviews: 1543,
    badge: 'BESTSELLER',
    badgeColor: 'bg-blue-500',
    delivery: 'free',
    nearby: null,
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1761125064798-530c13c32b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Embroidered Sherwani',
    brand: 'Manyavar',
    originalPrice: 5999,
    salePrice: 3599,
    discount: 40,
    rating: 4.9,
    reviews: 876,
    badge: '⭐ TOP RATED',
    badgeColor: 'bg-yellow-500',
    delivery: null,
    nearby: '1.5 km',
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    name: 'Leather Sling Bag',
    brand: 'Hidesign',
    originalPrice: 3499,
    salePrice: 2449,
    discount: 30,
    rating: 4.8,
    reviews: 2123,
    badge: 'PREMIUM',
    badgeColor: 'bg-purple-500',
    delivery: 'free',
    nearby: null,
  },
];

export function BestSellers() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [addedToCart, setAddedToCart] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  const addToCart = (id: number) => {
    setAddedToCart(c => [...c, id]);
    setTimeout(() => setAddedToCart(c => c.filter(x => x !== id)), 1500);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900 flex items-center gap-2" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              ⭐ BEST SELLERS
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Showing 8 most popular items this week</p>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 text-sm hidden sm:block">
            View All Bestsellers →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {bestSellers.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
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
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className={`${product.badgeColor} text-white text-xs px-2 py-0.5 rounded`}>
                    {product.badge}
                  </span>
                  {product.discount > 0 && (
                    <span className="bg-gray-900 text-white text-xs px-2 py-0.5 rounded">
                      Save ₹{(product.originalPrice - product.salePrice).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                >
                  <Heart className={`w-4 h-4 transition-colors ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col flex-1">
                <p className="text-xs text-gray-400 mb-0.5">{product.brand}</p>
                <h3 className="text-sm text-gray-900 line-clamp-2 mb-2" style={{ fontWeight: 600 }}>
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
                  <span className="text-orange-600" style={{ fontSize: '1.05rem', fontWeight: 800 }}>
                    ₹{product.salePrice.toLocaleString('en-IN')}
                  </span>
                  {product.discount > 0 && (
                    <>
                      <span className="text-xs text-gray-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-green-600 font-semibold">
                        {product.discount}% off
                      </span>
                    </>
                  )}
                </div>

                {/* Delivery Info */}
                <div className="mb-3 mt-auto">
                  {product.delivery === 'free' && (
                    <div className="flex items-center gap-1 text-xs text-green-700">
                      <Truck className="w-3 h-3" />
                      <span>Free Delivery (orders &gt; ₹499)</span>
                    </div>
                  )}
                  {product.nearby && (
                    <div className="flex items-center gap-1 text-xs text-blue-600">
                      <MapPin className="w-3 h-3" />
                      <span>{product.nearby} nearby store</span>
                    </div>
                  )}
                </div>

                {/* Add to Cart */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => addToCart(product.id)}
                  className={`w-full flex items-center justify-center gap-2 py-2 text-sm rounded-lg transition-all duration-200 ${
                    addedToCart.includes(product.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-orange-500 hover:bg-orange-600 text-white'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  {addedToCart.includes(product.id) ? '✓ Added!' : 'Add to Cart'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-3 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white rounded-full transition-colors"
          >
            View All Bestsellers →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
