import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";
import { ContactType } from "./AuthFlow";

interface StepOneProps {
  onComplete: (value: string, type: ContactType) => void;
}

export function StepOne({ onComplete }: StepOneProps) {
  const navigate = useNavigate();
  const [contactType, setContactType] = useState<ContactType>("email");
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isValid = value.length > 0;
  const placeholder = contactType === "email" ? "email or phone" : "email or phone";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValid || isLoading) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onComplete(value, contactType);
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center">
      {/* Logo - Top Left */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 md:left-12 transition-opacity duration-300 hover:opacity-70"
      >
        <img src={logoLight} alt="trst" className="h-8" />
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
            STEP 1 OF 2
          </p>

          {/* Headline */}
          <h1
            className="text-[48px] font-light leading-[1.2] mb-4"
            style={{ color: "#F0F0F0" }}
          >
            Your identity,
            <br />
            nothing else.
          </h1>

          {/* Supporting Text */}
          <p
            className="text-[14px] font-normal mb-12"
            style={{ color: "#F0F0F0", opacity: 0.55 }}
          >
            Enter your email or phone number.
            <br />
            We'll send a 4-digit code.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Input Field */}
            <div className="relative mb-2">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholder}
                disabled={isLoading}
                className="w-full bg-transparent border-0 border-b pb-3 text-[18px] font-normal outline-none transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  borderBottomWidth: "1px",
                  borderBottomColor: isFocused ? "#00C2FF" : "rgba(240, 240, 240, 0.25)",
                  caretColor: "#00C2FF",
                }}
              />
              <style>{`
                input::placeholder {
                  color: #F0F0F0;
                  opacity: ${isFocused ? 0 : 0.3};
                  transition: opacity 0.1s;
                  font-weight: 400;
                }
              `}</style>
            </div>

            {/* Privacy Note */}
            <p
              className="text-[11px] font-normal text-right mb-5"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
            >
              We never store this publicly.
            </p>

            {/* Toggle - Email vs Phone */}
            <div className="flex items-center gap-3 mb-10">
              <button
                type="button"
                onClick={() => setContactType("email")}
                className="relative text-[13px] transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  opacity: contactType === "email" ? 1 : 0.3,
                  fontWeight: contactType === "email" ? 500 : 400,
                }}
              >
                Email
                {contactType === "email" && (
                  <motion.div
                    layoutId="toggle-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px]"
                    style={{ backgroundColor: "#00C2FF" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
              </button>
              <span style={{ color: "#F0F0F0", opacity: 0.3 }}>·</span>
              <button
                type="button"
                onClick={() => setContactType("phone")}
                className="relative text-[13px] transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  opacity: contactType === "phone" ? 1 : 0.3,
                  fontWeight: contactType === "phone" ? 500 : 400,
                }}
              >
                Phone
                {contactType === "phone" && (
                  <motion.div
                    layoutId="toggle-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px]"
                    style={{ backgroundColor: "#00C2FF" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
              </button>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="relative w-full h-12 border text-[14px] font-medium overflow-hidden transition-all duration-300"
              style={{
                borderColor: isValid && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                color: isValid && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                borderWidth: "1px",
                borderRadius: "2px",
                letterSpacing: "0.05em",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                if (isValid && !isLoading) {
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
              ) : (
                "Send Code"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Disclaimer */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-[11px] font-light" style={{ color: "#F0F0F0", opacity: 0.25 }}>
          By continuing you agree to trst's{" "}
          <button
            className="transition-opacity duration-300 hover:opacity-100"
            style={{ color: "#00C2FF", opacity: 0.5 }}
          >
            Terms of Use
          </button>
          .
        </p>
      </div>
    </div>
  );
}