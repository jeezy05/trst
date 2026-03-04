import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function Login() {
  const navigate = useNavigate();
  const [contact, setContact] = useState("");
  const [contactType, setContactType] = useState<"email" | "phone">("email");
  const [contactError, setContactError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showCooldown, setShowCooldown] = useState(false);
  const [cooldownTime, setCooldownTime] = useState(600); // 10 minutes in seconds
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    // Headline fades in immediately
    setHeadlineVisible(true);
    // Content fades in 600ms after headline
    setTimeout(() => setContentVisible(true), 600);
  }, []);

  useEffect(() => {
    if (showCooldown && cooldownTime > 0) {
      const timer = setTimeout(() => setCooldownTime(cooldownTime - 1), 1000);
      return () => clearTimeout(timer);
    } else if (cooldownTime === 0) {
      setShowCooldown(false);
      setCooldownTime(600);
      setContactError("");
    }
  }, [showCooldown, cooldownTime]);

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidPhone = (phone: string) => {
    return /^[+]?[\d\s()-]{10,}$/.test(phone);
  };

  const isValid = () => {
    if (!contact.trim()) return false;
    if (contactType === "email") return isValidEmail(contact);
    return isValidPhone(contact);
  };

  const handleSendCode = async () => {
    setContactError("");

    // Validate format
    if (contactType === "email" && !isValidEmail(contact)) {
      setContactError("Enter a valid email or phone number.");
      return;
    }
    if (contactType === "phone" && !isValidPhone(contact)) {
      setContactError("Enter a valid email or phone number.");
      return;
    }

    // Simulate unregistered check (for demo)
    // In real app, this would be an API call
    
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    // Navigate to OTP screen with login context
    navigate("/auth/otp", { 
      state: { 
        contact, 
        contactType,
        context: "login"
      } 
    });
  };

  const formatCooldown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Top Bar */}
      <div className="absolute top-8 left-6 right-6 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="transition-opacity duration-300"
          style={{ opacity: 1 }}
        >
          <img src={logoLight} alt="trst" className="h-5" />
        </button>
        <button
          onClick={() => navigate("/auth")}
          className="text-[12px] font-normal transition-opacity duration-300"
          style={{ color: "#F0F0F0", opacity: 0.7 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          New here?{" "}
          <span style={{ color: "#00C2FF", opacity: 0.9 }}>Sign up</span>
        </button>
      </div>

      {/* Content Block - positioned at 42% from top */}
      <div
        className="px-6 max-w-[400px] mx-auto absolute left-0 right-0"
        style={{ top: "50%", transform: "translateY(-50%)" }}
      >
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: headlineVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h1
            className="text-[40px] font-light leading-[1.2] mb-4"
            style={{ color: "#F0F0F0" }}
          >
            Welcome
            <br />
            back<span style={{ color: "#00C2FF" }}>.</span>
          </h1>
        </motion.div>

        {/* Content below headline - fades in after 600ms */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: contentVisible ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {/* Supporting line */}
          <p
            className="text-[14px] font-normal mb-11"
            style={{ color: "#F0F0F0", opacity: 0.55 }}
          >
            Enter your email or phone to continue.
          </p>

          {/* Input Field */}
          <div className="mb-3">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: contactError ? "#FF4444" : "#F0F0F0",
                opacity: contactError ? 1 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                transition: "color 300ms ease-out, opacity 300ms ease-out",
              }}
            >
              EMAIL OR PHONE
            </label>
            <input
              type={contactType === "email" ? "email" : "tel"}
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                setContactError("");
              }}
              onKeyPress={(e) => {
                if (e.key === "Enter" && isValid() && !showCooldown) {
                  handleSendCode();
                }
              }}
              disabled={showCooldown}
              placeholder="your email or phone"
              className="w-full bg-transparent border-0 border-b pb-3 text-[16px] font-normal outline-none transition-all duration-300"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor: contactError
                  ? "#FF4444"
                  : "rgba(240, 240, 240, 0.25)",
                caretColor: "#00C2FF",
                opacity: showCooldown ? 0.4 : 1,
              }}
              onFocus={(e) => {
                if (!showCooldown) {
                  e.currentTarget.style.borderBottomColor = "#00C2FF";
                  e.currentTarget.previousElementSibling!.style.color = "#00C2FF";
                  e.currentTarget.previousElementSibling!.style.opacity = "1";
                }
              }}
              onBlur={(e) => {
                if (!contactError) {
                  e.currentTarget.style.borderBottomColor = "rgba(240, 240, 240, 0.25)";
                  e.currentTarget.previousElementSibling!.style.color = "#F0F0F0";
                  e.currentTarget.previousElementSibling!.style.opacity = "0.5";
                }
              }}
            />
            <AnimatePresence>
              {contactError && (
                <motion.p
                  className="text-[11px] font-light mt-2"
                  style={{ color: "#FF4444" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {contactError}
                  {contactError.includes("No account") && (
                    <>
                      {" "}
                      <button
                        onClick={() => navigate("/auth")}
                        className="underline"
                        style={{ color: "#FF4444" }}
                      >
                        sign up
                      </button>
                      .
                    </>
                  )}
                </motion.p>
              )}
              {showCooldown && (
                <motion.p
                  className="text-[11px] font-normal mt-2"
                  style={{ color: "#F0F0F0", opacity: 0.6 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Too many attempts. Try again in{" "}
                  <span style={{ color: "#00C2FF" }}>
                    {formatCooldown(cooldownTime)}
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Type Toggle */}
          <div className="flex items-center gap-4 mb-11">
            <button
              onClick={() => setContactType("email")}
              className="relative text-[13px] font-medium transition-opacity duration-150"
              style={{
                color: "#F0F0F0",
                opacity: contactType === "email" ? 1 : 0.3,
                fontWeight: contactType === "email" ? 500 : 400,
              }}
            >
              Email
              {contactType === "email" && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-[1px]"
                  style={{ backgroundColor: "#00C2FF" }}
                  layoutId="toggle-underline"
                  transition={{ duration: 0.15, ease: "easeOut" }}
                />
              )}
            </button>
            <span style={{ color: "#F0F0F0", opacity: 0.2 }}>·</span>
            <button
              onClick={() => setContactType("phone")}
              className="relative text-[13px] font-medium transition-opacity duration-150"
              style={{
                color: "#F0F0F0",
                opacity: contactType === "phone" ? 1 : 0.3,
                fontWeight: contactType === "phone" ? 500 : 400,
              }}
            >
              Phone
              {contactType === "phone" && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-[1px]"
                  style={{ backgroundColor: "#00C2FF" }}
                  layoutId="toggle-underline"
                  transition={{ duration: 0.15, ease: "easeOut" }}
                />
              )}
            </button>
          </div>

          {/* CTA Button */}
          <button
            onClick={handleSendCode}
            disabled={!isValid() || isLoading || showCooldown}
            className="relative w-full overflow-hidden transition-all duration-300"
            style={{
              height: "48px",
              border: `1px solid ${!isValid() || showCooldown ? "rgba(0, 194, 255, 0.15)" : "#00C2FF"}`,
              borderRadius: "2px",
              backgroundColor: "transparent",
              color: !isValid() || showCooldown ? "rgba(0, 194, 255, 0.15)" : "#00C2FF",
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
                Send Code
              </span>
            )}
          </button>
        </motion.div>
      </div>

      {/* Bottom Area */}
      <div className="absolute bottom-7 left-0 right-0 text-center px-6">
        <p className="text-[13px] mb-2" style={{ color: "#F0F0F0", opacity: 0.25 }}>
          Having trouble?{" "}
          <button
            onClick={() => navigate("/auth/locked")}
            className="transition-opacity duration-200"
            style={{ color: "#00C2FF", opacity: 0.45 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.45")}
          >
            Get help
          </button>
        </p>
        <p className="text-[11px]" style={{ color: "#F0F0F0", opacity: 0.2 }}>
          trst uses one-time codes. No passwords stored.
        </p>
      </div>
    </motion.div>
  );
}