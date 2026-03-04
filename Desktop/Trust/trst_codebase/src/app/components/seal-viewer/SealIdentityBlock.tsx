import { VerificationBadge } from "./VerificationBadge";

interface SealIdentityBlockProps {
  sealerName: string;
  date: string;
  showBadgeInline?: boolean;
}

export function SealIdentityBlock({
  sealerName,
  date,
  showBadgeInline = true,
}: SealIdentityBlockProps) {
  return (
    <div className="w-full">
      {/* Desktop: name and badge on same row */}
      <div className="hidden md:flex items-start justify-between gap-6">
        <div>
          <div
            className="text-[10px] font-normal mb-[6px]"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
            }}
          >
            SEALED BY
          </div>
          <div
            className="text-[22px] font-normal mb-1"
            style={{ color: "#F0F0F0", opacity: 0.9 }}
          >
            {sealerName}
          </div>
          <div
            className="text-[13px] font-normal"
            style={{ color: "#F0F0F0", opacity: 0.5 }}
          >
            {date}
          </div>
        </div>

        {showBadgeInline && <VerificationBadge />}
      </div>

      {/* Mobile: stacked layout */}
      <div className="md:hidden">
        <div
          className="text-[10px] font-normal mb-[6px]"
          style={{
            color: "#F0F0F0",
            opacity: 0.35,
            letterSpacing: "0.2em",
          }}
        >
          SEALED BY
        </div>
        <div
          className="text-[22px] font-normal mb-1"
          style={{ color: "#F0F0F0", opacity: 0.9 }}
        >
          {sealerName}
        </div>
        <div
          className="text-[13px] font-normal mb-3"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
        >
          {date}
        </div>

        {showBadgeInline && <VerificationBadge />}
      </div>
    </div>
  );
}
