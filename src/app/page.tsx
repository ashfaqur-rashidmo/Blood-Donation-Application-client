import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";
import UrgentRequests from "@/components/HomePage/UrgentRequests";

const Page = () => {
  return (
    <main className="flex-1">
      <Hero />
      <Statistics />
      <HowItWorks />
      <UrgentRequests />
    </main>
  );
};

export default Page;
