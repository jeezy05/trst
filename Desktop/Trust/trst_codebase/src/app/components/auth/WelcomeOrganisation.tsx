import { motion } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

interface WelcomeOrganisationProps {
  name: string;
}

export function WelcomeOrganisation({
  name,
}: WelcomeOrganisationProps) {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-advance after 1800ms
    const timer = setTimeout(() => {
      navigate("/setup");
    }, 1800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0A0F2C" }}
    >
      <div className="flex flex-col items-center">
        {/* trst Logo - Centered, Larger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-6"
        >
          <img src={logoLight} alt="trst" className="h-9" />
        </motion.div>

        {/* Horizontal Line - Draws Left to Right */}
        <motion.div
          className="mb-8"
          style={{
            width: "80px",
            height: "1px",
            backgroundColor: "#00C2FF",
            originX: 0,
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        />

        {/* Welcome Message */}
        <motion.h1
          className="text-[24px] font-light mb-3"
          style={{ color: "#F0F0F0" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.9 }}
        >
          Welcome,{" "}
          <span style={{ color: "#00C2FF" }}>{name}</span>.
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          className="text-[14px] font-normal"
          style={{ color: "#F0F0F0", opacity: 0.55 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.55, y: 0 }}
          transition={{ duration: 0.4, delay: 1.1 }}
        >
          Let's set up your organisation.
        </motion.p>
      </div>
    </div>
  );
}