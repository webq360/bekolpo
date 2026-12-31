import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import StatsBar from "@/components/StatsBar";
import WhySellSection from "@/components/WhySellSection";
import SuccessStories from "@/components/SuccessStories";
import JourneySection from "@/components/JourneySection";
import GrowSmarterSection from "@/components/GrowSmarterSection";
import SellerCenterPreview from "@/components/SellerCenterPreview";
import Footer from "@/components/Footer";

export default function SellerHomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BenefitsSection />
        <StatsBar />
        <WhySellSection />
        <SuccessStories />
        <JourneySection />
        <GrowSmarterSection />
        <SellerCenterPreview />
      </main>
      <Footer />
    </div>
  );
}
