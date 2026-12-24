import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";
import UrgentRequests from "@/components/HomePage/UrgentRequests";
import Features from "@/components/HomePage/Features";
import DonorCTA from "@/components/HomePage/DonorCTA";
import Contact from "@/components/HomePage/Contact";
import AiAgent from "@/components/HomePage/AiAgent";
import Reveal from "@/components/common/Reveal";

const Page = () => {
  return (
    <main className="flex-1">
      {/* Hero is above the fold: render it immediately instead of waiting
          for the scroll reveal to hydrate (avoids a blank first paint). */}
      <Hero />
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
      <AiAgent />
    </main>
  );
};

export default Page;
