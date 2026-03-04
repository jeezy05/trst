import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

export function Hero() {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  
  const circle1Scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const circle1Opacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.15, 0.08, 0]);
  
  const circle2Scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const circle2Opacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.15, 0.08, 0]);
  
  const dotsOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.08, 0.04, 0]);
  const dotsY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: "#F0F0F0" }}
    >
      {/* Parallax background layers */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: circle1Opacity, scale: circle1Scale }}
      >
        <div
          className="rounded-full border"
          style={{
            width: "800px",
            height: "800px",
            borderColor: "#00C2FF",
            borderWidth: "1px",
          }}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: circle2Opacity, scale: circle2Scale }}
      >
        <div
          className="rounded-full border"
          style={{
            width: "500px",
            height: "500px",
            borderColor: "#00C2FF",
            borderWidth: "1px",
          }}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0"
        style={{ opacity: dotsOpacity, y: dotsY }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle, #00C2FF 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center max-w-[960px] px-8"
        style={{ opacity, y }}
      >
        <h1 className="text-[72px] leading-[1.1] font-semibold tracking-tight mb-8" style={{ color: "#0A0F2C" }}>
          What you <span style={{ color: "#00C2FF" }}>captured</span>, is what they'll see.
        </h1>

        <p className="text-[16px] font-light mb-16" style={{ color: "#0A0F2C", opacity: 0.6 }}>
          trst seals your files with cryptographic proof —<br />
          untouched, unaltered, undeniable.
        </p>

        <div className="flex items-center justify-center gap-8">
          <button
            onClick={() => navigate("/auth")}
            className="px-8 py-4 border font-light text-base tracking-wide hover:bg-[#00C2FF] hover:bg-opacity-10 transition-all duration-300"
            style={{
              borderColor: "#00C2FF",
              color: "#00C2FF",
              borderWidth: "1px",
              backgroundColor: "transparent",
            }}
          >
            Get Started
          </button>
          <button
            className="px-8 py-4 font-light text-base tracking-wide flex items-center gap-2 hover:text-[#00C2FF] transition-colors duration-300"
            style={{ color: "#0A0F2C", opacity: 0.7 }}
          >
            Verify a Seal
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}