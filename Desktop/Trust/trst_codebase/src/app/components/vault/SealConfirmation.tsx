import { useState } from "react";
import { ArrowLeft, Mic, Image, Video, Check, Copy, Info } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";
import { copyToClipboard } from "../../utils/clipboard";

export function SealConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type, timestamp, duration } = location.state || {};

  const [sealLabel, setSealLabel] = useState("");
  const [labelFocused, setLabelFocused] = useState(false);
  const [hashCopied, setHashCopied] = useState(false);
  const [isSealing, setIsSealing] = useState(false);
  const [sealingPhase, setSealingPhase] = useState(0);

  const fileHash = "a3f9c1d8e2b7f4a6c9d1e3f7b2c5d8a1";
  const fullHash = `${fileHash}a3f9c1d8e2b7f4a6c9d1e3f7b2c5d8a1e4f6b8c0d2e4f6a8`;

  const metadata = [
    { label: "SEALED BY", value: "User Name" },
    { label: "DATE & TIME", value: `${new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · ${new Date(timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })} UTC` },
    { label: "TIMEZONE", value: "GMT+5:30 · New Delhi" },
    { label: "FILE TYPE", value: type === "photo" ? "Photo" : type === "audio" ? "Audio" : "Video" },
    { label: "DEVICE", value: "iPhone 14 Pro" },
    { label: "OS VERSION", value: "iOS 18.2" },
    { label: "APP VERSION", value: "trst v1.0.0" },
    { label: "FILE HASH", value: `${fileHash.slice(0, 6)}...${fileHash.slice(-4)}`, isCopyable: true },
    { label: "NETWORK", value: "Wi-Fi" },
    { label: "LOCATION", value: "Gurugram, IN" },
    { label: "DEVICE SIG", value: "DSG-8841-XXXX-TRST" },
  ];

  const handleCopyHash = () => {
    copyToClipboard(fullHash);
    setHashCopied(true);
    setTimeout(() => setHashCopied(false), 2000);
  };

  const handleSeal = async () => {
    setIsSealing(true);

    // Phase 1: Scanning (0-400ms)
    setSealingPhase(1);
    await new Promise(resolve => setTimeout(resolve, 400));

    // Phase 2: Morph to circle (400-900ms)
    setSealingPhase(2);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Phase 3: Checkmark (900-1200ms)
    setSealingPhase(3);
    await new Promise(resolve => setTimeout(resolve, 300));

    // Phase 4: "SEALED" text (1200ms+)
    setSealingPhase(4);
    await new Promise(resolve => setTimeout(resolve, 600));

    // Navigate to vault with new seal
    navigate("/vault", {
      state: {
        newSeal: {
          id: Date.now().toString(),
          type,
          label: sealLabel || `Seal · ${new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · ${type}`,
          timestamp,
          isNew: true,
        },
      },
    });
  };

  const renderPreview = () => {
    switch (type) {
      case "photo":
        return (
          <div
            className="w-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white"
            style={{
              aspectRatio: "4/3",
              borderRadius: "4px",
              border: "1px solid rgba(240, 240, 240, 0.1)",
              opacity: 0.7,
            }}
          >
            <p className="text-sm">Photo Preview</p>
          </div>
        );
      case "audio":
        return (
          <div
            className="w-full h-20 flex items-center justify-center gap-1"
            style={{
              borderRadius: "4px",
              border: "1px solid rgba(240, 240, 240, 0.1)",
              backgroundColor: "rgba(240, 240, 240, 0.03)",
            }}
          >
            {[20, 28, 16, 32, 24, 18, 30, 22, 26, 20, 24, 28, 18, 32, 26].map((height, i) => (
              <div
                key={i}
                style={{
                  width: "3px",
                  height: `${height}px`,
                  backgroundColor: "#00C2FF",
                  opacity: 0.6,
                  borderRadius: "2px",
                }}
              />
            ))}
          </div>
        );
      case "video":
        return (
          <div
            className="w-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white relative"
            style={{
              aspectRatio: "16/9",
              borderRadius: "4px",
              border: "1px solid rgba(240, 240, 240, 0.1)",
              opacity: 0.7,
            }}
          >
            <p className="text-sm">Video Preview</p>
            <div
              className="absolute w-0 h-0 border-l-[16px] border-t-8 border-b-8"
              style={{
                borderLeftColor: "#FFF",
                borderTopColor: "transparent",
                borderBottomColor: "transparent",
                opacity: 0.7,
              }}
            />
          </div>
        );
    }
  };

  return (
    <motion.div
      className="fixed inset-0 overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="min-h-screen px-6 py-12">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="transition-opacity duration-300"
            style={{ color: "#F0F0F0", opacity: 0.5 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
          >
            <ArrowLeft size={20} strokeWidth={1.5} />
          </button>
          <img src={logoLight} alt="trst" className="h-7" style={{ opacity: 0.8 }} />
          <div className="w-5" />
        </div>

        {/* Content */}
        <div className="max-w-[500px] mx-auto">
          {/* Section Label */}
          <p
            className="text-[10px] font-light mb-4"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            REVIEW YOUR SEAL
          </p>

          {/* File Preview */}
          <div className="mb-6">{renderPreview()}</div>

          {/* Seal Label Input */}
          <div className="mb-8">
            <motion.label
              className="block text-[10px] font-light mb-2"
              style={{
                color: labelFocused ? "#00C2FF" : "#F0F0F0",
                opacity: labelFocused ? 1 : sealLabel ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Seal Label
            </motion.label>
            <input
              type="text"
              value={sealLabel}
              onChange={(e) => setSealLabel(e.target.value)}
              onFocus={() => setLabelFocused(true)}
              onBlur={() => setLabelFocused(false)}
              placeholder="name this seal (optional)"
              className="w-full bg-transparent border-0 border-b pb-3 text-[14px] font-normal outline-none transition-all duration-300"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor: labelFocused
                  ? "#00C2FF"
                  : "rgba(240, 240, 240, 0.25)",
                caretColor: "#00C2FF",
              }}
            />
          </div>

          {/* Metadata Section */}
          <div className="mb-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <p
                className="text-[10px] font-light"
                style={{
                  color: "#F0F0F0",
                  opacity: 0.35,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                SEALED METADATA
              </p>
              <Info size={16} strokeWidth={1.5} style={{ color: "#F0F0F0", opacity: 0.4 }} />
            </div>

            {/* Divider */}
            <div
              className="w-full h-[1px] mb-2"
              style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
            />

            {/* Metadata Rows */}
            {metadata.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b"
                style={{ borderBottomColor: "rgba(240, 240, 240, 0.06)" }}
              >
                <p
                  className="text-[11px] font-light"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.35,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {item.label}
                </p>
                <div className="flex items-center gap-2">
                  <p
                    className="text-[13px] font-normal"
                    style={{ color: "#F0F0F0", opacity: 0.8 }}
                  >
                    {item.value}
                  </p>
                  {item.isCopyable && (
                    <button
                      onClick={handleCopyHash}
                      className="transition-opacity duration-200"
                      style={{ color: "#F0F0F0", opacity: 0.5 }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                    >
                      {hashCopied ? (
                        <Check size={14} strokeWidth={1.5} />
                      ) : (
                        <Copy size={14} strokeWidth={1.5} />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Metadata Note */}
            <p
              className="text-[11px] font-light text-center mt-4"
              style={{ color: "#F0F0F0", opacity: 0.25 }}
            >
              This metadata is cryptographically
              <br />
              attached to your file and cannot be altered.
            </p>
          </div>

          {/* Seal Button */}
          <button
            onClick={handleSeal}
            disabled={isSealing}
            className="relative w-full overflow-hidden transition-all duration-300"
            style={{
              height: "56px",
              border: sealingPhase === 0 ? "1px solid #00C2FF" : "none",
              borderRadius: sealingPhase < 2 ? "2px" : "50%",
              backgroundColor: sealingPhase >= 2 ? "rgba(0, 194, 255, 0.1)" : "transparent",
              color: "#00C2FF",
            }}
          >
            {sealingPhase === 0 && (
              <span className="text-[14px] font-semibold" style={{ letterSpacing: "0.08em" }}>
                Seal This File
              </span>
            )}

            {/* Phase 1: Scanning Line */}
            {sealingPhase === 1 && (
              <motion.div
                className="absolute top-1/2 left-0 h-[1px]"
                style={{ backgroundColor: "#00C2FF" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            )}

            {/* Phase 3: Checkmark */}
            {sealingPhase === 3 && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
              >
                <Check size={32} strokeWidth={1.5} style={{ color: "#00C2FF" }} />
              </motion.div>
            )}

            {/* Phase 4: SEALED Text */}
            {sealingPhase === 4 && (
              <>
                <Check size={32} strokeWidth={1.5} style={{ color: "#00C2FF" }} />
                <motion.p
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-light"
                  style={{
                    color: "#00C2FF",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  SEALED
                </motion.p>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}