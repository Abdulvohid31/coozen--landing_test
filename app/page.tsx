import Achievements from "@/components/sections/achievements";
import AiInfo from "@/components/sections/aiInfo";
import Faq from "@/components/sections/faq";
import ForWhomAI from "@/components/sections/forWhomAI";
import HeroSection from "@/components/sections/heroSection";
import MobileSection from "@/components/sections/mobile";
import Partners from "@/components/sections/partners";
import SavePayment from "@/components/sections/savePayment";
// import ScrollRunner from "@/components/sections/ScrollRunner";
import UserMap from "@/components/sections/userMap";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ForWhomAI />
      <AiInfo />
      <SavePayment />
      <Achievements />
      <Partners />
      <UserMap />
      <MobileSection />
      <Faq />
      <Footer />
    </>
  );
}
