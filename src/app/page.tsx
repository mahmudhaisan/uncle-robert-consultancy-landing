import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import LogoMarquee from "@/components/sections/LogoMarquee";
import Timeline from "@/components/sections/Timeline";
import BentoServices from "@/components/sections/BentoServices";
import StackingShowcase from "@/components/sections/StackingShowcase";
import StatsCounter from "@/components/sections/StatsCounter";
import Methodology from "@/components/sections/Methodology";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import ContactFooter from "@/components/sections/ContactFooter";
import Team from "@/components/sections/Team";
import Blog from "@/components/sections/Blog";
import VideoShowcase from "@/components/sections/VideoShowcase";
import LeadCapture from "@/components/sections/LeadCapture";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <VideoShowcase />
      <Timeline />
      <BentoServices />
      <Team />
      <StackingShowcase />
      <Blog />
      <LeadCapture />
      <StatsCounter />
      <Methodology />
      <Pricing />
      <Testimonials />
      <ContactFooter />
    </main>
  );
}
