import { motion, useScroll, useTransform } from "motion/react";
import { Camera, ScanFace, CircleDot, Link2 } from "lucide-react";
import { useRef } from "react";

const features = [
  {
    number: "01",
    icon: Camera,
    title: "Captured in-app",
    description:
      "No uploads. Every file must be recorded inside trst — photo, video, or audio — ensuring the moment of creation is authentic and unmanipulated.",
  },
  {
    number: "02",
    icon: ScanFace,
    title: "Verified by your face",
    description:
      "Face ID confirmation at every log. Your biometric is the key. No one else can file under your identity.",
  },
  {
    number: "03",
    icon: CircleDot,
    title: "Sealed with metadata",
    description:
      "Every file is locked with a cryptographic package: your name, timestamp, GPS, device signature, and a SHA-256 file hash. Tamper-proof by design.",
  },
  {
    number: "04",
    icon: Link2,
    title: "Shared as a Seal",
    description:
      "Generate a view-only Seal link. The recipient sees the file, the proof, and the verification — and nothing else.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const dotsY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const dotsOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.08, 0.08, 0]);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center py-[120px]"
      style={{ backgroundColor: "#F0F0F0" }}
    >
      {/* Dot grid background */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: dotsOpacity, y: dotsY }}
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle, #00C2FF 2px, transparent 2px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-[960px] w-full px-8">
        {/* Section header */}
        <motion.p
          className="text-center text-[11px] uppercase tracking-[0.2em] mb-6 font-light"
          style={{ color: "#0A0F2C", opacity: 0.4 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          How TRST Works
        </motion.p>

        <motion.h2
          className="text-center text-[56px] leading-[1.2] font-semibold tracking-tight mb-16"
          style={{ color: "#0A0F2C" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Four steps to absolute proof.
        </motion.h2>

        {/* Divider line */}
        <motion.div
          className="w-full h-[1px] bg-[#0A0F2C] mb-16"
          style={{ opacity: 0.1 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Feature cards */}
        <div className="grid grid-cols-4 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                className="flex flex-col"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
              >
                <div className="mb-6">
                  <Icon size={16} strokeWidth={1.5} style={{ color: "#0A0F2C", opacity: 0.6 }} />
                </div>
                <p className="text-[11px] mb-4 font-light" style={{ color: "#00C2FF" }}>
                  {feature.number}
                </p>
                <h3 className="text-[24px] font-normal mb-4" style={{ color: "#0A0F2C" }}>
                  {feature.title}
                </h3>
                <p className="text-[13px] font-light leading-relaxed" style={{ color: "#0A0F2C", opacity: 0.55 }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}