import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import logoLight from "../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";
import logoDark from "../../assets/c0598ef85c23c416e9f7413db0e95acc696ca2b7.png";

export function Navigation() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      const viewportHeight = window.innerHeight;
      const section = Math.floor(latest / viewportHeight);
      
      setIsScrolled(latest > viewportHeight * 0.1);
      // Section 0 (Hero) and Section 2 (HowItWorks) are light mode
      // Section 1 (ProblemSolution) and Section 3 (Organizations) are dark mode
      setIsDarkSection(section === 1 || section === 3);
    });
  }, [scrollY]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-12 py-8 flex items-center justify-between transition-all duration-300"
      style={{
        backgroundColor: isScrolled 
          ? isDarkSection 
            ? "rgba(10, 15, 44, 0.9)" 
            : "rgba(240, 240, 240, 0.9)"
          : "transparent",
        borderBottom: isScrolled 
          ? isDarkSection
            ? "1px solid rgba(0, 194, 255, 0.1)"
            : "1px solid rgba(10, 15, 44, 0.1)"
          : "none",
      }}
    >
      <img 
        src={isDarkSection ? logoLight : logoDark} 
        alt="trst" 
        className="h-8 transition-all duration-300"
      />
      <div 
        className="flex gap-12 text-sm font-light tracking-wide transition-colors duration-300"
        style={{ color: isDarkSection ? "#F0F0F0" : "#0A0F2C" }}
      >
        <a
          href="#how-it-works"
          onClick={(e) => handleClick(e, "#how-it-works")}
          className="hover:text-[#00C2FF] transition-colors cursor-pointer"
        >
          How it works
        </a>
        <a
          href="#organisations"
          onClick={(e) => handleClick(e, "#organisations")}
          className="hover:text-[#00C2FF] transition-colors cursor-pointer"
        >
          For Organisations
        </a>
        <button
          onClick={() => navigate("/auth/login")}
          className="hover:text-[#00C2FF] transition-colors cursor-pointer"
        >
          Log In
        </button>
        <button
          onClick={() => navigate("/auth")}
          className="hover:text-[#00C2FF] transition-colors cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}