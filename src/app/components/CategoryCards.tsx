import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
  {
    id: 1,
    label: "Men's Fashion",
    sub: 'T-Shirts, Shirts, Kurtas & more',
    image: 'https://images.unsplash.com/photo-1761125064797-3cb8a6e80a95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-blue-900/70 to-blue-800/30',
    tag: '500+ styles',
  },
  {
    id: 2,
    label: "Women's Fashion",
    sub: 'Tops, Kurtis, Dresses & more',
    image: 'https://images.unsplash.com/photo-1756483509177-bbabd67a3234?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-pink-900/70 to-pink-800/30',
    tag: '800+ styles',
  },
  {
    id: 3,
    label: 'Kids Collection',
    sub: 'Boys, Girls & Ethnic wear',
    image: 'https://images.unsplash.com/photo-1754370199580-fe696a9fbcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-yellow-900/70 to-yellow-800/30',
    tag: '300+ styles',
  },
  {
    id: 4,
    label: 'Ethnic Wear',
    sub: 'Kurtas, Sarees, Lehengas & more',
    image: 'https://images.unsplash.com/photo-1761125064798-530c13c32b6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-orange-900/70 to-orange-800/30',
    tag: '600+ styles',
  },
  {
    id: 5,
    label: 'New Arrivals',
    sub: 'Fresh picks added daily',
    image: 'https://images.unsplash.com/photo-1571587289339-cb7da03fb5a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-green-900/70 to-green-800/30',
    tag: 'Updated daily',
  },
  {
    id: 6,
    label: 'Premium Collection',
    sub: 'Designer & luxury fashion',
    image: 'https://images.unsplash.com/photo-1772949399823-dcd1678fcce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    gradient: 'from-gray-900/70 to-gray-800/30',
    tag: 'Curated picks',
  },
];

export function CategoryCards() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              SHOP BY CATEGORY
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Discover what suits your style</p>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 text-sm hidden sm:block">
            View All Categories →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-all duration-300"
              style={{ aspectRatio: '16/10' }}
            >
              <ImageWithFallback
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient}`} />

              {/* Tag pill */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-3 py-1 rounded-full">
                {cat.tag}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 700 }}>{cat.label}</h3>
                <p className="text-sm text-white/80 mb-3">{cat.sub}</p>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm px-4 py-2 rounded-full w-fit group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors">
                  Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
