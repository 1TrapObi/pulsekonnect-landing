import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { Metrics } from "@/components/home/Metrics";
import { ProblemStatement } from "@/components/home/ProblemStatement";
import { SolutionOverview } from "@/components/home/SolutionOverview";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <ProblemStatement />
      <SolutionOverview />
      <Metrics />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
