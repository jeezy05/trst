interface SealViewerHeaderProps {
  showProgressBar?: boolean;
}

export function SealViewerHeader({ showProgressBar = true }: SealViewerHeaderProps) {
  return (
    <>
      <div
        className="w-full h-[64px] flex items-center justify-between px-6"
        style={{
          borderBottom: "1px solid rgba(240, 240, 240, 0.06)",
        }}
      >
        {/* Left: trst wordmark */}
        <div className="text-[18px] font-semibold" style={{ color: "#F0F0F0" }}>
          trst
        </div>

        {/* Right: Two elements */}
        <div className="flex items-center gap-4">
          {/* How Seals work */}
          <button
            className="text-[12px] font-normal transition-opacity duration-200"
            style={{ color: "#F0F0F0", opacity: 0.3 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.3")}
          >
            How Seals work →
          </button>

          {/* Get trst CTA */}
          <button
            className="text-[12px] font-medium px-3 py-[6px] transition-all duration-200"
            style={{
              color: "#00C2FF",
              opacity: 0.7,
              border: "1px solid rgba(0, 194, 255, 0.4)",
              borderRadius: "2px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.borderColor = "#00C2FF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "0.7";
              e.currentTarget.style.borderColor = "rgba(0, 194, 255, 0.4)";
            }}
          >
            Get trst
          </button>
        </div>
      </div>

      {/* Desktop-only progress bar */}
      {showProgressBar && (
        <div
          className="hidden md:block w-full h-[2px]"
          style={{ backgroundColor: "rgba(0, 194, 255, 0.15)" }}
        />
      )}
    </>
  );
}
