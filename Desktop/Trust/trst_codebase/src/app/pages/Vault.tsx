import { useState } from "react";
import { Camera, Plus, User, Search, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router";
import logoLight from "../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";
import { motion, AnimatePresence } from "motion/react";

export interface Seal {
  id: string;
  type: "photo" | "audio" | "video";
  label: string;
  timestamp: string;
  thumbnail?: string;
  isNew?: boolean;
}

interface VaultProps {
  seals?: Seal[];
}

export function Vault({ seals = [] }: VaultProps) {
  const navigate = useNavigate();
  const [hoveredSeal, setHoveredSeal] = useState<string | null>(null);

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }) + " · " + date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const renderSealThumbnail = (seal: Seal) => {
    switch (seal.type) {
      case "photo":
        return (
          <div className="relative w-full h-full overflow-hidden">
            {seal.thumbnail && (
              <img
                src={seal.thumbnail}
                alt={seal.label}
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.9)" }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: "#00C2FF", opacity: 0.04 }}
            />
          </div>
        );
      case "audio":
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="flex items-end gap-1 h-12">
              {[24, 32, 20, 36, 28].map((height, i) => (
                <div
                  key={i}
                  className="w-1"
                  style={{
                    height: `${height}px`,
                    backgroundColor: "#00C2FF",
                    opacity: 0.5,
                    borderRadius: "2px",
                  }}
                />
              ))}
            </div>
          </div>
        );
      case "video":
        return (
          <div className="relative w-full h-full overflow-hidden">
            {seal.thumbnail && (
              <img
                src={seal.thumbnail}
                alt={seal.label}
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.9)" }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: "#00C2FF", opacity: 0.04 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-0 h-0 border-l-8 border-t-4 border-b-4"
                style={{
                  borderLeftColor: "#F0F0F0",
                  borderTopColor: "transparent",
                  borderBottomColor: "transparent",
                  opacity: 0.6,
                }}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="relative min-h-screen w-full"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
    >
      {/* Top Bar */}
      <div className="relative w-full">
        <div className="flex items-center justify-between px-6 md:px-12 py-6">
          {/* Logo */}
          <img src={logoLight} alt="trst" className="h-8" />

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button
              className="transition-opacity duration-300"
              style={{ color: "#F0F0F0", opacity: 0.5 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
            >
              <User size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px]"
          style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
        />
      </div>

      {/* Vault Header */}
      <div className="px-6 md:px-12 mt-8">
        <p
          className="text-[10px] font-light mb-1"
          style={{
            color: "#F0F0F0",
            opacity: 0.35,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          YOUR
        </p>
        <h1
          className="text-[36px] font-light mb-2"
          style={{ color: "#F0F0F0" }}
        >
          Vault
        </h1>
        <p
          className="text-[13px] font-normal"
          style={{ color: "#F0F0F0", opacity: 0.4 }}
        >
          {seals.length === 0
            ? "0 Seals · Start by adding your first."
            : `${seals.length} ${seals.length === 1 ? "Seal" : "Seals"}`}
        </p>
      </div>

      {/* Content */}
      {seals.length === 0 ? (
        /* Empty State */
        <div className="flex items-center justify-center" style={{ height: "calc(100vh - 280px)" }}>
          <div className="text-center">
            {/* Wax Seal Symbol */}
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                {/* Outer circle */}
                <div
                  className="rounded-full"
                  style={{
                    width: "120px",
                    height: "120px",
                    border: "1px solid #F0F0F0",
                    opacity: 0.12,
                  }}
                />
                {/* Inner circle */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "72px",
                    height: "72px",
                    border: "1px solid #F0F0F0",
                    opacity: 0.12,
                  }}
                />
                {/* Center dot */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: "4px",
                    height: "4px",
                    backgroundColor: "#00C2FF",
                    opacity: 0.6,
                  }}
                />
              </div>
            </div>

            {/* Text */}
            <h2
              className="text-[18px] font-light mb-3"
              style={{ color: "#F0F0F0", opacity: 0.5 }}
            >
              No seals yet.
            </h2>
            <p
              className="text-[13px] font-normal text-center leading-[1.8]"
              style={{ color: "#F0F0F0", opacity: 0.35 }}
            >
              Everything you record here is locked,
              <br />
              timestamped, and yours forever.
            </p>
          </div>
        </div>
      ) : (
        /* Populated State - Seal Grid */
        <div className="px-6 md:px-12 mt-8 pb-32">
          <div className="grid grid-cols-2 gap-3">
            <AnimatePresence>
              {seals.map((seal) => (
                <motion.div
                  key={seal.id}
                  onClick={() => navigate(`/vault/seal/${seal.id}`)}
                  onMouseEnter={() => setHoveredSeal(seal.id)}
                  onMouseLeave={() => setHoveredSeal(null)}
                  className="relative text-left transition-all duration-200 cursor-pointer"
                  style={{
                    aspectRatio: "4/5",
                    border: "1px solid",
                    borderColor: hoveredSeal === seal.id ? "rgba(0, 194, 255, 0.3)" : "rgba(240, 240, 240, 0.12)",
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                  initial={seal.isNew ? { opacity: 0, y: -20 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {/* Thumbnail Zone (60% of card) */}
                  <div className="relative" style={{ height: "60%" }}>
                    {renderSealThumbnail(seal)}

                    {/* SEALED Badge */}
                    <div
                      className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1"
                      style={{
                        borderLeft: "1px solid #00C2FF",
                      }}
                    >
                      <span
                        className="text-[10px] font-light"
                        style={{
                          color: "#F0F0F0",
                          opacity: 0.7,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                        }}
                      >
                        SEALED
                      </span>
                    </div>

                    {/* New Seal Glow Effect */}
                    {seal.isNew && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ boxShadow: "0 0 12px rgba(0, 194, 255, 0.2)" }}
                        animate={{ boxShadow: "0 0 0px rgba(0, 194, 255, 0)" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    )}
                  </div>

                  {/* Bottom Info Zone */}
                  <div className="p-3">
                    <h3
                      className="text-[14px] font-medium mb-1 truncate"
                      style={{ color: "#F0F0F0" }}
                    >
                      {seal.label}
                    </h3>
                    <p
                      className="text-[11px] font-light mb-3"
                      style={{ color: "#F0F0F0", opacity: 0.35 }}
                    >
                      {formatDate(seal.timestamp)}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-4">
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle share
                        }}
                        className="transition-opacity duration-200 cursor-pointer"
                        style={{ color: "#F0F0F0", opacity: 0.5 }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                      >
                        <Camera size={20} strokeWidth={1.5} />
                      </div>
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle more
                        }}
                        className="transition-opacity duration-200 cursor-pointer"
                        style={{ color: "#F0F0F0", opacity: 0.5 }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                      >
                        <MoreHorizontal size={20} strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Add Seal FAB Button */}
      <motion.button
        onClick={() => navigate("/vault/add")}
        className="fixed bottom-6 right-6 flex items-center justify-center transition-all duration-300"
        style={{
          width: "56px",
          height: "56px",
          border: "1.5px solid #00C2FF",
          borderRadius: "4px",
          backgroundColor: "#0A0F2C",
          color: "#00C2FF",
        }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
        whileHover={{ backgroundColor: "rgba(0, 194, 255, 0.08)" }}
        whileTap={{ scale: 0.95 }}
      >
        <Plus size={20} strokeWidth={1.5} />
      </motion.button>
    </div>
  );
}