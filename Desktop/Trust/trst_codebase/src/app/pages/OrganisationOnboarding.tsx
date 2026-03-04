import { motion } from "motion/react";

export function OrganisationOnboarding() {
  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1
          className="text-[64px] font-light mb-4"
          style={{ color: "#F0F0F0" }}
        >
          Organisation Setup
        </h1>
        <p
          className="text-[16px] font-light"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
        >
          Let's configure your team's vault.
        </p>
        <div
          className="mt-8 w-16 h-[1px] mx-auto"
          style={{ backgroundColor: "#00C2FF", opacity: 0.3 }}
        />
      </motion.div>
    </div>
  );
}
