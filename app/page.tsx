import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ChatFlowSection } from "@/components/chat-flow-section";
import { ReferencesSection } from "@/components/references-section";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-[#1F1F1F] dark:text-white">
      <Navbar />
      <HeroSection />
      <ChatFlowSection />
      <ReferencesSection />
      <AboutSection />
      <Footer />
    </div>
  );
}
