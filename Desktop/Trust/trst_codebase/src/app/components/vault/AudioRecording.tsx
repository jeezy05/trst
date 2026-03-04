import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { X, Mic, Square } from "lucide-react";
import { useNavigate } from "react-router";

export function AudioRecording() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [waveformHeights, setWaveformHeights] = useState([24, 32, 20, 36, 28, 24, 30]);

  // Timer for recording duration
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording]);

  // Animated waveform
  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setWaveformHeights((prev) =>
        prev.map(() => Math.floor(Math.random() * 20) + 16)
      );
    }, 150);

    return () => clearInterval(interval);
  }, [isRecording]);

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
        type: "audio",
        timestamp: new Date().toISOString(),
        duration,
      },
    });
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center px-8"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Close Button */}
      <button
        onClick={() => navigate("/vault/add")}
        className="absolute top-8 left-8 transition-opacity duration-300"
        style={{ color: "#F0F0F0", opacity: 0.5 }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        <X size={20} strokeWidth={1.5} />
      </button>

      {/* Content */}
      <div className="w-full max-w-[400px] flex flex-col items-center">
        {!isRecording ? (
          /* Pre-Recording State */
          <>
            {/* Microphone Icon */}
            <div className="mb-6">
              <Mic
                size={64}
                strokeWidth={1.5}
                style={{ color: "#F0F0F0", opacity: 0.4 }}
              />
            </div>

            {/* Headline */}
            <h1
              className="text-[32px] font-light mb-4"
              style={{ color: "#F0F0F0" }}
            >
              Ready to record.
            </h1>

            {/* Supporting Text */}
            <p
              className="text-[14px] font-normal text-center mb-12"
              style={{ color: "#F0F0F0", opacity: 0.45 }}
            >
              Tap the button below to begin.
              <br />
              Your voice. Sealed.
            </p>

            {/* Record Button */}
            <button
              onClick={handleStart}
              className="flex items-center justify-center transition-all duration-300"
              style={{
                width: "72px",
                height: "72px",
                border: "1.5px solid #00C2FF",
                borderRadius: "4px",
                backgroundColor: "transparent",
                color: "#00C2FF",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 194, 255, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <Mic size={28} strokeWidth={1.5} />
            </button>
          </>
        ) : (
          /* Recording State */
          <>
            {/* Recording Timer */}
            <motion.p
              className="text-[18px] font-light mb-8"
              style={{ color: "#F0F0F0" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {formatDuration(duration)}
            </motion.p>

            {/* Live Waveform Visualization */}
            <div className="flex items-end gap-1.5 h-20 mb-6">
              {waveformHeights.map((height, i) => (
                <motion.div
                  key={i}
                  className="w-1"
                  style={{
                    backgroundColor: "#00C2FF",
                    borderRadius: "2px",
                  }}
                  animate={{ height: `${height}px` }}
                  transition={{ duration: 0.15 }}
                />
              ))}
            </div>

            {/* Recording Label */}
            <motion.div
              className="flex flex-col items-center mb-12"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <p
                className="text-[13px] font-normal mb-2"
                style={{ color: "#00C2FF", opacity: 0.6 }}
              >
                Recording...
              </p>
              <div
                className="h-[1px]"
                style={{
                  width: "40px",
                  backgroundColor: "#00C2FF",
                  opacity: 0.4,
                }}
              />
            </motion.div>

            {/* Stop Button */}
            <button
              onClick={handleStop}
              className="flex items-center justify-center transition-all duration-300"
              style={{
                width: "72px",
                height: "72px",
                border: "1.5px solid #FF4444",
                borderRadius: "4px",
                backgroundColor: "transparent",
                color: "#FF4444",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 68, 68, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <Square size={20} strokeWidth={1.5} fill="#FF4444" />
            </button>

            {/* Bottom Note */}
            <p
              className="absolute bottom-6 text-[11px] font-light text-center"
              style={{ color: "#F0F0F0", opacity: 0.25 }}
            >
              Recording is being timestamped in real-time.
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}
