import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Users, User, Building2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

export type AccountType = "personal" | "organisation" | null;

interface StepFourProps {
  onBack: () => void;
  onComplete: (type: AccountType) => void;
}

export function StepFour({ onBack, onComplete }: StepFourProps) {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<AccountType>(null);
  const [hoveredType, setHoveredType] = useState<AccountType>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedType || isLoading) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Navigate to org welcome if organisation selected
    if (selectedType === "organisation") {
      navigate("/auth/org/welcome");
    } else {
      onComplete(selectedType);
    }
  };

  const getButtonText = () => {
    if (!selectedType) return "Select to continue";
    return `Continue as ${selectedType === "personal" ? "Personal" : "Organisation"}`;
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center">
      {/* Logo - Top Left */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 md:left-12 transition-opacity duration-300 hover:opacity-70"
      >
        <img src={logoLight} alt="trst" className="h-8" />
      </button>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-20 left-8 md:left-12 transition-opacity duration-300"
        style={{ color: "#F0F0F0", opacity: 0.5 }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        <ArrowLeft size={20} strokeWidth={1.5} />
      </button>

      {/* Main Content */}
      <div className="w-full px-8 md:px-0" style={{ marginTop: "-5vh" }}>
        <div className="max-w-[480px] mx-auto">
          {/* Step Label */}
          <p
            className="text-[11px] font-light mb-6"
            style={{
              color: "#F0F0F0",
              opacity: 0.4,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            STEP 4 OF 4
          </p>

          {/* Headline */}
          <h1
            className="text-[48px] font-light leading-[1.2] mb-4"
            style={{ color: "#F0F0F0" }}
          >
            How will you
            <br />
            use trst?
          </h1>

          {/* Supporting Text */}
          <p
            className="text-[14px] font-normal mb-12"
            style={{ color: "#F0F0F0", opacity: 0.55 }}
          >
            This shapes your experience.
            <br />
            You can always change this later.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Selection Cards */}
            <div className="flex gap-4 mb-5">
              {/* Personal Card */}
              <motion.button
                type="button"
                onClick={() => setSelectedType("personal")}
                onMouseEnter={() => setHoveredType("personal")}
                onMouseLeave={() => setHoveredType(null)}
                className="relative flex-1 p-8 border transition-all duration-200"
                style={{
                  borderWidth: "1px",
                  borderRadius: "4px",
                  borderColor:
                    selectedType === "personal"
                      ? "#00C2FF"
                      : hoveredType === "personal"
                      ? "rgba(0, 194, 255, 0.4)"
                      : "rgba(240, 240, 240, 0.15)",
                  backgroundColor:
                    selectedType === "personal"
                      ? "rgba(0, 194, 255, 0.06)"
                      : hoveredType === "personal"
                      ? "rgba(0, 194, 255, 0.03)"
                      : "transparent",
                }}
              >
                {/* Selection Indicator Dot */}
                {selectedType === "personal" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 rounded-full"
                    style={{
                      width: "6px",
                      height: "6px",
                      backgroundColor: "#00C2FF",
                    }}
                  />
                )}

                <div className="text-left">
                  {/* Icon */}
                  <User
                    size={24}
                    strokeWidth={1.5}
                    className="mb-4"
                    style={{ color: "#F0F0F0", opacity: 0.7 }}
                  />

                  {/* Title */}
                  <h3
                    className="text-[20px] font-normal mb-4"
                    style={{ color: "#F0F0F0" }}
                  >
                    Personal
                  </h3>

                  {/* Divider */}
                  <div
                    className="w-full h-[1px] mb-4"
                    style={{ backgroundColor: "rgba(240, 240, 240, 0.1)" }}
                  />

                  {/* Description */}
                  <p
                    className="text-[13px] font-normal leading-[1.8] mb-6"
                    style={{ color: "#F0F0F0", opacity: 0.55 }}
                  >
                    For individuals protecting
                    <br />
                    their own files, recordings,
                    <br />
                    and personal evidence.
                  </p>

                  {/* Label */}
                  <p
                    className="text-[11px] font-light"
                    style={{ color: "#F0F0F0", opacity: 0.4 }}
                  >
                    Journalists · Lawyers · Creators
                  </p>
                </div>
              </motion.button>

              {/* Organisation Card */}
              <motion.button
                type="button"
                onClick={() => setSelectedType("organisation")}
                onMouseEnter={() => setHoveredType("organisation")}
                onMouseLeave={() => setHoveredType(null)}
                className="relative flex-1 p-8 border transition-all duration-200"
                style={{
                  borderWidth: "1px",
                  borderRadius: "4px",
                  borderColor:
                    selectedType === "organisation"
                      ? "#00C2FF"
                      : hoveredType === "organisation"
                      ? "rgba(0, 194, 255, 0.4)"
                      : "rgba(240, 240, 240, 0.15)",
                  backgroundColor:
                    selectedType === "organisation"
                      ? "rgba(0, 194, 255, 0.06)"
                      : hoveredType === "organisation"
                      ? "rgba(0, 194, 255, 0.03)"
                      : "transparent",
                }}
              >
                {/* Selection Indicator Dot */}
                {selectedType === "organisation" && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 rounded-full"
                    style={{
                      width: "6px",
                      height: "6px",
                      backgroundColor: "#00C2FF",
                    }}
                  />
                )}

                <div className="text-left">
                  {/* Icon */}
                  <Users
                    size={24}
                    strokeWidth={1.5}
                    className="mb-4"
                    style={{ color: "#F0F0F0", opacity: 0.7 }}
                  />

                  {/* Title */}
                  <h3
                    className="text-[20px] font-normal mb-4"
                    style={{ color: "#F0F0F0" }}
                  >
                    Organisation
                  </h3>

                  {/* Divider */}
                  <div
                    className="w-full h-[1px] mb-4"
                    style={{ backgroundColor: "rgba(240, 240, 240, 0.1)" }}
                  />

                  {/* Description */}
                  <p
                    className="text-[13px] font-normal leading-[1.8] mb-6"
                    style={{ color: "#F0F0F0", opacity: 0.55 }}
                  >
                    For teams that need shared,
                    <br />
                    verified evidence with access
                    <br />
                    control and audit trails.
                  </p>

                  {/* Label */}
                  <p
                    className="text-[11px] font-light"
                    style={{ color: "#F0F0F0", opacity: 0.4 }}
                  >
                    Legal · Media · Government · Enterprise
                  </p>
                </div>
              </motion.button>
            </div>

            {/* Reassurance Text */}
            <p
              className="text-[13px] font-normal text-center mb-8"
              style={{ color: "#F0F0F0", opacity: 0.4 }}
            >
              Not sure? Start Personal —<br />
              upgrading to Organisation takes one step.
            </p>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={!selectedType || isLoading}
              className="relative w-full h-12 border text-[14px] font-medium overflow-hidden transition-all duration-300"
              style={{
                borderColor:
                  selectedType && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                color:
                  selectedType && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                borderWidth: "1px",
                borderRadius: "2px",
                letterSpacing: "0.05em",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                if (selectedType && !isLoading) {
                  e.currentTarget.style.backgroundColor = "rgba(0, 194, 255, 0.08)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              {isLoading ? (
                <motion.div
                  className="absolute top-1/2 left-0 h-[1px]"
                  style={{ backgroundColor: "#00C2FF" }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              ) : (
                getButtonText()
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}