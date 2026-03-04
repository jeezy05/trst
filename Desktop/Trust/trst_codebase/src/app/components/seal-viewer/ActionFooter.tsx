export function ActionFooter() {
  return (
    <div className="w-full flex flex-col items-center gap-8 py-8">
      {/* Save to trst button */}
      <button
        className="h-[44px] px-8 transition-all duration-300"
        style={{
          border: "1px solid #00C2FF",
          borderRadius: "2px",
          backgroundColor: "transparent",
          color: "#00C2FF",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(0, 194, 255, 0.06)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        <span
          className="text-[14px] font-medium"
          style={{ letterSpacing: "0.05em" }}
        >
          Save to My Vault
        </span>
      </button>

      {/* Report link */}
      <button
        className="text-[12px] font-normal transition-opacity duration-200"
        style={{ color: "#F0F0F0", opacity: 0.2 }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.4")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.2")}
      >
        Report this Seal
      </button>
    </div>
  );
}
