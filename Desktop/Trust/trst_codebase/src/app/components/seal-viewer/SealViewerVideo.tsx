import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Video, Pause, Maximize, X } from "lucide-react";
import { SealViewerHeader } from "./SealViewerHeader";
import { SealIdentityBlock } from "./SealIdentityBlock";
import { MetadataPanel } from "./MetadataPanel";
import { ActionFooter } from "./ActionFooter";
import { AttributionBar } from "./AttributionBar";

export function SealViewerVideo() {
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showScreenshotWarning, setShowScreenshotWarning] = useState(false);

  const totalDuration = 84; // 1:24 in seconds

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

  useEffect(() => {
    if (showControls && isPlaying) {
      const timer = setTimeout(() => setShowControls(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showControls, isPlaying]);

  // Detect screenshot attempt (mock)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Mock: Detect screenshot attempt on mobile (in real app, use platform APIs)
      if (isPlaying && (e.key === "PrintScreen" || (e.metaKey && e.shiftKey && e.key === "4"))) {
        setIsPlaying(false);
        setShowScreenshotWarning(true);
        setTimeout(() => setShowScreenshotWarning(false), 1500);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const togglePause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      setShowControls(false);
    }
  };

  const sealData = {
    sealerName: "Ravi Kumar",
    date: "February 26, 2026  ·  14:32 UTC+5:30",
    fileType: "Video" as const,
    dateSealed: "February 26, 2026",
    time: "14:32:07 UTC",
    location: "Gurugram, Haryana, IN",
    device: "iPhone 14 Pro",
    fileHash: "c5f9e4d3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d77b82",
    duration: "1:24",
    resolution: "1080p",
    format: "MP4",
    size: "48.2 MB",
    thumbnailUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4",
  };

  if (loading) {
    return (
      <div
        className="min-h-screen w-full"
        style={{ backgroundColor: "#060B1F" }}
      >
        <SealViewerHeader />
        <div className="max-w-[600px] mx-auto px-6 md:px-0 py-8">
          <div
            className="w-full aspect-video rounded-none md:rounded-[4px] mb-6 relative overflow-hidden"
            style={{ backgroundColor: "#060B1F" }}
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

  if (isFullscreen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: "#000" }}
        onMouseMove={() => setShowControls(true)}
      >
        {/* Video placeholder */}
        <div className="w-full h-full relative">
          <img
            src={sealData.thumbnailUrl}
            alt="Video"
            className="w-full h-full object-contain"
          />

          {/* Watermark overlay */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            style={{ opacity: 0.08 }}
          >
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute whitespace-nowrap text-[12px] text-white"
                style={{
                  top: `${i * 100}px`,
                  left: "-20%",
                  right: "-20%",
                  transform: "rotate(-45deg)",
                }}
              >
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="mx-12">
                    Viewed by viewer@example.com
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Exit button */}
          <button
            onClick={toggleFullscreen}
            className="absolute top-6 right-6 transition-opacity duration-200 z-50"
            style={{ color: "#fff", opacity: 0.6 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: "#060B1F" }}
    >
      <SealViewerHeader />

      {/* Desktop: Two-column layout */}
      <div className="hidden md:block flex-1">
        <div className="max-w-[1200px] mx-auto px-12 py-8 flex gap-10">
          {/* Left column: Video (sticky) */}
          <div className="w-[55%] sticky top-8 h-fit">
            <div
              className="relative w-full rounded-[4px] overflow-hidden"
              style={{ aspectRatio: "16/9" }}
              onMouseEnter={() => isPlaying && setShowControls(true)}
              onMouseMove={() => isPlaying && setShowControls(true)}
            >
              {/* Video thumbnail/player */}
              <img
                src={sealData.thumbnailUrl}
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />

              {/* Dark overlay when not playing */}
              {!isPlaying && (
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
                />
              )}

              {/* Watermark (always visible) */}
              <div
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={{ opacity: 0.08 }}
              >
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute whitespace-nowrap text-[12px] text-white"
                    style={{
                      top: `${i * 80}px`,
                      left: "-20%",
                      right: "-20%",
                      transform: "rotate(-45deg)",
                    }}
                  >
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="mx-12">
                        Viewed by viewer@example.com
                      </span>
                    ))}
                  </div>
                ))}
              </div>

              {/* Play button (before playback) */}
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 group"
                  style={{
                    width: "72px",
                    height: "72px",
                    border: "1.5px solid rgba(240, 240, 240, 0.8)",
                    borderRadius: "50%",
                    backgroundColor: "rgba(6, 11, 31, 0.7)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#00C2FF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(240, 240, 240, 0.8)";
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    className="mx-auto transition-colors duration-200"
                  >
                    <path
                      d="M10 6L22 14L10 22V6Z"
                      stroke="rgba(240, 240, 240, 0.8)"
                      strokeWidth="1.5"
                      fill="none"
                      className="group-hover:stroke-[#00C2FF]"
                    />
                  </svg>
                </button>
              )}

              {/* Duration label (bottom-right) */}
              {!isPlaying && (
                <div
                  className="absolute bottom-3 right-3 text-[13px] font-normal"
                  style={{ color: "#F0F0F0", opacity: 0.7 }}
                >
                  {sealData.duration}
                </div>
              )}

              {/* Controls bar (during playback) */}
              <AnimatePresence>
                {isPlaying && showControls && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[48px] flex items-center px-4 gap-3"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(6, 11, 31, 0.8), transparent)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Pause button */}
                    <button onClick={togglePause}>
                      <Pause
                        size={20}
                        strokeWidth={1.5}
                        style={{ color: "#fff", opacity: 0.8 }}
                      />
                    </button>

                    {/* Elapsed time */}
                    <span
                      className="text-[12px] font-normal"
                      style={{ color: "#fff", opacity: 0.7 }}
                    >
                      {formatTime(currentTime)}
                    </span>

                    {/* Seek bar */}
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
                          background: `linear-gradient(to right, #00C2FF ${progress}%, rgba(255, 255, 255, 0.2) ${progress}%)`,
                        }}
                      />
                    </div>

                    {/* Total duration */}
                    <span
                      className="text-[12px] font-normal"
                      style={{ color: "#fff", opacity: 0.3 }}
                    >
                      {formatTime(totalDuration)}
                    </span>

                    {/* Fullscreen button */}
                    <button onClick={toggleFullscreen}>
                      <Maximize
                        size={20}
                        strokeWidth={1.5}
                        style={{ color: "#fff", opacity: 0.7 }}
                      />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Video metadata strip */}
            <div
              className="flex items-center gap-2 mt-4 text-[12px]"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
            >
              <Video size={14} strokeWidth={1.5} />
              <span>·</span>
              <span>Video</span>
              <span>·</span>
              <span>{sealData.duration} duration</span>
              <span>·</span>
              <span>{sealData.resolution}</span>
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
        <div className="w-full">
          {/* Video - full width edge to edge */}
          <div
            className="relative w-full"
            style={{ aspectRatio: "16/9" }}
            onClick={() => isPlaying && setShowControls(!showControls)}
          >
            <img
              src={sealData.thumbnailUrl}
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />

            {!isPlaying && (
              <div
                className="absolute inset-0"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
              />
            )}

            {/* Play button */}
            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: "72px",
                  height: "72px",
                  border: "1.5px solid rgba(240, 240, 240, 0.8)",
                  borderRadius: "50%",
                  backgroundColor: "rgba(6, 11, 31, 0.7)",
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  className="mx-auto ml-1"
                >
                  <path
                    d="M10 6L22 14L10 22V6Z"
                    stroke="rgba(240, 240, 240, 0.8)"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </button>
            )}

            {!isPlaying && (
              <div
                className="absolute bottom-3 right-3 text-[13px] font-normal"
                style={{ color: "#F0F0F0", opacity: 0.7 }}
              >
                {sealData.duration}
              </div>
            )}

            {/* Mobile controls */}
            <AnimatePresence>
              {isPlaying && showControls && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4 space-y-2"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(6, 11, 31, 0.9), transparent)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <input
                    type="range"
                    min="0"
                    max={totalDuration}
                    step="0.1"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-[2px]"
                    style={{
                      background: `linear-gradient(to right, #00C2FF ${progress}%, rgba(255, 255, 255, 0.2) ${progress}%)`,
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[12px]"
                      style={{ color: "#fff", opacity: 0.7 }}
                    >
                      {formatTime(currentTime)}
                    </span>
                    <span
                      className="text-[12px]"
                      style={{ color: "#fff", opacity: 0.3 }}
                    >
                      {formatTime(totalDuration)}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Video metadata strip */}
          <div
            className="flex items-center gap-2 px-6 py-4 text-[12px]"
            style={{ color: "#F0F0F0", opacity: 0.3 }}
          >
            <Video size={14} strokeWidth={1.5} />
            <span>·</span>
            <span>Video</span>
            <span>·</span>
            <span>{sealData.duration}</span>
            <span>·</span>
            <span>{sealData.resolution}</span>
            <span>·</span>
            <span>{sealData.format}</span>
            <span>·</span>
            <span>{sealData.size}</span>
          </div>

          {/* Content */}
          <div className="px-6 space-y-8 pb-8">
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

      {/* Screenshot warning overlay */}
      <AnimatePresence>
        {showScreenshotWarning && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ backgroundColor: "rgba(6, 11, 31, 0.95)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div
              className="text-[18px] font-light text-center mb-2"
              style={{ color: "#F0F0F0" }}
            >
              Screenshots don't transfer
              <br />
              the verified seal.
            </div>
            <div
              className="text-[13px] font-normal text-center"
              style={{ color: "#F0F0F0", opacity: 0.4 }}
            >
              The original file is cryptographically sealed.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}