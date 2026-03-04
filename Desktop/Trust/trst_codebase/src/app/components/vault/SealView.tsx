import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, MoreHorizontal, Link2, QrCode, Copy, Check, X } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { copyToClipboard } from "../../utils/clipboard";

export function SealView() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [linkCopied, setLinkCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Mock seal data - in real app, would fetch based on id
  const seal = {
    id,
    type: "photo" as const,
    label: "Seal · Feb 26 · Photo",
    timestamp: new Date().toISOString(),
  };

  const metadata = [
    { label: "SEALED BY", value: "User Name" },
    { label: "DATE & TIME", value: "Feb 26, 2026 · 14:32 UTC" },
    { label: "TIMEZONE", value: "GMT+5:30 · New Delhi" },
    { label: "FILE TYPE", value: seal.type === "photo" ? "Photo" : seal.type === "audio" ? "Audio" : "Video" },
    { label: "DEVICE", value: "iPhone 14 Pro" },
    { label: "OS VERSION", value: "iOS 18.2" },
    { label: "APP VERSION", value: "trst v1.0.0" },
    { label: "FILE HASH", value: "a3f9c1...d7b2", fullHash: "a3f9c1d8e2b7f4a6c9d1e3f7b2c5d8a1d7b2" },
    { label: "NETWORK", value: "Wi-Fi" },
    { label: "LOCATION", value: "Gurugram, IN" },
    { label: "DEVICE SIG", value: "DSG-8841-XXXX-TRST" },
  ];

  const handleCopyLink = () => {
    const baseUrl = import.meta.env.VITE_APP_BASE_URL || 'https://trst.com';
    copyToClipboard(`${baseUrl}/seal/${id}`);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 1500);
  };

  const handleCopyHash = (hash: string) => {
    copyToClipboard(hash);
  };

  const handleDelete = () => {
    // In real app, would delete seal and navigate back
    navigate("/vault");
  };

  const renderFileDisplay = () => {
    switch (seal.type) {
      case "photo":
        return (
          <div
            className="w-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white"
            style={{
              height: "400px",
              borderRadius: "0 0 4px 4px",
              opacity: 0.7,
            }}
          >
            <p className="text-sm">Photo Display</p>
          </div>
        );
      case "audio":
        return (
          <div
            className="w-full h-32 flex items-center justify-center gap-1 px-6"
            style={{
              borderRadius: "0 0 4px 4px",
              backgroundColor: "rgba(240, 240, 240, 0.03)",
            }}
          >
            {[20, 28, 16, 32, 24, 18, 30, 22, 26, 20, 24, 28, 18, 32, 26, 20, 28].map((height, i) => (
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
              borderRadius: "0 0 4px 4px",
              opacity: 0.7,
            }}
          >
            <p className="text-sm">Video Player</p>
          </div>
        );
    }
  };

  return (
    <motion.div
      className="fixed inset-0 overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-6"
        style={{ backgroundColor: "#0A0F2C" }}
      >
        <button
          onClick={() => navigate("/vault")}
          className="transition-opacity duration-300"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <h1 className="text-[16px] font-normal" style={{ color: "#F0F0F0" }}>
          {seal.label}
        </h1>
        <button
          className="transition-opacity duration-300"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
        >
          <MoreHorizontal size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* File Display */}
      {renderFileDisplay()}

      {/* Content */}
      <div className="px-6 py-6">
        {/* Seal Status */}
        <div className="flex items-start gap-3 mb-6">
          <div className="relative mt-1">
            <div
              className="rounded-full"
              style={{
                width: "20px",
                height: "20px",
                border: "1px solid #00C2FF",
                opacity: 0.6,
              }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: "12px",
                height: "12px",
                border: "1px solid #00C2FF",
                opacity: 0.6,
              }}
            />
          </div>
          <div>
            <p
              className="text-[10px] font-light mb-1"
              style={{
                color: "#00C2FF",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              SEALED
            </p>
            <p
              className="text-[11px] font-light"
              style={{ color: "#F0F0F0", opacity: 0.35 }}
            >
              Integrity verified · Unaltered
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px] mb-6"
          style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
        />

        {/* Metadata Section */}
        <div className="mb-8">
          <p
            className="text-[10px] font-light mb-3"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            METADATA
          </p>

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
                {item.fullHash && (
                  <button
                    onClick={() => handleCopyHash(item.fullHash!)}
                    className="transition-opacity duration-200"
                    style={{ color: "#F0F0F0", opacity: 0.5 }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                  >
                    <Copy size={14} strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Share Section */}
        <div className="mb-8">
          <p
            className="text-[10px] font-light mb-4"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            SHARE AS SEAL
          </p>

          <div className="flex gap-3">
            {/* Seal Link */}
            <button
              onClick={handleCopyLink}
              className="flex-1 py-6 flex flex-col items-center justify-center border transition-all duration-200"
              style={{
                borderWidth: "1px",
                borderColor: linkCopied ? "#00C2FF" : "rgba(240, 240, 240, 0.12)",
                borderRadius: "4px",
                backgroundColor: linkCopied ? "rgba(0, 194, 255, 0.05)" : "transparent",
              }}
            >
              {linkCopied ? (
                <Check size={24} strokeWidth={1.5} style={{ color: "#00C2FF", marginBottom: "8px" }} />
              ) : (
                <Link2 size={24} strokeWidth={1.5} style={{ color: "#F0F0F0", opacity: 0.6, marginBottom: "8px" }} />
              )}
              <p className="text-[13px] font-normal mb-1" style={{ color: linkCopied ? "#00C2FF" : "#F0F0F0" }}>
                {linkCopied ? "Link Copied!" : "Copy Seal Link"}
              </p>
              <p className="text-[11px] font-light" style={{ color: "#F0F0F0", opacity: 0.35 }}>
                View-only · No login required
              </p>
            </button>

            {/* QR Code */}
            <button
              onClick={() => setShowQR(true)}
              className="flex-1 py-6 flex flex-col items-center justify-center border transition-all duration-200"
              style={{
                borderWidth: "1px",
                borderColor: "rgba(240, 240, 240, 0.12)",
                borderRadius: "4px",
                backgroundColor: "transparent",
              }}
            >
              <QrCode size={24} strokeWidth={1.5} style={{ color: "#F0F0F0", opacity: 0.6, marginBottom: "8px" }} />
              <p className="text-[13px] font-normal mb-1" style={{ color: "#F0F0F0" }}>
                Show QR Code
              </p>
              <p className="text-[11px] font-light" style={{ color: "#F0F0F0", opacity: 0.35 }}>
                For in-person verification
              </p>
            </button>
          </div>

          {/* Manage Settings Button */}
          <button
            className="w-full mt-4 py-3 border transition-all duration-200"
            style={{
              borderWidth: "1px",
              borderColor: "rgba(240, 240, 240, 0.3)",
              borderRadius: "4px",
              color: "#F0F0F0",
              opacity: 0.4,
            }}
          >
            <span className="text-[13px] font-normal">Manage Seal Settings</span>
          </button>
        </div>

        {/* Delete Seal */}
        <div className="text-center py-8">
          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="text-[13px] font-normal transition-opacity duration-200"
              style={{ color: "#FF4444", opacity: 0.5 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              Delete Seal
            </button>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <p className="text-[13px] font-light" style={{ color: "#F0F0F0", opacity: 0.5 }}>
                Are you sure? This cannot be undone.
              </p>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="text-[13px] font-normal transition-opacity duration-200"
                style={{ color: "#F0F0F0", opacity: 0.5 }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
              >
                Cancel
              </button>
              <span style={{ color: "#F0F0F0", opacity: 0.3 }}>·</span>
              <button
                onClick={handleDelete}
                className="text-[13px] font-normal transition-opacity duration-200"
                style={{ color: "#FF4444", opacity: 1 }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQR(false)}
          >
            <motion.div
              className="w-full max-w-md bg-[#0A0F2C] p-8 text-center relative"
              style={{ borderRadius: "12px 12px 0 0" }}
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowQR(false)}
                className="absolute top-4 right-4"
                style={{ color: "#F0F0F0", opacity: 0.5 }}
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div className="flex items-center justify-center mb-6">
                <div
                  className="bg-white p-4"
                  style={{ width: "240px", height: "240px", borderRadius: "8px" }}
                >
                  {/* QR Code Placeholder */}
                  <div className="w-full h-full grid grid-cols-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-black"
                        style={{ opacity: Math.random() > 0.5 ? 1 : 0 }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[13px] font-light" style={{ color: "#F0F0F0", opacity: 0.4 }}>
                Scan to view this seal.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}