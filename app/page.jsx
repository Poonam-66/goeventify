// import Hero from "./components/Hero";
import HeroMain from "./components/HeroMain";
import AIAssistant from "./components/AIAssistant";
import Services from "./components/Services";
import Process from "./components/Process";
import TopRatedVendors from "./components/TopRatedVendors";
import TestimonialsSection from "./components/TestimonialsSection";
import AppDownloadSection from "./components/AppDownloadSection";
import CTASection from "./components/CTASection";
import SponsoredAds from "./components/SponsoredAds";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <Hero /> */}
      <HeroMain/>
      <Services />
      <Process/>
      <SponsoredAds/>
      <TopRatedVendors/>
      <AppDownloadSection /> 
      <TestimonialsSection/>
      <CTASection/>
      <AIAssistant />

    </div>
  );
}
