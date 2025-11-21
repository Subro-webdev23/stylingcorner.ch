import { Footer } from "components/app/footer";
import AllInOne from "./all-in-one";
import AppDownloadSection from "./App_Download_Section";
import Brouchst from "./brouchst";
import CTASection from "./CTA";
import FAQSection from "./FAQ_section";
import Hero from "./Hero";
import './home.css';
import LeadPlat from "./lead-plat";
import Navbar from "./navbar";
import OnePlatform from "./one-platform";
import PartnerCompanies from "./PartnerCompanies";
import PlatformGallerySection from "./PlatForm_Gallery_Section";
import StatsSlider from "./stats-slide";
import SuccessServicesSection from "./Success_Service";
import SupportSection from "./SupportSection";
import TrustPlat from "./trust-plat";


function Business() {
  return (
    <div className="bg-white h-full  text-black home">
      <Navbar />
      <Hero />
      <PartnerCompanies />
      <OnePlatform />
      <Brouchst />
      <AllInOne />
      <LeadPlat />
      <TrustPlat />
      <StatsSlider />
      <SuccessServicesSection />
      <SupportSection />
      <FAQSection />
      <PlatformGallerySection />
      <CTASection />
      <AppDownloadSection />
      <Footer />
    </div>
  );
}

export default Business;
