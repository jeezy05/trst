import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function OrgVaultEntry() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orgName, memberCount = 0 } = location.state || {};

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
          className="text-[24px] font-light text-center mb-3"
          style={{ color: "#F0F0F0" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          {orgName || "Your Organisation"}
        </motion.h1>

        {/* Phase 3: Status Line */}
        <motion.p
          className="text-[14px] font-normal text-center mb-2"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.4, delay: 1.0 }}
        >
          Organisation Vault activated.
        </motion.p>

        {/* Phase 4: Invitations Sent (if any) */}
        {memberCount > 0 && (
          <motion.p
            className="text-[13px] font-normal text-center mb-12"
            style={{ color: "#00C2FF", opacity: 0.6 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 0.4, delay: 1.3 }}
          >
            {memberCount} invitation{memberCount !== 1 ? "s" : ""} sent.
          </motion.p>
        )}

        {/* Phase 5: CTA */}
        <motion.button
          onClick={() => navigate("/vault")}
          className="text-[14px] font-medium transition-all duration-200"
          style={{ color: "#00C2FF", marginTop: memberCount > 0 ? 0 : 48 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.9 }}
          onMouseEnter={(e) => {
            e.currentTarget.style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textDecoration = "none";
          }}
        >
          Continue as Admin →
        </motion.button>
      </div>
    </div>
  );
}
