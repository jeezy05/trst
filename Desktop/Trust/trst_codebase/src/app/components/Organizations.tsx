import { motion, useScroll, useTransform } from "motion/react";
import { Network, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router";

const orgFeatures = [
  {
    icon: Network,
    title: "Internal Sharing",
    description: "Share sealed files directly to colleagues by name or department — no external links, no leaks.",
  },
  {
    icon: Lock,
    title: "Closed Clusters",
    description: "Create encrypted evidence groups for cases, audits, or investigations — with full access logs.",
  },
  {
    icon: ShieldCheck,
    title: "Admin Controls",
    description: "Define who logs, who shares, who sees. Full compliance-grade permission management.",
  },
];

export function Organizations() {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const sealOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.06, 0.06, 0]);
  const sealScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);

  return (
    <section
      id="organisations"
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex flex-col justify-between py-[120px]"
      style={{ backgroundColor: "#0A0F2C" }}
    >
      {/* Wax seal circle background */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center"
        style={{ opacity: sealOpacity, scale: sealScale }}
      >
        <div className="relative">
          <div
            className="rounded-full border"
            style={{
              width: "600px",
              height: "600px",
              borderColor: "#00C2FF",
              borderWidth: "1px",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{
              width: "400px",
              height: "400px",
              borderColor: "#00C2FF",
              borderWidth: "1px",
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "16px",
              height: "16px",
              backgroundColor: "#00C2FF",
              opacity: 0.4,
            }}
          />
        </div>
      </motion.div>

      {/* Top half - Organizations */}
      <div className="relative z-10 max-w-[960px] w-full mx-auto px-8">
        <motion.p
          className="text-[11px] uppercase tracking-[0.2em] mb-6 font-light"
          style={{ color: "#F0F0F0", opacity: 0.4 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          For Organisations
        </motion.p>

        <motion.h2
          className="text-[56px] leading-[1.2] font-semibold tracking-tight mb-16"
          style={{ color: "#F0F0F0" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Built for teams that cannot afford doubt.
        </motion.h2>

        <div className="space-y-0">
          {orgFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                className="flex items-start justify-between gap-12 py-8 border-t"
                style={{ borderColor: "rgba(240, 240, 240, 0.1)" }}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              >
                <div className="flex items-center gap-4 min-w-[200px]">
                  <Icon size={16} strokeWidth={1.5} style={{ color: "#F0F0F0", opacity: 0.6 }} />
                  <h3 className="text-[18px] font-normal" style={{ color: "#F0F0F0" }}>
                    {feature.title}
                  </h3>
                </div>
                <p className="text-[14px] font-light flex-1" style={{ color: "#F0F0F0", opacity: 0.6 }}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom half - Final CTA */}
      <div id="get-started" className="relative z-10 max-w-[960px] w-full mx-auto px-8 text-center mt-auto">
        <motion.h2
          className="text-[80px] leading-[1.2] font-semibold tracking-tight mb-12"
          style={{ color: "#F0F0F0" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your truth. Sealed<span style={{ color: "#00C2FF" }}>.</span>
        </motion.h2>

        <motion.div
          className="flex items-center justify-center gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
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
            Start for Free
          </button>
          <button
            className="px-8 py-4 font-light text-base tracking-wide flex items-center gap-2 hover:text-[#00C2FF] transition-colors duration-300"
            style={{ color: "#F0F0F0", opacity: 0.7 }}
          >
            Request Org Demo
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </motion.div>

        <motion.footer
          className="text-[11px] font-light"
          style={{ color: "#F0F0F0", opacity: 0.3 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          trst © 2025  ·  Privacy  ·  Terms  ·  Verify a Seal
        </motion.footer>
      </div>
    </section>
  );
}