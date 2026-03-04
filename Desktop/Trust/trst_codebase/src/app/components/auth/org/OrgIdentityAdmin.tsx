import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ChevronRight, Upload, X } from "lucide-react";
import { useNavigate } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

interface SelectorOption {
  label: string;
  value: string;
}

const industries: SelectorOption[] = [
  { label: "Legal & Compliance", value: "legal" },
  { label: "Media & Journalism", value: "media" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Government & Public Sector", value: "government" },
  { label: "Finance & Banking", value: "finance" },
  { label: "Technology", value: "technology" },
  { label: "Education", value: "education" },
  { label: "Other", value: "other" },
];

const teamSizes: SelectorOption[] = [
  { label: "1 – 10 members", value: "1-10" },
  { label: "11 – 50 members", value: "11-50" },
  { label: "51 – 200 members", value: "51-200" },
  { label: "200+ members", value: "200+" },
];

const countries: SelectorOption[] = [
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
  { label: "India", value: "in" },
  { label: "Singapore", value: "sg" },
  { label: "United Arab Emirates", value: "ae" },
  { label: "Other", value: "other" },
];

export function OrgIdentityAdmin() {
  const navigate = useNavigate();
  
  const [orgName, setOrgName] = useState("");
  const [industry, setIndustry] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [logoFile, setLogoFile] = useState<{ name: string } | null>(null);
  
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [authorityConfirmed, setAuthorityConfirmed] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [activeSheet, setActiveSheet] = useState<string | null>(null);
  const [countrySearch, setCountrySearch] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const isValid =
    orgName.trim() &&
    industry &&
    teamSize &&
    jurisdiction &&
    jobTitle.trim() &&
    department.trim() &&
    authorityConfirmed;

  const handleSelectOption = (field: string, value: string, label: string) => {
    if (field === "industry") setIndustry(label);
    if (field === "teamSize") setTeamSize(label);
    if (field === "jurisdiction") setJurisdiction(label);
    setActiveSheet(null);
    setCountrySearch("");
  };

  const handleLogoUpload = () => {
    // Simulate file selection
    setLogoFile({ name: "company-logo.png" });
  };

  const handleSubmit = async () => {
    if (!isValid || isLoading) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    navigate("/auth/org/invite", {
      state: { orgName, industry, teamSize, jurisdiction, jobTitle, department },
    });
  };

  const filteredCountries = countries.filter((country) =>
    country.label.toLowerCase().includes(countrySearch.toLowerCase())
  );

  return (
    <motion.div
      className="relative w-full min-h-screen overflow-y-auto"
      style={{ backgroundColor: "#0A0F2C" }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="px-6 py-12 max-w-[480px] mx-auto">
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
          STEP 1 OF 5
        </p>

        {/* SECTION A - Organisation Identity */}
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
            ORGANISATION
          </p>
          <div
            className="w-full h-[1px] mb-6"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />

          {/* Org Name */}
          <div className="mb-9">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: focusedField === "orgName" ? "#00C2FF" : "#F0F0F0",
                opacity: focusedField === "orgName" ? 1 : orgName ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              ORG NAME
            </label>
            <input
              type="text"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              onFocus={() => setFocusedField("orgName")}
              onBlur={() => setFocusedField(null)}
              placeholder="your organisation's name"
              className="w-full bg-transparent border-0 border-b pb-3 text-[16px] font-normal outline-none transition-all duration-300"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor:
                  focusedField === "orgName" ? "#00C2FF" : "rgba(240, 240, 240, 0.25)",
                caretColor: "#00C2FF",
              }}
            />
          </div>

          {/* Industry Selector */}
          <div className="mb-9">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: "#F0F0F0",
                opacity: industry ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              INDUSTRY
            </label>
            <button
              onClick={() => setActiveSheet("industry")}
              className="w-full flex items-center justify-between border-0 border-b pb-3 text-left transition-all duration-300"
              style={{
                borderBottomWidth: "1px",
                borderBottomColor: "rgba(240, 240, 240, 0.25)",
              }}
            >
              <span
                className="text-[16px] font-normal"
                style={{
                  color: "#F0F0F0",
                  opacity: industry ? 1 : 0.4,
                }}
              >
                {industry || "select industry"}
              </span>
              <ChevronRight
                size={14}
                strokeWidth={1.5}
                style={{ color: "#F0F0F0", opacity: 0.4 }}
              />
            </button>
          </div>

          {/* Team Size Selector */}
          <div className="mb-9">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: "#F0F0F0",
                opacity: teamSize ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              TEAM SIZE
            </label>
            <button
              onClick={() => setActiveSheet("teamSize")}
              className="w-full flex items-center justify-between border-0 border-b pb-3 text-left transition-all duration-300"
              style={{
                borderBottomWidth: "1px",
                borderBottomColor: "rgba(240, 240, 240, 0.25)",
              }}
            >
              <span
                className="text-[16px] font-normal"
                style={{
                  color: "#F0F0F0",
                  opacity: teamSize ? 1 : 0.4,
                }}
              >
                {teamSize || "select team size"}
              </span>
              <ChevronRight
                size={14}
                strokeWidth={1.5}
                style={{ color: "#F0F0F0", opacity: 0.4 }}
              />
            </button>
          </div>

          {/* Jurisdiction Selector */}
          <div className="mb-9">
            <div className="flex items-center justify-between mb-2">
              <label
                className="text-[10px] font-light"
                style={{
                  color: "#F0F0F0",
                  opacity: jurisdiction ? 0.5 : 0.35,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                JURISDICTION
              </label>
              <span
                className="text-[10px] font-light"
                style={{ color: "#F0F0F0", opacity: 0.3 }}
              >
                Affects legal metadata on Seals
              </span>
            </div>
            <button
              onClick={() => setActiveSheet("jurisdiction")}
              className="w-full flex items-center justify-between border-0 border-b pb-3 text-left transition-all duration-300"
              style={{
                borderBottomWidth: "1px",
                borderBottomColor: "rgba(240, 240, 240, 0.25)",
              }}
            >
              <span
                className="text-[16px] font-normal"
                style={{
                  color: "#F0F0F0",
                  opacity: jurisdiction ? 1 : 0.4,
                }}
              >
                {jurisdiction || "select country"}
              </span>
              <ChevronRight
                size={14}
                strokeWidth={1.5}
                style={{ color: "#F0F0F0", opacity: 0.4 }}
              />
            </button>
          </div>

          {/* Logo Upload */}
          <div className="mb-0">
            <div className="flex items-center gap-2 mb-2">
              <label
                className="text-[10px] font-light"
                style={{
                  color: "#F0F0F0",
                  opacity: 0.35,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                ORG LOGO
              </label>
              <span
                className="text-[10px] font-light"
                style={{ color: "#00C2FF", opacity: 0.5 }}
              >
                OPTIONAL
              </span>
            </div>
            <button
              onClick={handleLogoUpload}
              className="w-full h-20 flex items-center justify-center gap-3 transition-all duration-300"
              style={{
                border: logoFile ? "1px solid #00C2FF" : "1px dashed rgba(240, 240, 240, 0.15)",
                borderRadius: "4px",
              }}
            >
              {logoFile ? (
                <div className="flex items-center justify-between w-full px-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 bg-gray-700"
                      style={{ borderRadius: "4px" }}
                    />
                    <span
                      className="text-[13px] font-normal"
                      style={{ color: "#F0F0F0", opacity: 0.7 }}
                    >
                      {logoFile.name}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLogoFile(null);
                    }}
                    style={{ color: "#F0F0F0", opacity: 0.5 }}
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <>
                  <Upload size={20} strokeWidth={1.5} style={{ color: "#F0F0F0", opacity: 0.4 }} />
                  <span
                    className="text-[13px] font-normal"
                    style={{ color: "#F0F0F0", opacity: 0.4 }}
                  >
                    Upload logo
                  </span>
                </>
              )}
            </button>
            <p
              className="text-[11px] font-light mt-2"
              style={{ color: "#F0F0F0", opacity: 0.25 }}
            >
              Appears on externally shared Seal links.
            </p>
          </div>
        </div>

        {/* SECTION B - Admin Profile */}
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
            YOUR ROLE
          </p>
          <div
            className="w-full h-[1px] mb-6"
            style={{ backgroundColor: "#F0F0F0", opacity: 0.08 }}
          />

          {/* Job Title */}
          <div className="mb-9">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: focusedField === "jobTitle" ? "#00C2FF" : "#F0F0F0",
                opacity: focusedField === "jobTitle" ? 1 : jobTitle ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              JOB TITLE
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              onFocus={() => setFocusedField("jobTitle")}
              onBlur={() => setFocusedField(null)}
              placeholder="e.g. Head of Legal, CTO, Compliance Officer"
              className="w-full bg-transparent border-0 border-b pb-3 text-[16px] font-normal outline-none transition-all duration-300"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor:
                  focusedField === "jobTitle" ? "#00C2FF" : "rgba(240, 240, 240, 0.25)",
                caretColor: "#00C2FF",
              }}
            />
          </div>

          {/* Department */}
          <div className="mb-10">
            <label
              className="block text-[10px] font-light mb-2"
              style={{
                color: focusedField === "department" ? "#00C2FF" : "#F0F0F0",
                opacity: focusedField === "department" ? 1 : department ? 0.5 : 0.35,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              DEPARTMENT
            </label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              onFocus={() => setFocusedField("department")}
              onBlur={() => setFocusedField(null)}
              placeholder="e.g. Legal, Engineering, Operations"
              className="w-full bg-transparent border-0 border-b pb-3 text-[16px] font-normal outline-none transition-all duration-300"
              style={{
                color: "#F0F0F0",
                borderBottomWidth: "1px",
                borderBottomColor:
                  focusedField === "department" ? "#00C2FF" : "rgba(240, 240, 240, 0.25)",
                caretColor: "#00C2FF",
              }}
            />
          </div>

          {/* Authority Toggle */}
          <div className="mb-3">
            <div className="flex items-start justify-between gap-4">
              <p
                className="text-[13px] font-normal flex-1"
                style={{ color: "#F0F0F0", opacity: 0.7, lineHeight: 1.6 }}
              >
                I confirm I am authorised to set up trst for this organisation.
              </p>
              <button
                onClick={() => setAuthorityConfirmed(!authorityConfirmed)}
                className="relative transition-all duration-200"
                style={{
                  width: "48px",
                  height: "26px",
                  borderRadius: "13px",
                  border: authorityConfirmed ? "none" : "1px solid rgba(240, 240, 240, 0.2)",
                  backgroundColor: authorityConfirmed ? "#00C2FF" : "transparent",
                }}
              >
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    backgroundColor: authorityConfirmed ? "#FFFFFF" : "rgba(240, 240, 240, 0.3)",
                  }}
                  animate={{
                    left: authorityConfirmed ? "26px" : "4px",
                  }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />
              </button>
            </div>
            <p
              className="text-[11px] font-light mt-3"
              style={{ color: "#F0F0F0", opacity: 0.25 }}
            >
              This is recorded in your organisation's audit trail.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSubmit}
          disabled={!isValid || isLoading}
          className="relative w-full overflow-hidden transition-all duration-300"
          style={{
            height: "48px",
            border: "1px solid #00C2FF",
            borderRadius: "2px",
            backgroundColor: "transparent",
            color: "#00C2FF",
            opacity: !isValid ? 0.2 : 1,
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

      {/* Bottom Sheets */}
      {activeSheet && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveSheet(null)}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }} />
          <motion.div
            className="absolute bottom-0 left-0 right-0 max-h-[70vh] overflow-y-auto"
            style={{ backgroundColor: "#0D1535", borderTopLeftRadius: "0", borderTopRightRadius: "0" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle Bar */}
            <div className="flex justify-center pt-4 pb-6">
              <div
                style={{
                  width: "40px",
                  height: "3px",
                  backgroundColor: "#F0F0F0",
                  opacity: 0.2,
                  borderRadius: "2px",
                }}
              />
            </div>

            {/* Search for Jurisdiction */}
            {activeSheet === "jurisdiction" && (
              <div className="px-6 pb-4">
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="search country..."
                  className="w-full bg-transparent border-0 border-b pb-3 text-[14px] font-normal outline-none"
                  style={{
                    color: "#F0F0F0",
                    borderBottomWidth: "1px",
                    borderBottomColor: "rgba(240, 240, 240, 0.25)",
                    caretColor: "#00C2FF",
                  }}
                />
              </div>
            )}

            {/* Options */}
            <div>
              {(activeSheet === "industry"
                ? industries
                : activeSheet === "teamSize"
                ? teamSizes
                : filteredCountries
              ).map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(activeSheet, option.value, option.label)}
                  className="w-full h-[52px] flex items-center px-6 border-b transition-opacity duration-200"
                  style={{
                    borderBottomColor: "rgba(240, 240, 240, 0.08)",
                    borderLeftWidth:
                      (activeSheet === "industry" && industry === option.label) ||
                      (activeSheet === "teamSize" && teamSize === option.label) ||
                      (activeSheet === "jurisdiction" && jurisdiction === option.label)
                        ? "2px"
                        : "0",
                    borderLeftColor: "#00C2FF",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
                >
                  <span
                    className="text-[15px] font-normal"
                    style={{
                      color: "#F0F0F0",
                      opacity:
                        (activeSheet === "industry" && industry === option.label) ||
                        (activeSheet === "teamSize" && teamSize === option.label) ||
                        (activeSheet === "jurisdiction" && jurisdiction === option.label)
                          ? 1
                          : 0.8,
                    }}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
