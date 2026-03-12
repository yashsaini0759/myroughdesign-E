import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1574705477102-1ff256153d63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    badge: '🎂 BIRTHDAY SALE',
    headline: 'BIGGEST SALE\nOF THE YEAR',
    sub: 'FLAT 25% OFF on everything',
    code: 'BDAY25',
    cta: 'Shop the Sale',
    ctaSecond: 'View Offers',
    gradient: 'from-purple-900/80 via-purple-800/50 to-transparent',
    accent: 'bg-yellow-400 text-gray-900',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1723218627007-d4d86c3c1509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    badge: '✨ NEW COLLECTION',
    headline: 'SUMMER\nREADY LOOKS',
    sub: 'Trendy styles starting from ₹399',
    code: 'SUMMER15',
    cta: 'Explore Now',
    ctaSecond: 'Shop Men',
    gradient: 'from-blue-900/80 via-blue-800/50 to-transparent',
    accent: 'bg-orange-400 text-white',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1756483509177-bbabd67a3234?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    badge: '🪔 FESTIVE SPECIAL',
    headline: 'ETHNIC\nFASHION FIESTA',
    sub: 'Diwali-ready ethnic wear from ₹599',
    code: 'ETHNIC20',
    cta: 'Shop Ethnic',
    ctaSecond: 'Shop Women',
    gradient: 'from-orange-900/80 via-orange-800/50 to-transparent',
    accent: 'bg-yellow-400 text-gray-900',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1761125064797-3cb8a6e80a95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    badge: '🚚 SAME DAY DELIVERY',
    headline: 'ORDER BY 2PM\nGET IT TODAY',
    sub: 'Lightning fast delivery in Delhi, Mumbai & more',
    code: 'SAMEDAY',
    cta: 'Order Now',
    ctaSecond: 'Check Pincode',
    gradient: 'from-gray-900/80 via-gray-800/50 to-transparent',
    accent: 'bg-green-400 text-gray-900',
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent(c => (c + 1) % slides.length);
  };

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden" style={{ height: 'min(600px, 56vw)' }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={slide.id}
          initial={{ x: direction * 100 + '%', opacity: 0.5 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -direction * 100 + '%', opacity: 0.5 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={slide.image}
            alt={slide.headline}
            className="w-full h-full object-cover object-top"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-xl text-white"
            >
              <span className={`inline-block px-3 py-1 rounded-full text-sm mb-4 ${slide.accent}`}>
                {slide.badge}
              </span>
              <h1 className="text-4xl md:text-6xl mb-3 whitespace-pre-line" style={{ fontFamily: 'Georgia, serif', fontWeight: 900, lineHeight: 1.1 }}>
                {slide.headline}
              </h1>
              <p className="text-lg text-white/90 mb-2">{slide.sub}</p>
              <div className="mb-6 flex items-center gap-2">
                <span className="text-sm text-white/70">Use Code:</span>
                <span className="bg-white/20 backdrop-blur-sm border border-white/30 px-3 py-1 rounded text-sm font-mono tracking-wider">
                  {slide.code}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-7 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-colors shadow-lg"
                >
                  {slide.cta}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-7 py-3 bg-white/15 backdrop-blur-sm border border-white/40 text-white rounded-full hover:bg-white/25 transition-colors"
                >
                  {slide.ctaSecond}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm transition-colors hidden md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm transition-colors hidden md:flex"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2.5 bg-orange-400' : 'w-2.5 h-2.5 bg-white/60 hover:bg-white'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
