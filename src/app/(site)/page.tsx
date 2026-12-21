import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";
import UrgentRequests from "@/components/HomePage/UrgentRequests";
import Features from "@/components/HomePage/Features";
import DonorCTA from "@/components/HomePage/DonorCTA";
import Contact from "@/components/HomePage/Contact";
import Reveal from "@/components/common/Reveal";

const Page = () => {
  return (
    <main className="flex-1">
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <Statistics />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal>
        <UrgentRequests />
      </Reveal>
      <Reveal>
        <Features />
      </Reveal>
      <Reveal>
        <DonorCTA />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
};

export default Page;
