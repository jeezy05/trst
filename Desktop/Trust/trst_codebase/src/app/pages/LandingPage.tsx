import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { ProblemSolution } from "../components/ProblemSolution";
import { HowItWorks } from "../components/HowItWorks";
import { Organizations } from "../components/Organizations";
import { CustomCursor } from "../components/CustomCursor";
import { ScrollProgress } from "../components/ScrollProgress";

export function LandingPage() {
  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
      <div className="relative" style={{ fontFamily: "Inter, sans-serif", position: "relative" }}>
        <CustomCursor />
        <ScrollProgress />
        <Navigation />
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Organizations />
      </div>
    </>
  );
}