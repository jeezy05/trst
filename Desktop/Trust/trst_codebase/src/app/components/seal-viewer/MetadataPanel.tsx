import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { copyToClipboard } from "../../utils/clipboard";

interface MetadataRow {
  label: string;
  value: string;
  copyable?: boolean;
  isIntegrity?: boolean;
}

interface MetadataPanelProps {
  fileType: "Photo" | "Audio" | "Video";
  dateSealed: string;
  time: string;
  location?: string;
  device: string;
  fileHash: string;
}

export function MetadataPanel({
  fileType,
  dateSealed,
  time,
  location,
  device,
  fileHash,
}: MetadataPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyHash = () => {
    copyToClipboard(fileHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rows: MetadataRow[] = [
    { label: "FILE TYPE", value: fileType },
    { label: "DATE SEALED", value: dateSealed },
    { label: "TIME", value: time },
    {
      label: "LOCATION",
      value: location || "Not captured",
    },
    { label: "DEVICE", value: device },
    {
      label: "FILE HASH",
      value: `${fileHash.slice(0, 8)}...${fileHash.slice(-4)} (SHA-256)`,
      copyable: true,
    },
    { label: "INTEGRITY", value: "Unaltered since sealing", isIntegrity: true },
  ];

  return (
    <div className="w-full">
      {/* Header row */}
      <div className="flex items-center justify-between mb-4">
        <div
          className="text-[10px] font-normal"
          style={{
            color: "#F0F0F0",
            opacity: 0.35,
            letterSpacing: "0.2em",
          }}
        >
          SEAL METADATA
        </div>
        <button
          className="text-[11px] font-normal transition-opacity duration-200"
          style={{ color: "#00C2FF", opacity: 0.5 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
        >
          View full audit trail →
        </button>
      </div>

      {/* Divider */}
      <div
        className="w-full h-[1px] mb-0"
        style={{ backgroundColor: "rgba(240, 240, 240, 0.08)" }}
      />

      {/* Metadata rows */}
      <div>
        {rows.map((row, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-3"
            style={{
              borderBottom:
                index < rows.length - 1
                  ? "1px solid rgba(240, 240, 240, 0.06)"
                  : "none",
              minHeight: "44px",
            }}
          >
            {/* Label */}
            <div
              className="text-[10px] font-normal"
              style={{
                color: "#F0F0F0",
                opacity: 0.3,
                letterSpacing: "0.1em",
              }}
            >
              {row.label}
            </div>

            {/* Value */}
            <div className="flex items-center gap-2">
              {row.isIntegrity ? (
                <>
                  <Check size={12} strokeWidth={1} style={{ color: "#00C2FF" }} />
                  <span
                    className="text-[13px] font-medium"
                    style={{ color: "#00C2FF", opacity: 0.85 }}
                  >
                    {row.value}
                  </span>
                </>
              ) : (
                <>
                  <span
                    className="text-[13px] font-normal"
                    style={{
                      color: "#F0F0F0",
                      opacity: row.value === "Not captured" ? 0.35 : 0.75,
                    }}
                  >
                    {row.value}
                  </span>
                  {row.copyable && (
                    <button
                      onClick={handleCopyHash}
                      className="transition-opacity duration-150"
                      style={{ opacity: copied ? 1 : 0.4 }}
                      onMouseEnter={(e) =>
                        !copied && (e.currentTarget.style.opacity = "0.8")
                      }
                      onMouseLeave={(e) =>
                        !copied && (e.currentTarget.style.opacity = "0.4")
                      }
                    >
                      {copied ? (
                        <Check size={12} style={{ color: "#00C2FF" }} />
                      ) : (
                        <Copy size={12} style={{ color: "#F0F0F0" }} />
                      )}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div
        className="text-[11px] font-normal text-center mt-4"
        style={{ color: "#F0F0F0", opacity: 0.25, lineHeight: "1.4" }}
      >
        This metadata is cryptographically bound to the file and cannot be
        altered retroactively.
      </div>
    </div>
  );
}