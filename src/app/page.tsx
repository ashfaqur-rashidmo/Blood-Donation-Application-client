import Navbar from "@/components/HomePage/Navbar";
import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";
import UrgentRequests from "@/components/HomePage/UrgentRequests";
import Features from "@/components/HomePage/Features";
import DonorCTA from "@/components/HomePage/DonorCTA";
import Contact from "@/components/HomePage/Contact";
import Footer from "@/components/HomePage/Footer";
import AiAgent from "@/components/HomePage/AiAgent";

const Page = () => {
  return (
    <main className="flex-1">
      {/* <Navbar /> */}
      <Hero />
      <Statistics />
      <HowItWorks />
      <UrgentRequests />
      <Features />
      <DonorCTA />
      <Contact />
      {/* <Footer /> */}
      <AiAgent />
    </main>
  );
};

export default Page;
