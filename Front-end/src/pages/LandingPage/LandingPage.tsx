import Header from "../Header";
import HeroSection from "./HeroSection";
import DestinationsSection from "./DestinationsSection";
import FeaturedStays from "./FeaturedStays";
import WhyTraveloke from "./WhyTraveloke";
import Footer from "../Footer";

/** Home page: hero search, destinations, top-rated hotels and selling points. */
function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DestinationsSection />
        <FeaturedStays />
        <WhyTraveloke />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
