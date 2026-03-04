import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function ProblemSolution() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const fingerprintScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1.4]);
  const fingerprintOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.03, 0.03, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: "#0A0F2C" }}
    >
      {/* Fingerprint background */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: fingerprintOpacity, scale: fingerprintScale }}
      >
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="250" stroke="#00C2FF" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="220" stroke="#00C2FF" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="190" stroke="#00C2FF" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="160" stroke="#00C2FF" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="130" stroke="#00C2FF" strokeWidth="1" fill="none" />
          <circle cx="300" cy="300" r="100" stroke="#00C2FF" strokeWidth="1" fill="none" />
        </svg>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-[960px] w-full px-8 flex items-center justify-center gap-16">
        {/* Left column - Problem */}
        <div className="flex-1">
          <motion.p
            className="text-[11px] uppercase tracking-[0.2em] mb-8 font-light"
            style={{ color: "#F0F0F0", opacity: 0.4 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            The World Today
          </motion.p>

          <motion.h2
            className="text-[52px] leading-[1.2] font-semibold tracking-tight mb-12"
            style={{ color: "#F0F0F0" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            AI can fake anything.
          </motion.h2>

          <div className="space-y-6">
            {["Your photo — altered.", "Your recording — fabricated.", "Your evidence — questioned."].map(
              (text, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                >
                  <p className="text-[14px] font-light" style={{ color: "#F0F0F0", opacity: 0.6, lineHeight: 2 }}>
                    {text}
                  </p>
                  <motion.div
                    className="absolute top-1/2 left-0 h-[1px] bg-[#F0F0F0]"
                    style={{ opacity: 0.3 }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                  />
                </motion.div>
              )
            )}
          </div>
        </div>

        {/* Vertical divider */}
        <motion.div
          className="h-[400px] w-[1px] bg-[#F0F0F0]"
          style={{ opacity: 0.2 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Right column - Solution */}
        <div className="flex-1">
          <motion.p
            className="text-[11px] uppercase tracking-[0.2em] mb-8 font-light"
            style={{ color: "#00C2FF" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            TRST
          </motion.p>

          <motion.h2
            className="text-[52px] leading-[1.2] font-semibold tracking-tight mb-12"
            style={{ color: "#F0F0F0" }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Unless it's sealed.
          </motion.h2>

          <div className="space-y-6">
            {[
              "Recorded in-app. Locked at source.",
              "Signed by your device. Verified by your face.",
              "Shared as a Seal. Immutable forever.",
            ].map((text, i) => (
              <motion.p
                key={i}
                className="text-[14px] font-light"
                style={{ color: "#F0F0F0", opacity: 0.6, lineHeight: 2 }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 0.6, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}