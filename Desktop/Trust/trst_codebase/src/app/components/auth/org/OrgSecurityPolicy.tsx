import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

interface PolicyToggles {
  faceIdRequired: boolean;
  locationMetadata: boolean;
  deviceLimit: boolean;
  externalLinks: boolean;
  sealExpiry: boolean;
  viewerWatermark: boolean;
  auditTrail: boolean;
  legalHold: boolean;
  pdfExport: boolean;
}

type ExternalSharePermission = "all" | "managers" | "admins";
type ExpiryPeriod = "24h" | "7days" | "30days" | "never";

export function OrgSecurityPolicy() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orgName, members } = location.state || {};

  const [toggles, setToggles] = useState<PolicyToggles>({
    faceIdRequired: false,
    locationMetadata: false,
    deviceLimit: true, // Default ON
    externalLinks: true, // Default ON
    sealExpiry: false,
    viewerWatermark: false,
    auditTrail: false,
    legalHold: false,
    pdfExport: true, // Default ON
  });

  const [externalSharePermission, setExternalSharePermission] =
    useState<ExternalSharePermission>("all");
  const [expiryPeriod, setExpiryPeriod] = useState<ExpiryPeriod>("7days");
  const [isLoading, setIsLoading] = useState(false);

  const togglePolicy = (key: keyof PolicyToggles) => {
    setToggles({ ...toggles, [key]: !toggles[key] });
  };

  const activeCount = Object.values(toggles).filter((v) => v === true).length;

  const handleSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    navigate("/auth/org/review", {
      state: { orgName, members, toggles, externalSharePermission, expiryPeriod },
    });
  };

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C" }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="px-6 py-12 max-w-[480px] mx-auto pb-32">
        {/* Top */}
        <button
          onClick={() => navigate("/auth/org/welcome")}
          className="absolute top-8 left-6 transition-opacity duration-300 hover:opacity-70"
        >
          <img src={logoLight} alt="trst" className="h-8" />
        </button>

        <button
          onClick={() => navigate(-1)}
          className="mb-8 transition-opacity duration-300"
          style={{ color: "#F0F0F0", opacity: 0.5 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>

        {/* Progress */}
        <p
          className="text-[10px] font-light mb-12"
          style={{
            color: "#F0F0F0",
            opacity: 0.35,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          STEP 3 OF 5
        </p>

        {/* Headline */}
        <h1
          className="text-[40px] font-light leading-[1.2] mb-4"
          style={{ color: "#F0F0F0" }}
        >
          Set your
          <br />
          security policy.
        </h1>

        <p
          className="text-[14px] font-normal mb-12"
          style={{ color: "#F0F0F0", opacity: 0.55 }}
        >
          These rules apply to everyone in{" "}
          <span style={{ opacity: 0.8 }}>{orgName || "your organisation"}</span>. You can update
          them anytime.
        </p>

        {/* SECTION 1 - LOGGING */}
        <div className="mb-12">
          <p
            className="text-[10px] font-light mb-3"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            LOGGING
          </p>
          <div
            className="w-full h-[1px] mb-6"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />

          {/* Toggle 1 - Face ID */}
          <ToggleRow
            title="Require Face ID on every seal"
            description="Members must verify identity before each file is logged."
            checked={toggles.faceIdRequired}
            onChange={() => togglePolicy("faceIdRequired")}
          />

          {/* Toggle 2 - Location */}
          <ToggleRow
            title="Capture location on every seal"
            description="GPS coordinates attached to file metadata where permitted by local law."
            checked={toggles.locationMetadata}
            onChange={() => togglePolicy("locationMetadata")}
          />

          {/* Toggle 3 - Device Lock */}
          <ToggleRow
            title="Limit each account to 2 devices"
            description="Prevents account sharing across multiple unauthorised devices."
            checked={toggles.deviceLimit}
            onChange={() => togglePolicy("deviceLimit")}
            isLast
          />
        </div>

        {/* SECTION 2 - SHARING */}
        <div className="mb-12 pt-12 border-t" style={{ borderColor: "rgba(240, 240, 240, 0.08)" }}>
          <p
            className="text-[10px] font-light mb-3"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            SHARING
          </p>
          <div
            className="w-full h-[1px] mb-6"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />

          {/* Toggle 4 - External Links */}
          <ToggleRow
            title="Allow members to create external Seal links"
            description="Members can share files outside the organisation via a public Seal URL."
            checked={toggles.externalLinks}
            onChange={() => togglePolicy("externalLinks")}
          />

          {/* Conditional - Who Can Share */}
          <AnimatePresence>
            {toggles.externalLinks && (
              <motion.div
                className="pl-4 mb-9"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <label
                  className="block text-[10px] font-light mb-3"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.3,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  WHO CAN SHARE EXTERNALLY
                </label>
                <div className="flex items-center gap-0">
                  {(["all", "managers", "admins"] as ExternalSharePermission[]).map((option, i) => (
                    <button
                      key={option}
                      onClick={() => setExternalSharePermission(option)}
                      className="text-[12px] font-normal px-4 py-2 transition-all duration-150"
                      style={{
                        color: "#F0F0F0",
                        opacity: externalSharePermission === option ? 1 : 0.35,
                        borderBottom:
                          externalSharePermission === option ? "1px solid #00C2FF" : "none",
                        borderRight:
                          i < 2 ? "1px solid rgba(240, 240, 240, 0.1)" : "none",
                      }}
                    >
                      {option === "all"
                        ? "All Members"
                        : option === "managers"
                        ? "Managers"
                        : "Admins Only"}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle 5 - Seal Expiry */}
          <ToggleRow
            title="Set default Seal link expiry"
            description="All external Seal links expire after this period unless overridden."
            checked={toggles.sealExpiry}
            onChange={() => togglePolicy("sealExpiry")}
          />

          {/* Conditional - Expiry Period */}
          <AnimatePresence>
            {toggles.sealExpiry && (
              <motion.div
                className="pl-4 mb-9"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <label
                  className="block text-[10px] font-light mb-3"
                  style={{
                    color: "#F0F0F0",
                    opacity: 0.3,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  EXPIRES AFTER
                </label>
                <div className="flex items-center gap-0">
                  {(["24h", "7days", "30days", "never"] as ExpiryPeriod[]).map((option, i) => (
                    <button
                      key={option}
                      onClick={() => setExpiryPeriod(option)}
                      className="text-[12px] font-normal px-4 py-2 transition-all duration-150"
                      style={{
                        color: "#F0F0F0",
                        opacity: expiryPeriod === option ? 1 : 0.35,
                        borderBottom: expiryPeriod === option ? "1px solid #00C2FF" : "none",
                        borderRight: i < 3 ? "1px solid rgba(240, 240, 240, 0.1)" : "none",
                      }}
                    >
                      {option === "24h"
                        ? "24h"
                        : option === "7days"
                        ? "7 days"
                        : option === "30days"
                        ? "30 days"
                        : "Never"}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle 6 - Watermark */}
          <ToggleRow
            title="Watermark Seal views with viewer identity"
            description="The viewer's name or email is subtly overlaid when they open a Seal."
            checked={toggles.viewerWatermark}
            onChange={() => togglePolicy("viewerWatermark")}
            isLast
          />
        </div>

        {/* SECTION 3 - AUDIT */}
        <div className="mb-12 pt-12 border-t" style={{ borderColor: "rgba(240, 240, 240, 0.08)" }}>
          <p
            className="text-[10px] font-light mb-3"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            AUDIT
          </p>
          <div
            className="w-full h-[1px] mb-6"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />

          {/* Toggle 7 - Audit Trail */}
          <ToggleRow
            title="Show audit trail to Managers"
            description="Managers can view who accessed, shared, or modified any Seal."
            checked={toggles.auditTrail}
            onChange={() => togglePolicy("auditTrail")}
          />

          {/* Toggle 8 - Legal Hold */}
          <ToggleRow
            title="Enable Legal Hold capability"
            description="Designated Seals can be locked from deletion during active investigations."
            checked={toggles.legalHold}
            onChange={() => togglePolicy("legalHold")}
          />

          {/* Toggle 9 - PDF Export */}
          <ToggleRow
            title="Allow PDF certificate export"
            description="Members can export a tamper-proof PDF certificate of any Seal for legal use."
            checked={toggles.pdfExport}
            onChange={() => togglePolicy("pdfExport")}
            isLast
          />
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 px-6 py-6 border-t"
        style={{ backgroundColor: "#0A0F2C", borderTopColor: "rgba(240, 240, 240, 0.08)" }}
      >
        <div className="max-w-[480px] mx-auto">
          <p
            className="text-[11px] font-light mb-4"
            style={{ color: "#F0F0F0", opacity: 0.3 }}
          >
            {activeCount} policy rule{activeCount !== 1 ? "s" : ""} active
          </p>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="relative w-full overflow-hidden transition-all duration-300"
            style={{
              height: "48px",
              border: "1px solid #00C2FF",
              borderRadius: "2px",
              backgroundColor: "transparent",
              color: "#00C2FF",
            }}
          >
            {isLoading ? (
              <motion.div
                className="absolute top-1/2 left-0 h-[1px]"
                style={{ backgroundColor: "#00C2FF" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            ) : (
              <span className="text-[14px] font-medium" style={{ letterSpacing: "0.05em" }}>
                Continue
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Toggle Row Component
interface ToggleRowProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
  isLast?: boolean;
}

function ToggleRow({ title, description, checked, onChange, isLast }: ToggleRowProps) {
  return (
    <div className={isLast ? "" : "mb-9"}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p
            className="text-[14px] font-medium mb-2"
            style={{ color: "#F0F0F0", opacity: 0.9 }}
          >
            {title}
          </p>
          <p
            className="text-[12px] font-normal"
            style={{ color: "#F0F0F0", opacity: 0.4, lineHeight: 1.6 }}
          >
            {description}
          </p>
        </div>
        <button
          onClick={onChange}
          className="relative transition-all duration-200 flex-shrink-0"
          style={{
            width: "48px",
            height: "26px",
            borderRadius: "13px",
            border: checked ? "none" : "1px solid rgba(240, 240, 240, 0.2)",
            backgroundColor: checked ? "#00C2FF" : "transparent",
          }}
        >
          <motion.div
            className="absolute top-1/2 -translate-y-1/2"
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              backgroundColor: checked ? "#FFFFFF" : "rgba(240, 240, 240, 0.3)",
            }}
            animate={{
              left: checked ? "26px" : "4px",
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          />
        </button>
      </div>
    </div>
  );
}
