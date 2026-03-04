import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Mic, SkipBack, SkipForward } from "lucide-react";
import { SealViewerHeader } from "./SealViewerHeader";
import { SealIdentityBlock } from "./SealIdentityBlock";
import { MetadataPanel } from "./MetadataPanel";
import { ActionFooter } from "./ActionFooter";
import { AttributionBar } from "./AttributionBar";

export function SealViewerAudio() {
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);

  const totalDuration = 42; // seconds

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
  };

  const skip = (seconds: number) => {
    setCurrentTime((prev) => Math.max(0, Math.min(totalDuration, prev + seconds)));
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.5, 2, 0.75];
    const currentIndex = speeds.indexOf(playbackSpeed);
    setPlaybackSpeed(speeds[(currentIndex + 1) % speeds.length]);
  };

  // Mock waveform data - varying heights
  const waveformBars = Array.from({ length: 40 }, (_, i) => {
    const variation = Math.sin(i / 3) * 0.5 + 0.5;
    return 30 + variation * 50;
  });

  const sealData = {
    sealerName: "Arjun Mehta",
    date: "February 26, 2026  ·  14:32 UTC+5:30",
    fileType: "Audio" as const,
    dateSealed: "February 26, 2026",
    time: "14:32:07 UTC",
    location: "Gurugram, Haryana, IN",
    device: "iPhone 14 Pro",
    fileHash: "b4e8d3c2f1a9b7c6d5e4f3a2b1c0d9e8f7a6b5c47b82",
    duration: "0:42",
    format: "AAC",
    size: "3.1 MB",
  };

  if (loading) {
    return (
      <div
        className="min-h-screen w-full"
        style={{ backgroundColor: "#060B1F" }}
      >
        <SealViewerHeader />
        <div className="max-w-[600px] mx-auto px-6 py-8">
          <div
            className="w-full h-[220px] md:h-[260px] rounded-none md:rounded-[4px] mb-6 relative overflow-hidden"
            style={{ backgroundColor: "#0D1535" }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(240, 240, 240, 0.05), transparent)",
              }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    );
  }

  const progress = (currentTime / totalDuration) * 100;

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: "#060B1F" }}
    >
      <SealViewerHeader />

      {/* Desktop: Two-column layout */}
      <div className="hidden md:block flex-1">
        <div className="max-w-[1200px] mx-auto px-12 py-8 flex gap-10">
          {/* Left column: Audio waveform (sticky) */}
          <div className="w-[55%] sticky top-8 h-fit">
            {/* Waveform with controls */}
            <div className="flex items-center gap-6">
              {/* Play/Pause button - Left side */}
              <button
                onClick={togglePlay}
                className="flex-shrink-0 transition-all duration-200"
                style={{
                  width: "56px",
                  height: "56px",
                  border: "1.5px solid #00C2FF",
                  borderRadius: "50%",
                  backgroundColor: "#060B1F",
                }}
              >
                {isPlaying ? (
                  // Pause icon
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mx-auto"
                  >
                    <rect x="6" y="4" width="2" height="12" fill="#00C2FF" />
                    <rect x="12" y="4" width="2" height="12" fill="#00C2FF" />
                  </svg>
                ) : (
                  // Play icon
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mx-auto"
                  >
                    <path
                      d="M7 4L15 10L7 16V4Z"
                      stroke="#00C2FF"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                )}
              </button>

              {/* Waveform container */}
              <div
                className="flex-1 h-[120px] rounded-[4px] flex items-center justify-center relative overflow-hidden px-8"
                style={{ backgroundColor: "#0D1535" }}
              >
                {/* Waveform bars */}
                <div className="flex items-center justify-center gap-[3px] w-full h-full relative z-10">
                  {waveformBars.map((height, i) => (
                    <div key={i} className="relative flex-1 flex items-center justify-center">
                      {/* Background bar */}
                      <div
                        className="w-full rounded-[2px]"
                        style={{
                          height: `${height}%`,
                          backgroundColor: i < (progress / 100) * waveformBars.length 
                            ? "rgba(0, 194, 255, 0.9)" 
                            : "rgba(0, 194, 255, 0.25)",
                          transition: "background-color 0.1s ease",
                        }}
                      />
                      
                      {/* Progress indicator dot */}
                      {i === Math.floor((progress / 100) * waveformBars.length) && (
                        <motion.div
                          className="absolute"
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            backgroundColor: "#00C2FF",
                            boxShadow: "0 0 8px rgba(0, 194, 255, 0.6)",
                          }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Speed control - Right side */}
              <button
                onClick={cycleSpeed}
                className="flex-shrink-0 text-[14px] font-medium transition-opacity duration-150 flex items-center justify-center"
                style={{ 
                  color: "#F0F0F0", 
                  opacity: 0.5,
                  width: "56px",
                  height: "56px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
              >
                {playbackSpeed}×
              </button>
            </div>

            {/* Playback controls */}
            <div className="mt-5 space-y-4">
              {/* Seek bar with time */}
              <div className="flex items-center gap-4">
                <span
                  className="text-[13px] font-normal min-w-[40px]"
                  style={{ color: "#F0F0F0", opacity: 0.6 }}
                >
                  {formatTime(currentTime)}
                </span>

                <div className="flex-1 relative">
                  <input
                    type="range"
                    min="0"
                    max={totalDuration}
                    step="0.1"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-[2px] appearance-none bg-transparent cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #00C2FF ${progress}%, rgba(240, 240, 240, 0.15) ${progress}%)`,
                    }}
                  />
                </div>

                <span
                  className="text-[13px] font-normal min-w-[40px] text-right"
                  style={{ color: "#F0F0F0", opacity: 0.3 }}
                >
                  {formatTime(totalDuration)}
                </span>
              </div>

              {/* Secondary controls */}
              <div className="flex items-center justify-center gap-8">
                <button
                  onClick={() => skip(-10)}
                  className="transition-opacity duration-150"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  <SkipBack size={20} strokeWidth={1.5} />
                </button>

                <button
                  onClick={() => skip(10)}
                  className="transition-opacity duration-150"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  <SkipForward size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Audio metadata strip */}
            <div
              className="flex items-center gap-2 mt-6 text-[12px]"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
            >
              <Mic size={14} strokeWidth={1.5} />
              <span>·</span>
              <span>Audio</span>
              <span>·</span>
              <span>{sealData.duration} duration</span>
              <span>·</span>
              <span>{sealData.format}</span>
              <span>·</span>
              <span>{sealData.size}</span>
            </div>
          </div>

          {/* Right column: Metadata */}
          <div className="w-[45%] space-y-8">
            <SealIdentityBlock
              sealerName={sealData.sealerName}
              date={sealData.date}
            />

            <MetadataPanel
              fileType={sealData.fileType}
              dateSealed={sealData.dateSealed}
              time={sealData.time}
              location={sealData.location}
              device={sealData.device}
              fileHash={sealData.fileHash}
            />

            <ActionFooter />
          </div>
        </div>
      </div>

      {/* Mobile: Stacked layout */}
      <div className="md:hidden flex-1">
        <div className="w-full px-6 py-8">
          {/* Audio zone */}
          <div className="relative mb-6">
            <div
              className="w-full h-[220px] rounded-none flex items-center justify-center relative overflow-hidden"
              style={{ backgroundColor: "#0D1535" }}
            >
              {/* Ambient glow when playing */}
              {isPlaying && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  animate={{
                    opacity: [0.04, 0.07, 0.04],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div
                    className="w-[160px] h-[160px] rounded-full"
                    style={{
                      background: "radial-gradient(circle, rgba(0, 194, 255, 1), transparent)",
                    }}
                  />
                </motion.div>
              )}

              {/* Waveform */}
              <div className="flex items-center justify-center gap-[2px] w-[80%] h-full relative z-10">
                {waveformBars.map((height, i) => (
                  <div key={i} className="relative flex-1 flex items-center">
                    {/* Background bar */}
                    <div
                      className="w-full rounded-[2px]"
                      style={{
                        height: `${height}%`,
                        backgroundColor: "rgba(0, 194, 255, 0.35)",
                      }}
                    />
                    {/* Progress overlay */}
                    {i < (progress / 100) * waveformBars.length && (
                      <div
                        className="absolute w-full rounded-[2px]"
                        style={{
                          height: `${height}%`,
                          backgroundColor: "rgba(0, 194, 255, 0.9)",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Play/Pause button */}
              <button
                onClick={togglePlay}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 z-20"
                style={{
                  width: "56px",
                  height: "56px",
                  border: "1.5px solid #00C2FF",
                  borderRadius: "50%",
                  backgroundColor: "#060B1F",
                }}
              >
                {isPlaying ? (
                  // Pause icon
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mx-auto"
                  >
                    <rect x="6" y="4" width="2" height="12" fill="#00C2FF" />
                    <rect x="12" y="4" width="2" height="12" fill="#00C2FF" />
                  </svg>
                ) : (
                  // Play icon
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mx-auto"
                  >
                    <path
                      d="M7 4L15 10L7 16V4Z"
                      stroke="#00C2FF"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Playback controls */}
            <div className="mt-5 space-y-4">
              {/* Seek bar with time */}
              <div className="flex items-center gap-4">
                <span
                  className="text-[13px] font-normal min-w-[40px]"
                  style={{ color: "#F0F0F0", opacity: 0.6 }}
                >
                  {formatTime(currentTime)}
                </span>

                <div className="flex-1 relative">
                  <input
                    type="range"
                    min="0"
                    max={totalDuration}
                    step="0.1"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-[2px] appearance-none bg-transparent cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #00C2FF ${progress}%, rgba(240, 240, 240, 0.15) ${progress}%)`,
                    }}
                  />
                </div>

                <span
                  className="text-[13px] font-normal min-w-[40px] text-right"
                  style={{ color: "#F0F0F0", opacity: 0.3 }}
                >
                  {formatTime(totalDuration)}
                </span>
              </div>

              {/* Secondary controls */}
              <div className="flex items-center justify-center gap-8">
                <button
                  onClick={() => skip(-10)}
                  className="transition-opacity duration-150"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  <SkipBack size={20} strokeWidth={1.5} />
                </button>

                <button
                  onClick={cycleSpeed}
                  className="text-[13px] font-medium transition-opacity duration-150 min-w-[40px]"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  {playbackSpeed}×
                </button>

                <button
                  onClick={() => skip(10)}
                  className="transition-opacity duration-150"
                  style={{ color: "#F0F0F0", opacity: 0.4 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
                >
                  <SkipForward size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Audio metadata strip */}
            <div
              className="flex items-center gap-2 mt-6 text-[12px]"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
            >
              <Mic size={14} strokeWidth={1.5} />
              <span>·</span>
              <span>Audio</span>
              <span>·</span>
              <span>{sealData.duration} duration</span>
              <span>·</span>
              <span>{sealData.format}</span>
              <span>·</span>
              <span>{sealData.size}</span>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <SealIdentityBlock
              sealerName={sealData.sealerName}
              date={sealData.date}
            />

            <MetadataPanel
              fileType={sealData.fileType}
              dateSealed={sealData.dateSealed}
              time={sealData.time}
              location={sealData.location}
              device={sealData.device}
              fileHash={sealData.fileHash}
            />

            <ActionFooter />
          </div>
        </div>
      </div>

      <AttributionBar />
    </div>
  );
}