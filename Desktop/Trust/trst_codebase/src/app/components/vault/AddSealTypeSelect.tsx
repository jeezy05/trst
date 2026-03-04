import { motion } from "motion/react";
import { Camera, Mic, Video, X } from "lucide-react";
import { useNavigate } from "react-router";

const sealTypes = [
  {
    id: "photo",
    icon: Camera,
    label: "Photo",
    subLabel: "Capture a still image",
    route: "/vault/capture/photo",
  },
  {
    id: "audio",
    icon: Mic,
    label: "Audio",
    subLabel: "Record a voice message or ambient sound",
    route: "/vault/capture/audio",
  },
  {
    id: "video",
    icon: Video,
    label: "Video",
    subLabel: "Record a video clip",
    route: "/vault/capture/video",
  },
];

export function AddSealTypeSelect() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center px-8"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {/* Close Button */}
      <button
        onClick={() => navigate("/vault")}
        className="absolute top-8 left-8 transition-opacity duration-300"
        style={{ color: "#F0F0F0", opacity: 0.5 }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        <X size={20} strokeWidth={1.5} />
      </button>

      {/* Content */}
      <div className="w-full max-w-[400px]">
        {/* Headline */}
        <h1
          className="text-[40px] font-light leading-[1.2] mb-4"
          style={{ color: "#F0F0F0" }}
        >
          What are you
          <br />
          sealing?
        </h1>

        {/* Supporting Text */}
        <p
          className="text-[14px] font-normal mb-12"
          style={{ color: "#F0F0F0", opacity: 0.55 }}
        >
          Captured in-app. Sealed at source. Yours forever.
        </p>

        {/* Type Selection Tiles */}
        <div className="space-y-3 mb-16">
          {sealTypes.map((type, i) => {
            const Icon = type.icon;
            return (
              <motion.button
                key={type.id}
                onClick={() => navigate(type.route)}
                className="w-full h-20 px-6 flex items-center justify-between border transition-all duration-150"
                style={{
                  borderWidth: "1px",
                  borderColor: "rgba(240, 240, 240, 0.12)",
                  borderRadius: "4px",
                  backgroundColor: "transparent",
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{
                  borderColor: "rgba(0, 194, 255, 0.4)",
                  backgroundColor: "rgba(0, 194, 255, 0.03)",
                }}
                whileTap={{
                  backgroundColor: "rgba(0, 194, 255, 0.08)",
                }}
              >
                {/* Left: Icon */}
                <div className="flex items-center gap-4">
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    style={{ color: "#F0F0F0", opacity: 0.7 }}
                  />

                  {/* Center: Labels */}
                  <div className="text-left">
                    <h3
                      className="text-[18px] font-normal mb-0.5"
                      style={{ color: "#F0F0F0" }}
                    >
                      {type.label}
                    </h3>
                    <p
                      className="text-[12px] font-light"
                      style={{ color: "#F0F0F0", opacity: 0.4 }}
                    >
                      {type.subLabel}
                    </p>
                  </div>
                </div>

                {/* Right: Arrow */}
                <div
                  className="text-[20px]"
                  style={{ color: "#F0F0F0", opacity: 0.3 }}
                >
                  →
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Note */}
        <p
          className="text-[11px] font-light text-center"
          style={{ color: "#F0F0F0", opacity: 0.25 }}
        >
          Files cannot be uploaded.
          <br />
          All seals must be created in-app.
        </p>
      </div>
    </motion.div>
  );
}
