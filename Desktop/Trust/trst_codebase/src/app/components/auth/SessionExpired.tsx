import { useState } from "react";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import { useNavigate } from "react-router";

interface SessionExpiredProps {
  userContact?: string;
  onDismiss?: () => void;
}

export function SessionExpired({ 
  userContact = "user@example.com",
  onDismiss 
}: SessionExpiredProps) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    // Navigate to OTP with session context
    navigate("/auth/otp", { 
      state: { 
        contact: userContact,
        context: "session",
        onSuccess: onDismiss
      } 
    });
  };

  const handleNotYou = () => {
    navigate("/auth/login");
  };

  return (
    <motion.div
      className="fixed inset-0 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Dimmed background with blur */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundColor: "#0A0F2C",
          opacity: 0.85,
          backdropFilter: "blur(3px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 0.3 }}
      />

      {/* Bottom Sheet */}
      <motion.div
        className="absolute bottom-0 left-0 right-0"
        style={{
          backgroundColor: "#0D1535",
          height: "60vh",
          borderTop: "1px solid rgba(0, 194, 255, 0.2)",
        }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Handle bar */}
        <div className="flex justify-center pt-3">
          <div
            style={{
              width: "40px",
              height: "3px",
              backgroundColor: "#F0F0F0",
              opacity: 0.15,
              borderRadius: "2px",
            }}
          />
        </div>

        {/* Content */}
        <div className="px-12 pt-8">
          {/* Wax seal icon with pulse animation */}
          <div className="flex justify-center mb-5">
            <motion.div
              className="relative"
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Outer ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  width: "40px",
                  height: "40px",
                  border: "1px solid rgba(240, 240, 240, 0.3)",
                }}
              />
              {/* Inner ring */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "24px",
                  height: "24px",
                  border: "1px solid rgba(240, 240, 240, 0.3)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
              {/* Center dot */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "4px",
                  height: "4px",
                  backgroundColor: "#00C2FF",
                  opacity: 0.8,
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </motion.div>
          </div>

          {/* Headline */}
          <h2
            className="text-[28px] font-light text-center mb-2"
            style={{ color: "#F0F0F0" }}
          >
            Session locked.
          </h2>

          {/* Supporting lines */}
          <p
            className="text-[13px] font-normal text-center mb-8"
            style={{ color: "#F0F0F0", opacity: 0.5, lineHeight: 1.7 }}
          >
            Your vault secured after inactivity.
            <br />
            Enter your code to continue.
          </p>

          {/* Pre-filled contact field (read-only) */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <label
                className="block text-[10px] font-light"
                style={{
                  color: "#F0F0F0",
                  opacity: 0.35,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                EMAIL OR PHONE
              </label>
              <Lock
                size={12}
                strokeWidth={1.5}
                style={{ color: "#F0F0F0", opacity: 0.3 }}
              />
            </div>
            <div
              className="w-full border-0 border-b pb-3 text-[14px] font-normal"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor: "rgba(240, 240, 240, 0.25)",
                opacity: 0.8,
              }}
            >
              {userContact}
            </div>
            <div className="flex justify-end mt-2">
              <button
                onClick={handleNotYou}
                className="text-[12px] font-normal transition-opacity duration-200"
                style={{ color: "#00C2FF", opacity: 0.4 }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
              >
                Not you?
              </button>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleSendCode}
            disabled={isLoading}
            className="relative w-full overflow-hidden transition-all duration-300"
            style={{
              height: "48px",
              border: "1px solid #00C2FF",
              borderRadius: "2px",
              backgroundColor: "transparent",
              color: "#00C2FF",
            }}
          >
            {isLoading ? (
              <motion.div
                className="absolute top-1/2 left-0 h-[1px]"
                style={{ backgroundColor: "#00C2FF", transform: "translateY(-50%)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            ) : (
              <span
                className="text-[14px] font-medium"
                style={{ letterSpacing: "0.05em" }}
              >
                Send Verification Code
              </span>
            )}
          </button>
        </div>

        {/* Bottom reassurance */}
        <div className="absolute bottom-5 left-0 right-0 text-center px-6">
          <p className="text-[11px]" style={{ color: "#F0F0F0", opacity: 0.2 }}>
            This is standard security. Your files are safe.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
