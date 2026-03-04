export function AttributionBar() {
  return (
    <div
      className="w-full h-[48px] flex items-center justify-center"
      style={{
        borderTop: "1px solid rgba(240, 240, 240, 0.06)",
        backgroundColor: "transparent",
      }}
    >
      <div className="flex items-center gap-2 text-[12px]">
        <span style={{ color: "#F0F0F0", opacity: 0.25 }}>
          Sealed and verified by
        </span>
        <span
          className="font-semibold"
          style={{ color: "#F0F0F0", opacity: 0.3 }}
        >
          trst
        </span>
        <span style={{ color: "#F0F0F0", opacity: 0.25 }}>·</span>
        <span style={{ color: "#F0F0F0", opacity: 0.25 }}>trst.com</span>
      </div>
    </div>
  );
}
