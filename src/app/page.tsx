import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";
import UrgentRequests from "@/components/HomePage/UrgentRequests";
import Features from "@/components/HomePage/Features";
import DonorCTA from "@/components/HomePage/DonorCTA";
import Contact from "@/components/HomePage/Contact";

const Page = () => {
  return (
    <main className="flex-1">
      <Hero />
      <Statistics />
      <HowItWorks />
      <UrgentRequests />
      <Features />
      <DonorCTA />
      <Contact />
    </main>
  );
};

export default Page;
