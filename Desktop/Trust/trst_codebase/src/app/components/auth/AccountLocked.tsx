import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Send, Phone, Headphones, ArrowRight, Check, ExternalLink } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

type EntryVariant = "auto-locked" | "manual-help";
type LockoutType = "temporary" | "permanent";

interface AccountLockedProps {
  entryVariant?: EntryVariant;
  lockoutType?: LockoutType;
  lockedSince?: string;
  maskedContact?: string;
  lockoutDuration?: number; // in seconds
}

export function AccountLocked({
  entryVariant = "manual-help",
  lockoutType = "temporary",
  lockedSince = "Today, 14:23",
  maskedContact = "j••••@gmail.com",
  lockoutDuration = 900, // 15 minutes default
}: AccountLockedProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [redLineDrawn, setRedLineDrawn] = useState(false);
  const [path2Expanded, setPath2Expanded] = useState(false);
  const [path1Status, setPath1Status] = useState<"default" | "sending" | "sent">("default");
  const [newContact, setNewContact] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(lockoutDuration);

  useEffect(() => {
    // Draw red line on entry
    setTimeout(() => setRedLineDrawn(true), 100);
  }, []);

  useEffect(() => {
    if (lockoutType === "temporary" && timeRemaining > 0) {
      const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0) {
      // Auto-unlock complete
      setTimeout(() => navigate("/auth/login"), 1200);
    }
  }, [timeRemaining, lockoutType, navigate]);

  const handlePath1SendCode = async () => {
    setPath1Status("sending");
    await new Promise((resolve) => setTimeout(resolve, 300));
    setPath1Status("sent");
    
    await new Promise((resolve) => setTimeout(resolve, 1200));
    navigate("/auth/otp", { 
      state: { 
        contact: maskedContact,
        context: "recovery"
      } 
    });
  };

  const handlePath2SendCode = async () => {
    if (!newContact.trim()) return;
    
    await new Promise((resolve) => setTimeout(resolve, 600));
    navigate("/auth/otp", { 
      state: { 
        contact: newContact,
        context: "recovery-new"
      } 
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercent = lockoutType === "temporary" 
    ? ((lockoutDuration - timeRemaining) / lockoutDuration) * 100 
    : 0;

  const showUnlocked = lockoutType === "temporary" && timeRemaining === 0;

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Top Bar */}
      <div className="absolute top-8 left-6 right-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {entryVariant === "manual-help" && (
            <button
              onClick={() => navigate(-1)}
              className="transition-opacity duration-300"
              style={{ color: "#F0F0F0", opacity: 0.5 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              <ArrowLeft size={20} strokeWidth={1.5} />
            </button>
          )}
          <button
            onClick={() => navigate("/")}
            className="transition-opacity duration-300"
            style={{ opacity: 1 }}
          >
            <img src={logoLight} alt="trst" className="h-5" />
          </button>
        </div>
      </div>

      {/* Content Block - positioned at 45% vertical center */}
      <div
        className="px-6 max-w-[400px] mx-auto"
        style={{ paddingTop: "45vh", transform: "translateY(-50%)" }}
      >
        {!showUnlocked ? (
          <>
            {/* Status Indicator - Red line */}
            <div className="mb-6">
              <motion.div
                className="w-full h-[1px] mb-2"
                style={{ 
                  backgroundColor: "#FF4444", 
                  opacity: 0.6,
                  transformOrigin: "left" 
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: redLineDrawn ? 1 : 0 }}
                transition={{ duration: 0.5, ease: "linear" }}
              />
              <p
                className="text-[10px] font-light"
                style={{
                  color: "#FF4444",
                  opacity: 0.8,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                ACCOUNT LOCKED
              </p>
            </div>

            {/* Headline */}
            <h1
              className="text-[40px] font-light leading-[1.2] mb-3"
              style={{ color: "#F0F0F0" }}
            >
              Let's get you
              <br />
              back in.
            </h1>

            {/* Supporting line */}
            <p
              className="text-[14px] font-normal mb-8"
              style={{ color: "#F0F0F0", opacity: 0.55, lineHeight: 1.7 }}
            >
              Your account was locked after multiple
              <br />
              unsuccessful attempts. This protects your vault.
            </p>

            {/* Locked Details Strip */}
            <div className="mb-10">
              <div className="flex items-center justify-between py-3 border-b" style={{ borderBottomColor: "rgba(240, 240, 240, 0.08)" }}>
                <span
                  className="text-[10px] font-light"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.3,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  LOCKED SINCE
                </span>
                <span
                  className="text-[13px] font-normal"
                  style={{ color: "#F0F0F0", opacity: 0.6 }}
                >
                  {lockedSince}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span
                  className="text-[10px] font-light"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.3,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  ACCOUNT
                </span>
                <span
                  className="text-[13px] font-normal"
                  style={{ color: "#F0F0F0", opacity: 0.7 }}
                >
                  {maskedContact}
                </span>
              </div>
            </div>

            {/* Recovery Options */}
            <div className="mb-8">
              <div className="mb-3">
                <p
                  className="text-[10px] font-light mb-2"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.35,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  RECOVERY OPTIONS
                </p>
                <div
                  className="w-full h-[1px]"
                  style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
                />
              </div>

              {/* Path 1 - Send a new code */}
              <motion.button
                onClick={handlePath1SendCode}
                disabled={path1Status !== "default"}
                className="w-full flex items-center gap-4 py-5 border-b transition-opacity duration-200"
                style={{
                  borderBottomColor: "rgba(240, 240, 240, 0.06)",
                  opacity: path1Status !== "default" ? 0.7 : 1,
                }}
              >
                <Send
                  size={24}
                  strokeWidth={1.5}
                  style={{ color: "#F0F0F0", opacity: 0.6 }}
                />
                <div className="flex-1 text-left">
                  <p
                    className="text-[15px] font-medium mb-1"
                    style={{ color: "#F0F0F0", opacity: 0.9 }}
                  >
                    Send a new code
                  </p>
                  <p
                    className="text-[12px] font-normal"
                    style={{ color: "#F0F0F0", opacity: 0.4 }}
                  >
                    A fresh OTP to your email or phone.
                  </p>
                </div>
                <AnimatePresence mode="wait">
                  {path1Status === "default" && (
                    <motion.div
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: 0.3 }}
                      exit={{ opacity: 0 }}
                    >
                      <ArrowRight size={20} strokeWidth={1.5} style={{ color: "#F0F0F0" }} />
                    </motion.div>
                  )}
                  {path1Status === "sent" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", duration: 0.3 }}
                    >
                      <Check size={20} strokeWidth={2} style={{ color: "#00C2FF" }} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
              
              {path1Status === "sent" && (
                <motion.p
                  className="text-[12px] font-normal mt-2 ml-10"
                  style={{ color: "#00C2FF", opacity: 0.6 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  Code sent to {maskedContact}.
                </motion.p>
              )}

              {/* Path 2 - Use different contact */}
              <motion.div
                className="border-b"
                style={{ borderBottomColor: "rgba(240, 240, 240, 0.06)" }}
                animate={{ height: path2Expanded ? "auto" : "72px" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <button
                  onClick={() => setPath2Expanded(!path2Expanded)}
                  className="w-full flex items-center gap-4 py-5"
                >
                  <Phone
                    size={24}
                    strokeWidth={1.5}
                    style={{ color: "#F0F0F0", opacity: 0.5 }}
                  />
                  <div className="flex-1 text-left">
                    <p
                      className="text-[15px] font-medium mb-1"
                      style={{ color: "#F0F0F0", opacity: 0.8 }}
                    >
                      Use a different contact
                    </p>
                    <p
                      className="text-[12px] font-normal"
                      style={{ color: "#F0F0F0", opacity: 0.4 }}
                    >
                      If you've changed your email or phone.
                    </p>
                  </div>
                  <ArrowRight
                    size={20}
                    strokeWidth={1.5}
                    style={{ color: "#F0F0F0", opacity: 0.3 }}
                  />
                </button>

                {path2Expanded && (
                  <motion.div
                    className="px-10 pb-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.2 }}
                  >
                    <label
                      className="block text-[10px] font-light mb-2"
                      style={{
                        color: "#F0F0F0",
                        opacity: 0.35,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      NEW EMAIL OR PHONE
                    </label>
                    <input
                      type="text"
                      value={newContact}
                      onChange={(e) => setNewContact(e.target.value)}
                      placeholder="enter email or phone"
                      className="w-full bg-transparent border-0 border-b pb-2 text-[14px] font-normal outline-none transition-all duration-300 mb-3"
                      style={{
                        color: "#F0F0F0",
                        borderBottomWidth: "1px",
                        borderBottomColor: "rgba(240, 240, 240, 0.25)",
                        caretColor: "#00C2FF",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottomColor = "#00C2FF";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderBottomColor = "rgba(240, 240, 240, 0.25)";
                      }}
                    />
                    <div className="flex justify-end">
                      <button
                        onClick={handlePath2SendCode}
                        disabled={!newContact.trim()}
                        className="text-[12px] font-normal transition-opacity duration-200"
                        style={{
                          color: "#00C2FF",
                          opacity: newContact.trim() ? 1 : 0.3,
                        }}
                      >
                        Send Code →
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Path 3 - Contact support */}
              <button
                onClick={() => {
                  // Placeholder for support
                  alert("Support contact feature");
                }}
                className="w-full flex items-center gap-4 py-5"
              >
                <Headphones
                  size={24}
                  strokeWidth={1.5}
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                />
                <div className="flex-1 text-left">
                  <p
                    className="text-[15px] font-medium mb-1"
                    style={{ color: "#F0F0F0", opacity: 0.6 }}
                  >
                    Contact trst support
                  </p>
                  <p
                    className="text-[12px] font-normal"
                    style={{ color: "#F0F0F0", opacity: 0.35 }}
                  >
                    For account verification by our team.
                  </p>
                </div>
                <ExternalLink
                  size={16}
                  strokeWidth={1.5}
                  style={{ color: "#F0F0F0", opacity: 0.25 }}
                />
              </button>
            </div>

            {/* Auto-unlock timer (if temporary lockout) */}
            {lockoutType === "temporary" && (
              <motion.div
                className="mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="relative w-full h-[2px] mb-3" style={{ backgroundColor: "rgba(240, 240, 240, 0.08)" }}>
                  <motion.div
                    className="absolute left-0 top-0 h-full"
                    style={{ backgroundColor: "#00C2FF" }}
                    initial={{ width: "0%" }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, ease: "linear" }}
                  />
                </div>
                <p
                  className="text-[13px] font-normal text-center"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                >
                  Account auto-unlocks in{" "}
                  <span style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatTime(timeRemaining)}
                  </span>
                </p>
              </motion.div>
            )}
          </>
        ) : (
          /* Unlocked state */
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <h2
              className="text-[18px] font-light"
              style={{ color: "#F0F0F0" }}
            >
              Your account is unlocked.
            </h2>
          </motion.div>
        )}
      </div>

      {/* Bottom Area */}
      {!showUnlocked && (
        <div className="absolute bottom-7 left-0 right-0 text-center px-6">
          <p className="text-[11px]" style={{ color: "#F0F0F0", opacity: 0.2 }}>
            trst locks accounts to protect your sealed files.
          </p>
        </div>
      )}
    </motion.div>
  );
}