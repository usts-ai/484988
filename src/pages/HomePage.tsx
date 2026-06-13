import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import StatsBar from "../components/StatsBar";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedListings from "../components/FeaturedListings";
import GeoSection from "../components/GeoSection";
import HowItWorks from "../components/HowItWorks";
import PaymentSection from "../components/PaymentSection";
import ReviewsSection from "../components/ReviewsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <CategoryGrid />
        <FeaturedListings />
        <GeoSection />
        <HowItWorks />
        <PaymentSection />
        <ReviewsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
