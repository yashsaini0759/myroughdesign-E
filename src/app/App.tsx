import { Navbar } from './components/Navbar';
import { PromoBanner } from './components/PromoBanner';
import { Hero } from './components/Hero';
import { FlashDeals } from './components/FlashDeals';
import { TrendingSection } from './components/TrendingSection';
import { CategoryCards } from './components/CategoryCards';
import { BestSellers } from './components/BestSellers';
import { NearbyRetailers } from './components/NearbyRetailers';
import { Testimonials } from './components/Testimonials';
import { TrustBuilders } from './components/TrustBuilders';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <PromoBanner />
      <Navbar />
      <main>
        <Hero />
        <FlashDeals />
        <TrendingSection />
        <CategoryCards />
        <BestSellers />
        <NearbyRetailers />
        <Testimonials />
        <TrustBuilders />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
