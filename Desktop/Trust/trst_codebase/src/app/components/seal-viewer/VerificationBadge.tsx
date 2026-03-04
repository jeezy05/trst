import { motion } from "motion/react";
import { Check } from "lucide-react";

interface VerificationBadgeProps {
  animate?: boolean;
}

export function VerificationBadge({ animate = true }: VerificationBadgeProps) {
  return (
    <motion.div
      className="inline-flex items-center h-[40px] px-4 gap-3"
      style={{
        border: "1px solid rgba(0, 194, 255, 0.6)",
        borderRadius: "2px",
      }}
      initial={animate ? { opacity: 0 } : undefined}
      animate={animate ? { opacity: 1 } : undefined}
      transition={animate ? { delay: 0.8, duration: 0.6 } : undefined}
    >
      {/* Wax seal motif icon - simplified circle with seal impression */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ color: "#00C2FF" }}
      >
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 4v8M4 8h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <span
        className="text-[10px] font-semibold"
        style={{
          color: "#00C2FF",
          letterSpacing: "0.2em",
        }}
      >
        VERIFIED BY TRST
      </span>

      <div className="flex-1" />

      <Check size={14} strokeWidth={1.5} style={{ color: "#00C2FF" }} />
    </motion.div>
  );
}
