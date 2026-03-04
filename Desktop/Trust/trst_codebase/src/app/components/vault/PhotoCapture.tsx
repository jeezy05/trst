import { useState, useRef, useEffect } from "react";
import { Camera, X, RotateCw, FlipHorizontal, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function PhotoCapture() {
  const navigate = useNavigate();
  const [showGuide, setShowGuide] = useState(true);
  const [capturing, setCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-hide guide after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowGuide(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleCapture = async () => {
    setCapturing(true);
    
    // Flash effect and capture simulation
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Navigate to confirmation with captured data
    navigate("/vault/confirm", {
      state: {
        type: "photo",
        timestamp: new Date().toISOString(),
      },
    });
  };

  return (
    <motion.div
      className="fixed inset-0"
      style={{ backgroundColor: "#000", fontFamily: "Inter, sans-serif" }}
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Camera Feed Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
        {/* Simulated camera view */}
        <div className="w-full h-full flex items-center justify-center text-white opacity-20">
          <p className="text-sm">Camera Feed</p>
        </div>
      </div>

      {/* Top Gradient Overlay */}
      <div
        className="absolute top-0 left-0 right-0 h-20"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
        }}
      />

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-6">
        {/* Close */}
        <button
          onClick={() => navigate("/vault/add")}
          className="transition-opacity duration-300"
          style={{ color: "#FFF", opacity: 0.7 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {/* Logo */}
        <img
          src={logoLight}
          alt="trst"
          className="h-7"
          style={{ opacity: 0.6 }}
        />

        {/* Flash Toggle */}
        <button
          className="transition-opacity duration-300"
          style={{ color: "#FFF", opacity: 0.7 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <FlipHorizontal size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* Viewfinder Guide */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: "240px", height: "300px" }}>
          {/* Corner Brackets Only */}
          {/* Top Left */}
          <div
            className="absolute top-0 left-0"
            style={{
              width: "16px",
              height: "16px",
              borderTop: "1px solid #FFF",
              borderLeft: "1px solid #FFF",
              opacity: 0.6,
              borderRadius: "4px 0 0 0",
            }}
          />
          {/* Top Right */}
          <div
            className="absolute top-0 right-0"
            style={{
              width: "16px",
              height: "16px",
              borderTop: "1px solid #FFF",
              borderRight: "1px solid #FFF",
              opacity: 0.6,
              borderRadius: "0 4px 0 0",
            }}
          />
          {/* Bottom Left */}
          <div
            className="absolute bottom-0 left-0"
            style={{
              width: "16px",
              height: "16px",
              borderBottom: "1px solid #FFF",
              borderLeft: "1px solid #FFF",
              opacity: 0.6,
              borderRadius: "0 0 0 4px",
            }}
          />
          {/* Bottom Right */}
          <div
            className="absolute bottom-0 right-0"
            style={{
              width: "16px",
              height: "16px",
              borderBottom: "1px solid #FFF",
              borderRight: "1px solid #FFF",
              opacity: 0.6,
              borderRadius: "0 0 4px 0",
            }}
          />
        </div>

        {/* Guide Text */}
        {showGuide && (
          <motion.p
            className="absolute text-[13px] font-light"
            style={{
              color: "#FFF",
              opacity: 0.5,
              top: "calc(50% + 170px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            Frame your subject
          </motion.p>
        )}
      </div>

      {/* Bottom Gradient Overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 h-30"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
        }}
      />

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-16 pb-12">
        {/* Last Capture (disabled) */}
        <div
          className="w-12 h-12 rounded border"
          style={{
            borderColor: "#FFF",
            opacity: 0.3,
            borderWidth: "1px",
          }}
        />

        {/* Capture Button */}
        <button
          onClick={handleCapture}
          disabled={capturing}
          className="relative flex items-center justify-center transition-transform duration-200"
          style={{
            width: "64px",
            height: "64px",
          }}
        >
          {/* Outer Ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: "1.5px solid #FFF",
            }}
          />
          {/* Inner Circle */}
          <motion.div
            className="rounded-full"
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: capturing ? "#00C2FF" : "#FFF",
            }}
            animate={capturing ? { scale: [1, 0.9, 1] } : {}}
            transition={{ duration: 0.15 }}
          />
        </button>

        {/* Camera Flip */}
        <button
          className="transition-opacity duration-300"
          style={{ color: "#FFF", opacity: 0.7 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <RotateCw size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Flash Effect */}
      {capturing && (
        <motion.div
          className="absolute inset-0 bg-white"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.08 }}
        />
      )}
    </motion.div>
  );
}