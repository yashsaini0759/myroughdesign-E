import { motion } from 'motion/react';
import { MapPin, Star, Clock, Truck, CheckCircle, ChevronRight } from 'lucide-react';

const stores = [
  {
    id: 1,
    name: 'Fashion Hub — Lajpat Nagar',
    city: 'New Delhi',
    distance: '1.2 km',
    eta: '25 min SDD',
    rating: 4.7,
    reviews: 2450,
    hours: '10 AM – 10 PM',
    open: true,
    tags: ['Verified Seller', 'Authentic Products', 'Easy Returns'],
    color: 'bg-blue-50 border-blue-200',
    dot: 'bg-green-500',
    badge: 'PREMIUM',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: 2,
    name: 'Style Zone — Indiranagar',
    city: 'Bengaluru',
    distance: '2.8 km',
    eta: '40 min SDD',
    rating: 4.2,
    reviews: 890,
    hours: '11 AM – 9 PM',
    open: true,
    tags: ['Verified Seller', 'Authentic Products'],
    color: 'bg-orange-50 border-orange-200',
    dot: 'bg-green-500',
    badge: 'TOP RATED',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    id: 3,
    name: 'Trendy Outfits — Bandra',
    city: 'Mumbai',
    distance: '0.8 km',
    eta: '20 min SDD',
    rating: 4.9,
    reviews: 1780,
    hours: '10 AM – 10 PM',
    open: true,
    tags: ['Verified Seller', 'Authentic Products', 'Easy Returns'],
    color: 'bg-green-50 border-green-200',
    dot: 'bg-green-500',
    badge: 'FASTEST DELIVERY',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    id: 4,
    name: 'The Wardrobe — T. Nagar',
    city: 'Chennai',
    distance: '3.5 km',
    eta: '55 min SDD',
    rating: 4.5,
    reviews: 1120,
    hours: '10 AM – 9 PM',
    open: true,
    tags: ['Verified Seller', 'Easy Returns'],
    color: 'bg-purple-50 border-purple-200',
    dot: 'bg-green-500',
    badge: 'VERIFIED',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
];

const cities = ['Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata', 'Ahmedabad'];

export function NearbyRetailers() {
  return (
    <section className="py-12 bg-white border-t border-b border-gray-100">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="text-gray-900 flex items-center gap-2" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              <MapPin className="w-6 h-6 text-orange-500" />
              SHOP FROM NEARBY STORES
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Same-day delivery available · Based on: <span className="text-orange-500">Sector 12, Delhi</span></p>
          </div>
          <a href="#" className="text-orange-500 hover:text-orange-600 text-sm flex items-center gap-1">
            Explore All Stores <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* City Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          <button className="flex-shrink-0 px-4 py-1.5 bg-orange-500 text-white text-sm rounded-full">
            All Cities
          </button>
          {cities.map(city => (
            <button key={city} className="flex-shrink-0 px-4 py-1.5 bg-gray-100 hover:bg-orange-50 hover:text-orange-600 text-gray-700 text-sm rounded-full transition-colors border border-gray-200">
              {city}
            </button>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="relative rounded-2xl overflow-hidden mb-6 bg-gray-100 border border-gray-200" style={{ height: 180 }}>
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-2 text-gray-400">
            <MapPin className="w-8 h-8 text-orange-400" />
            <span className="text-sm">Interactive map showing nearby stores</span>
            <button className="mt-1 px-4 py-1.5 bg-orange-500 text-white text-sm rounded-full hover:bg-orange-600 transition-colors">
              Enable Location Access
            </button>
          </div>
          {/* Decorative grid */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}
          />
        </div>

        {/* Store Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`border rounded-xl p-4 transition-all hover:shadow-lg ${store.color}`}
            >
              {/* Top */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className={`text-xs px-2 py-0.5 rounded ${store.badgeColor}`}>{store.badge}</span>
                  <h3 className="mt-1.5 text-gray-900" style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.3 }}>
                    {store.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{store.city}</p>
                </div>
                <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${store.dot}`} title="Open Now" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                <div className="flex items-center gap-0.5 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded">
                  <Star className="w-3 h-3 fill-white" />
                  {store.rating}
                </div>
                <span className="text-xs text-gray-500">({store.reviews.toLocaleString('en-IN')} reviews)</span>
              </div>

              {/* Info */}
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                  <span>{store.distance} away</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-700">
                  <Truck className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>🚚 {store.eta}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{store.hours}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-1 mb-3">
                {store.tags.map(tag => (
                  <div key={tag} className="flex items-center gap-1.5 text-xs text-gray-600">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    {tag}
                  </div>
                ))}
              </div>

              {/* CTA */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                className="w-full py-2 bg-gray-900 hover:bg-orange-500 text-white text-sm rounded-lg transition-colors"
              >
                View Store
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
