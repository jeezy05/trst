import { motion } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function OrgWelcome() {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0A0F2C" }}
    >
      {/* Centered Content Stack */}
      <div className="flex flex-col items-center">
        {/* Phase 1: Logo + Line */}
        <motion.div
          className="flex flex-col items-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0 }}
        >
          <img src={logoLight} alt="trst" className="h-9 mb-4" />
          <motion.div
            style={{
              width: "80px",
              height: "1px",
              backgroundColor: "#00C2FF",
            }}
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.div>

        {/* Phase 2: Organisation Name */}
        <motion.h1
          className="text-[28px] font-light text-center mb-3"
          style={{ color: "#F0F0F0", opacity: 0.8 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          Your Organisation
        </motion.h1>

        {/* Phase 3: Supporting Line */}
        <motion.p
          className="text-[14px] font-normal text-center mb-2"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.4, delay: 1.1 }}
        >
          Let's set up your team's vault.
        </motion.p>

        {/* Phase 4: Secondary Line */}
        <motion.p
          className="text-[12px] font-normal text-center mb-12"
          style={{ color: "#F0F0F0", opacity: 0.3 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.4, delay: 1.6 }}
        >
          This takes about 3 minutes.
        </motion.p>

        {/* Phase 5: CTA */}
        <motion.button
          onClick={() => navigate("/auth/org/setup")}
          className="text-[14px] font-medium transition-all duration-200"
          style={{ color: "#00C2FF" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 2.2 }}
          onMouseEnter={(e) => {
            e.currentTarget.style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          Begin Setup →
        </motion.button>
      </div>
    </div>
  );
}
