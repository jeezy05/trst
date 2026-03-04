import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export function OrgReviewLaunch() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orgName, members = [], toggles = {} } = location.state || {};

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchPhase, setLaunchPhase] = useState(0);

  const managerCount = members.filter((m: any) => m.role === "Manager").length;
  const memberCount = members.filter((m: any) => m.role === "Member").length;

  const activePolicies = Object.entries(toggles)
    .filter(([_, value]) => value === true)
    .map(([key]) => {
      const policyNames: { [key: string]: string } = {
        faceIdRequired: "Require Face ID on every seal",
        locationMetadata: "Capture location on every seal",
        deviceLimit: "Limit each account to 2 devices",
        externalLinks: "Allow external Seal links",
        sealExpiry: "Default Seal link expiry",
        viewerWatermark: "Watermark Seal views",
        auditTrail: "Show audit trail to Managers",
        legalHold: "Enable Legal Hold capability",
        pdfExport: "Allow PDF certificate export",
      };
      return policyNames[key] || key;
    });

  const handleLaunch = async () => {
    if (!termsAccepted) return;

    setIsLaunching(true);

    // Phase 1: Scanning line (0-300ms)
    setLaunchPhase(1);
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Phase 2: Wax seal circle draws (300-700ms)
    setLaunchPhase(2);
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Phase 3: Checkmark draws (700-1000ms)
    setLaunchPhase(3);
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Phase 4: Bloom and fade (1000-1400ms)
    setLaunchPhase(4);
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Navigate to org vault entry
    navigate("/auth/org/complete", { state: { orgName, memberCount: members.length } });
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
          STEP 4 OF 5
        </p>

        {/* Headline */}
        <h1
          className="text-[40px] font-light leading-[1.2] mb-4"
          style={{ color: "#F0F0F0" }}
        >
          Review your
          <br />
          setup.
        </h1>

        <p
          className="text-[14px] font-normal mb-12"
          style={{ color: "#F0F0F0", opacity: 0.55 }}
        >
          Once you launch, your team will receive their invitations.
        </p>

        {/* BLOCK 1 - Organisation */}
        <ReviewBlock
          title="ORGANISATION"
          onEdit={() => navigate("/auth/org/setup")}
          rows={[
            { label: "Name", value: orgName || "Not set" },
            { label: "Industry", value: "Technology" },
            { label: "Size", value: "11 – 50 members" },
            { label: "Jurisdiction", value: "United States" },
            { label: "Logo", value: "Not added" },
          ]}
        />

        {/* BLOCK 2 - Admin */}
        <ReviewBlock
          title="ADMIN PROFILE"
          onEdit={() => navigate("/auth/org/setup")}
          rows={[
            { label: "Name", value: "Admin User" },
            { label: "Title", value: "Head of Legal" },
            { label: "Department", value: "Legal" },
          ]}
        />

        {/* BLOCK 3 - Team */}
        <ReviewBlock
          title="INVITATIONS"
          onEdit={() => navigate("/auth/org/invite")}
          rows={
            members.length > 0
              ? [
                  { label: "Members to invite", value: `${members.length} people` },
                  { label: "Roles", value: `${managerCount} Managers, ${memberCount} Members` },
                ]
              : [
                  {
                    label: "",
                    value: "No invitations queued · You can invite after launch.",
                    italic: true,
                  },
                ]
          }
        />

        {/* BLOCK 4 - Security Policy */}
        <div className="mb-8 pb-8 border-b" style={{ borderBottomColor: "rgba(240, 240, 240, 0.08)" }}>
          <div className="flex items-center justify-between mb-3">
            <p
              className="text-[10px] font-light"
              style={{
                color: "#F0F0F0",
                opacity: 0.35,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              SECURITY POLICY
            </p>
            <button
              onClick={() => navigate("/auth/org/security")}
              className="text-[12px] font-normal transition-opacity duration-200"
              style={{ color: "#00C2FF", opacity: 0.4 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
            >
              Edit →
            </button>
          </div>
          <div
            className="w-full h-[1px] mb-4"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />
          {activePolicies.length > 0 ? (
            <div className="space-y-2">
              {activePolicies.map((policy, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-1 h-1 rounded-full"
                    style={{ backgroundColor: "#00C2FF" }}
                  />
                  <p
                    className="text-[13px] font-normal"
                    style={{ color: "#F0F0F0", opacity: 0.7 }}
                  >
                    {policy}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p
              className="text-[13px] font-normal"
              style={{ color: "#F0F0F0", opacity: 0.5 }}
            >
              3 default policies active
            </p>
          )}
        </div>

        {/* Terms Row */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <p
              className="text-[12px] font-normal flex-1"
              style={{ color: "#F0F0F0", opacity: 0.35, lineHeight: 1.7 }}
            >
              By launching, you agree to trst's{" "}
              <button
                className="transition-opacity duration-200"
                style={{ color: "#00C2FF", opacity: 0.4 }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
              >
                Organisation Terms of Service
              </button>{" "}
              and{" "}
              <button
                className="transition-opacity duration-200"
                style={{ color: "#00C2FF", opacity: 0.4 }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
              >
                Data Processing Agreement
              </button>
              .
            </p>
            <button
              onClick={() => setTermsAccepted(!termsAccepted)}
              className="relative transition-all duration-200 flex-shrink-0"
              style={{
                width: "48px",
                height: "26px",
                borderRadius: "13px",
                border: termsAccepted ? "none" : "1px solid rgba(240, 240, 240, 0.2)",
                backgroundColor: termsAccepted ? "#00C2FF" : "transparent",
              }}
            >
              <motion.div
                className="absolute top-1/2 -translate-y-1/2"
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  backgroundColor: termsAccepted ? "#FFFFFF" : "rgba(240, 240, 240, 0.3)",
                }}
                animate={{
                  left: termsAccepted ? "26px" : "4px",
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </button>
          </div>
        </div>

        {/* Launch Button */}
        <button
          onClick={handleLaunch}
          disabled={!termsAccepted || isLaunching}
          className="relative w-full overflow-hidden transition-all duration-300"
          style={{
            height: "56px",
            border: "1px solid #00C2FF",
            borderRadius: "2px",
            backgroundColor: "transparent",
            color: "#00C2FF",
            opacity: !termsAccepted ? 0.2 : 1,
          }}
        >
          {launchPhase === 0 && (
            <span className="text-[14px] font-semibold" style={{ letterSpacing: "0.08em" }}>
              Launch Organisation Vault
            </span>
          )}

          {/* Phase 1: Scanning Line */}
          {launchPhase === 1 && (
            <motion.div
              className="absolute top-1/2 left-0 h-[1px]"
              style={{ backgroundColor: "#00C2FF" }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
          )}

          {/* Phase 2 & 3 & 4: Wax Seal Circle + Checkmark + Bloom */}
          {launchPhase >= 2 && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 1, opacity: 1 }}
              animate={
                launchPhase === 4
                  ? { scale: 1.8, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.4 }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <motion.circle
                  cx="20"
                  cy="20"
                  r="18"
                  stroke="#00C2FF"
                  strokeWidth="1"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: launchPhase >= 2 ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.circle
                  cx="20"
                  cy="20"
                  r="10"
                  stroke="#00C2FF"
                  strokeWidth="1"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: launchPhase >= 2 ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                />
              </svg>
              {launchPhase >= 3 && (
                <motion.div
                  className="absolute"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Check size={20} strokeWidth={1.5} style={{ color: "#00C2FF" }} />
                </motion.div>
              )}
            </motion.div>
          )}
        </button>
      </div>
    </motion.div>
  );
}

// Review Block Component
interface ReviewBlockProps {
  title: string;
  onEdit: () => void;
  rows: Array<{ label: string; value: string; italic?: boolean }>;
}

function ReviewBlock({ title, onEdit, rows }: ReviewBlockProps) {
  return (
    <div className="mb-8 pb-8 border-b" style={{ borderBottomColor: "rgba(240, 240, 240, 0.08)" }}>
      <div className="flex items-center justify-between mb-3">
        <p
          className="text-[10px] font-light"
          style={{
            color: "#F0F0F0",
            opacity: 0.35,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </p>
        <button
          onClick={onEdit}
          className="text-[12px] font-normal transition-opacity duration-200"
          style={{ color: "#00C2FF", opacity: 0.4 }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.4")}
        >
          Edit →
        </button>
      </div>
      <div
        className="w-full h-[1px] mb-0"
        style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
      />
      {rows.map((row, i) => (
        <div
          key={i}
          className="flex items-center justify-between py-3 border-b"
          style={{ borderBottomColor: "rgba(240, 240, 240, 0.06)" }}
        >
          {row.label && (
            <p
              className="text-[11px] font-light"
              style={{
                color: "#F0F0F0",
                opacity: 0.35,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {row.label}
            </p>
          )}
          <p
            className="text-[13px] font-normal"
            style={{
              color: "#F0F0F0",
              opacity: row.italic ? 0.35 : 0.8,
              fontStyle: row.italic ? "italic" : "normal",
            }}
          >
            {row.value}
          </p>
        </div>
      ))}
    </div>
  );
}
