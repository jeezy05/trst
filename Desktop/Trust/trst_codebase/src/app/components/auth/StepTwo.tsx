import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check } from "lucide-react";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";
import { ContactType } from "./AuthFlow";

interface StepTwoProps {
  contactValue: string;
  contactType: ContactType;
  onBack: () => void;
  onComplete: () => void;
}

export function StepTwo({ contactValue, contactType, onBack, onComplete }: StepTwoProps) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Auto-verify when all 4 digits are filled
  useEffect(() => {
    const allFilled = otp.every((digit) => digit !== "");
    if (allFilled && !isLoading && !isSuccess && !isError) {
      handleVerify();
    }
  }, [otp]);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance to next box
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
      setFocusedIndex(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // Auto-retreat to previous box
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    
    // Only process if exactly 4 digits
    if (/^\d{4}$/.test(pastedData)) {
      const digits = pastedData.split("");
      setOtp(digits);
      
      // Focus last box with staggered animation
      setTimeout(() => {
        inputRefs.current[3]?.focus();
        setFocusedIndex(3);
      }, 240); // 4 * 60ms
    }
  };

  const handleVerify = async () => {
    setIsLoading(true);
    setIsError(false);
    setErrorMessage("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate error (for demo - in real app this would check actual OTP)
    const isCorrect = otp.join("") === "1234"; // Mock validation

    if (isCorrect) {
      setIsSuccess(true);
      setIsLoading(false);
      
      // Wait for checkmark animation, then complete
      setTimeout(() => {
        onComplete();
      }, 1000);
    } else {
      setIsLoading(false);
      setIsError(true);
      setErrorMessage("Incorrect code. Try again.");
      
      // Clear OTP after shake animation
      setTimeout(() => {
        setOtp(["", "", "", ""]);
        setIsError(false);
        setErrorMessage("");
        inputRefs.current[0]?.focus();
        setFocusedIndex(0);
      }, 600);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    
    setResendCooldown(30);
    // Simulate resend API call
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  const allFilled = otp.every((digit) => digit !== "");
  const isButtonActive = allFilled && !isLoading && !isSuccess;

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center">
      {/* Logo - Top Left */}
      <button 
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 md:left-12 transition-opacity duration-300 hover:opacity-70"
      >
        <img src={logoLight} alt="trst" className="h-8" />
      </button>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-20 left-8 md:left-12 transition-opacity duration-300"
        style={{ color: "#F0F0F0", opacity: 0.5 }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        <ArrowLeft size={20} strokeWidth={1.5} />
      </button>

      {/* Main Content - Centered with upward bias (45% from top on mobile, centered on desktop) */}
      <div className="w-full px-8 md:px-0" style={{ marginTop: "-5vh" }}>
        <div className="max-w-[400px] mx-auto">
          {/* Step Label */}
          <p
            className="text-[11px] font-light mb-6"
            style={{
              color: "#F0F0F0",
              opacity: 0.4,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            STEP 2 OF 2
          </p>

          {/* Headline */}
          <h1
            className="text-[48px] font-light leading-[1.2] mb-4"
            style={{ color: "#F0F0F0" }}
          >
            Four digits.
            <br />
            That's all.
          </h1>

          {/* Supporting Text */}
          <p
            className="text-[14px] font-normal mb-12"
            style={{ color: "#F0F0F0", opacity: 0.55 }}
          >
            Sent to{" "}
            <span style={{ opacity: 1 }}>{contactValue}</span>.
          </p>

          {/* OTP Input Boxes */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {otp.map((digit, index) => (
              <motion.div
                key={index}
                className="relative"
                animate={isError ? { x: [0, -6, 6, -6, 6, 0] } : {}}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <input
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={index === 0 ? handlePaste : undefined}
                  onFocus={() => setFocusedIndex(index)}
                  className="w-14 h-16 bg-transparent border-0 border-b text-center text-[32px] font-light outline-none transition-all duration-300"
                  style={{
                    color: "#F0F0F0",
                    borderBottomWidth: focusedIndex === index && !isError ? "2px" : "1px",
                    borderBottomColor: isError
                      ? "#FF4444"
                      : focusedIndex === index
                      ? "#00C2FF"
                      : "rgba(240, 240, 240, 0.25)",
                    caretColor: "#00C2FF",
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-normal text-center mb-6"
              style={{ color: "#FF4444" }}
            >
              {errorMessage}
            </motion.p>
          )}

          {/* Resend Option */}
          <div className="text-center mb-10">
            <p className="text-[13px]" style={{ color: "#F0F0F0", opacity: 0.4 }}>
              Didn't receive it?{" "}
              {resendCooldown > 0 ? (
                <span style={{ color: "#00C2FF", opacity: 0.6 }}>
                  Resend in 0:{resendCooldown.toString().padStart(2, "0")}
                </span>
              ) : (
                <button
                  onClick={handleResend}
                  className="transition-opacity duration-300 hover:opacity-100"
                  style={{ color: "#00C2FF" }}
                >
                  Resend
                </button>
              )}
            </p>
          </div>

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={!isButtonActive}
            className="relative w-full h-12 border text-[14px] font-medium overflow-hidden transition-all duration-300"
            style={{
              borderColor: isSuccess
                ? "#F0F0F0"
                : isButtonActive
                ? "#00C2FF"
                : "rgba(0, 194, 255, 0.2)",
              color: isSuccess
                ? "#F0F0F0"
                : isButtonActive
                ? "#00C2FF"
                : "rgba(0, 194, 255, 0.2)",
              borderWidth: "1px",
              borderRadius: "2px",
              letterSpacing: "0.05em",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              if (isButtonActive) {
                e.currentTarget.style.backgroundColor = "rgba(0, 194, 255, 0.08)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            {isLoading ? (
              <motion.div
                className="absolute top-1/2 left-0 h-[1px]"
                style={{ backgroundColor: "#00C2FF" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            ) : isSuccess ? (
              <motion.div
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                <Check size={24} strokeWidth={1.5} />
              </motion.div>
            ) : (
              "Verify"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}