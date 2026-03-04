import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Camera } from "lucide-react";
import { SealViewerHeader } from "./SealViewerHeader";
import { SealIdentityBlock } from "./SealIdentityBlock";
import { MetadataPanel } from "./MetadataPanel";
import { ActionFooter } from "./ActionFooter";
import { AttributionBar } from "./AttributionBar";

export function SealViewerPhoto() {
  const [loading, setLoading] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Mock data
  const sealData = {
    sealerName: "Priya Sharma",
    date: "February 26, 2026  ·  14:32 UTC+5:30",
    fileType: "Photo" as const,
    dateSealed: "February 26, 2026",
    time: "14:32:07 UTC",
    location: "Gurugram, Haryana, IN",
    device: "iPhone 14 Pro",
    fileHash: "a3f9c1d2e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b97b82",
    photoUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809",
    resolution: "4032 × 3024",
    format: "JPEG",
    size: "2.4 MB",
  };

  if (loading) {
    return (
      <div
        className="min-h-screen w-full"
        style={{ backgroundColor: "#060B1F" }}
      >
        <SealViewerHeader />
        <div className="max-w-[600px] mx-auto px-6 md:px-0 py-8">
          {/* Photo zone skeleton */}
          <div
            className="w-full aspect-[4/3] rounded-none md:rounded-[4px] mb-6 relative overflow-hidden"
            style={{ backgroundColor: "#060B1F" }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(240, 240, 240, 0.05), transparent)",
              }}
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>

          {/* Skeleton rows */}
          <div className="space-y-4">
            {[80, 60, 70].map((width, i) => (
              <div
                key={i}
                className="h-2 rounded"
                style={{
                  backgroundColor: "rgba(240, 240, 240, 0.06)",
                  width: `${width}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ backgroundColor: "#060B1F" }}
      onContextMenu={(e) => {
        e.preventDefault();
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 3000);
      }}
    >
      <SealViewerHeader />

      {/* Desktop: Two-column layout */}
      <div className="hidden md:block flex-1">
        <div className="max-w-[1200px] mx-auto px-12 py-8 flex gap-10">
          {/* Left column: Photo (sticky) */}
          <div className="w-[55%] sticky top-8 h-fit">
            <div className="relative rounded-[4px] overflow-hidden">
              {/* Photo */}
              <img
                src={sealData.photoUrl}
                alt="Sealed content"
                className="w-full h-auto"
                style={{ display: "block" }}
              />

              {/* Vignette overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, transparent 40%, rgba(6, 11, 31, 0.2) 100%)",
                  opacity: 0.15,
                }}
              />

              {/* Watermark (if enabled) - diagonal text */}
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
                      transformOrigin: "center",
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
            </div>

            {/* Photo metadata strip */}
            <div
              className="flex items-center gap-2 mt-4 text-[12px]"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
            >
              <Camera size={14} strokeWidth={1.5} />
              <span>·</span>
              <span>Photo</span>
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
          {/* Photo - full width edge to edge */}
          <div className="relative w-full">
            <img
              src={sealData.photoUrl}
              alt="Sealed content"
              className="w-full h-auto"
              style={{ display: "block" }}
            />

            {/* Vignette overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, transparent 40%, rgba(6, 11, 31, 0.2) 100%)",
                opacity: 0.15,
              }}
            />
          </div>

          {/* Photo metadata strip */}
          <div
            className="flex items-center gap-2 px-6 py-4 text-[12px]"
            style={{ color: "#F0F0F0", opacity: 0.3 }}
          >
            <Camera size={14} strokeWidth={1.5} />
            <span>·</span>
            <span>Photo</span>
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

      {/* Tooltip on right-click */}
      {showTooltip && (
        <motion.div
          className="fixed top-1/2 left-1/2 px-6 py-4 rounded-[2px] max-w-[300px] text-center"
          style={{
            backgroundColor: "#0A0F2C",
            border: "1px solid rgba(240, 240, 240, 0.15)",
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <div
            className="text-[13px] font-normal"
            style={{ color: "#F0F0F0", opacity: 0.8 }}
          >
            This Seal is view-only. Downloading does not transfer the verified
            metadata.
          </div>
        </motion.div>
      )}
    </div>
  );
}
