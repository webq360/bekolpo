

import BestSeller from "@/components/modules/home/best-sellers/BestSeller";
import HeroSection from "@/components/modules/home/hero-section/HeroSection";
import BenefitsSection from "@/components/modules/home/benefits-section/BenefitsSection";
import TopCategories from "@/components/modules/home/top-categories/TopCategories";
import FlashDeals from "@/components/modules/home/flash-deals/FlashDeals";
import NewArrivals from "@/components/modules/home/new-arrivals/NewArrivals";
import TopBrands from "../../components/modules/home/top-brands/TopBrands";
import BottomBanner from "@/components/modules/home/bottom-banner/BottomBanner";
import NewSpringKnits from "@/components/modules/home/new-spring-knits/NewSpringKnits";
import SaveMore from "@/components/modules/home/save-more/SaveMore";
import AppPromo from "@/components/modules/home/app-promo/AppPromo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bekolpo | Home",
  description: "Vendor management website",
};
const HomePage = () => {
  return (
    <main className="space-y-2 md:space-y-6 lg:space-y-8 ">
      <HeroSection />

      <BenefitsSection />

      <TopCategories />

      <FlashDeals />

      <div className=" bg-white md:rounded-lg  p-4 ">
        <NewArrivals />
        <BestSeller />
      </div>
      <BottomBanner />
      <div className=" bg-white md:rounded-lg  py-5 ">
        <TopBrands />
      </div>
      <NewSpringKnits />
      <SaveMore />
      <AppPromo />
    </main>
  );
};

//

export default HomePage;
