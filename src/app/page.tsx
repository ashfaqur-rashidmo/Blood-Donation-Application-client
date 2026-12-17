import Hero from "@/components/HomePage/Hero";
import Statistics from "@/components/HomePage/Statistics";
import HowItWorks from "@/components/HomePage/HowItWorks";

const Page = () => {
  return (
    <main className="flex-1">
      <Hero />
      <Statistics />
      <HowItWorks />
    </main>
  );
};

export default Page;
