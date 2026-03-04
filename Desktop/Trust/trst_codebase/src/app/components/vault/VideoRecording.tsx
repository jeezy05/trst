import { useState, useEffect, useRef } from "react";
import { X, FlipHorizontal, RotateCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function VideoRecording() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);

  // Timer for recording duration
  useEffect(() => {
    if (!isRecording || isPaused) return;

    const interval = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    setIsRecording(true);
  };

  const handleStop = () => {
    setIsRecording(false);
    navigate("/vault/confirm", {
      state: {
        type: "video",
        timestamp: new Date().toISOString(),
        duration,
      },
    });
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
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

        {/* Logo or Recording Indicator */}
        {!isRecording ? (
          <img
            src={logoLight}
            alt="trst"
            className="h-7"
            style={{ opacity: 0.6 }}
          />
        ) : (
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "#FF4444" }}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <p
              className="text-[16px] font-light"
              style={{ color: "#F0F0F0" }}
            >
              REC {formatDuration(duration)}
            </p>
          </div>
        )}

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

      {/* Viewfinder Guide - 16:9 Landscape */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: "320px", height: "180px" }}>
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
        {/* Pause Button (only visible when recording) */}
        {isRecording && (
          <button
            onClick={handlePause}
            className="transition-opacity duration-300"
            style={{ color: "#FFF", opacity: 0.7 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
          >
            <Pause size={24} strokeWidth={1.5} />
          </button>
        )}

        {!isRecording && (
          <div
            className="w-12 h-12 rounded border"
            style={{
              borderColor: "#FFF",
              opacity: 0.3,
              borderWidth: "1px",
            }}
          />
        )}

        {/* Record/Stop Button */}
        <button
          onClick={isRecording ? handleStop : handleStart}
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
              width: isRecording ? "48px" : "44px",
              height: isRecording ? "48px" : "44px",
              backgroundColor: isRecording ? "#FF4444" : "#FFF",
            }}
            transition={{ duration: 0.2 }}
          />

          {/* Pulse Ring on Start */}
          {isRecording && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                border: "1px solid #FF4444",
              }}
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.3, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          )}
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
    </motion.div>
  );
}