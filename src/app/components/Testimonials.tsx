import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'New Delhi',
    avatar: 'PS',
    color: 'bg-pink-500',
    rating: 5,
    title: 'Best Fashion Platform in India!',
    text: 'The quality is absolutely amazing and same-day delivery saved my last-minute Diwali event! I ordered a kurta at noon and received it by 3 PM. Highly recommend! The kurta fabric is premium and looks exactly like the product photos.',
    product: 'Premium Silk Kurta',
    date: '3 days ago',
    helpful: 234,
    verified: true,
  },
  {
    id: 2,
    name: 'Raj Kumar',
    location: 'Bengaluru',
    avatar: 'RK',
    color: 'bg-blue-500',
    rating: 5,
    title: 'Fast delivery & authentic products!',
    text: 'Ordered at 11 AM, received by 3 PM! No quality compromise at all. This is how e-commerce should work in India. Sizes are accurate, fabric is great. Will definitely order again. The return process was also super easy!',
    product: 'Summer Shorts Combo Pack',
    date: '1 week ago',
    helpful: 567,
    verified: true,
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Ahmedabad',
    avatar: 'AP',
    color: 'bg-green-500',
    rating: 5,
    title: 'Easy returns & great customer support!',
    text: 'Had a slight issue with the size. The customer support team resolved it within minutes! No questions asked, full refund processed instantly. Ordered the right size again and it fits perfectly. 10/10 experience.',
    product: 'Casual Linen Shirt',
    date: '2 weeks ago',
    helpful: 789,
    verified: true,
  },
  {
    id: 4,
    name: 'Sneha Iyer',
    location: 'Chennai',
    avatar: 'SI',
    color: 'bg-purple-500',
    rating: 5,
    title: 'Love the ethnic collection!',
    text: 'Found so many beautiful kurtis and ethnic sets at amazing prices. The Diwali collection was stunning. My entire family ordered from here this festive season. Packaging is excellent too — proper folding and tissue paper!',
    product: 'Bandhani Print Kurti Set',
    date: '5 days ago',
    helpful: 412,
    verified: true,
  },
  {
    id: 5,
    name: 'Vikram Singh',
    location: 'Jaipur',
    avatar: 'VS',
    color: 'bg-orange-500',
    rating: 4,
    title: 'Great value for money!',
    text: 'Bought joggers and a t-shirt combo. The quality is way better than what I expected at this price point. Delivery was fast, and the nearby store option is a game-changer — I could pick it up the same day!',
    product: 'Track Pants + Tee Combo',
    date: '1 month ago',
    helpful: 198,
    verified: true,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [helpful, setHelpful] = useState<number[]>([]);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent(c => (c - 1 + reviews.length) % reviews.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent(c => (c + 1) % reviews.length);
  };

  const markHelpful = (id: number) => {
    setHelpful(h => h.includes(id) ? h.filter(x => x !== id) : [...h, id]);
  };

  const review = reviews[current];

  return (
    <section className="py-14 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-gray-900 mb-2" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            ⭐ WHAT OUR CUSTOMERS SAY
          </h2>
          <p className="text-gray-500">Trusted by <span className="text-orange-600 font-semibold">50,000+</span> happy shoppers across India</p>
        </div>

        {/* Rating Summary */}
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          {[
            { label: 'Overall Rating', value: '4.8', stars: 5 },
            { label: 'Delivery Speed', value: '4.9', stars: 5 },
            { label: 'Product Quality', value: '4.7', stars: 5 },
            { label: 'Customer Support', value: '4.6', stars: 5 },
          ].map(item => (
            <div key={item.label} className="text-center">
              <div className="text-3xl text-gray-900 mb-0.5" style={{ fontWeight: 800 }}>{item.value}</div>
              <StarRating rating={item.stars} />
              <div className="text-xs text-gray-500 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={review.id}
                initial={{ x: direction * 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -direction * 60, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
              >
                {/* Review Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white ${review.color}`} style={{ fontWeight: 700 }}>
                    {review.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-gray-900" style={{ fontWeight: 700 }}>{review.name}</span>
                      {review.verified && (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">✓ Verified Purchase</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">{review.location} · {review.date}</div>
                    <div className="mt-1">
                      <StarRating rating={review.rating} />
                    </div>
                  </div>
                </div>

                <h3 className="text-gray-900 mb-2" style={{ fontWeight: 700 }}>"{review.title}"</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{review.text}</p>

                <div className="border-t border-gray-100 pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-gray-500">
                    Purchased: <span className="text-gray-700">{review.product}</span>
                  </div>
                  <button
                    onClick={() => markHelpful(review.id)}
                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      helpful.includes(review.id)
                        ? 'bg-orange-100 border-orange-300 text-orange-700'
                        : 'border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Helpful ({helpful.includes(review.id) ? review.helpful + 1 : review.helpful})
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Arrows */}
          <button
            onClick={prev}
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 p-2 bg-white border border-gray-200 rounded-full shadow hover:border-orange-300 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 p-2 bg-white border border-gray-200 rounded-full shadow hover:border-orange-300 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-orange-500' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'}`}
            />
          ))}
        </div>

        <div className="text-center mt-6">
          <a href="#" className="text-orange-500 hover:text-orange-600 text-sm">Read All Reviews →</a>
        </div>
      </div>
    </section>
  );
}
