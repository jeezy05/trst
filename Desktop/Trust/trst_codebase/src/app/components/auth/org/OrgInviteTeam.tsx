import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, User, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router";
import logoLight from "../../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

interface TeamMember {
  id: string;
  email: string;
  role: "Member" | "Manager";
}

export function OrgInviteTeam() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orgName } = location.state || {};

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleAddMember = () => {
    if (!email.trim()) return;

    if (!isValidEmail(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    // Check for duplicate email
    const emailLower = email.trim().toLowerCase();
    const isDuplicate = members.some(m => m.email.toLowerCase() === emailLower);
    
    if (isDuplicate) {
      setEmailError("This email has already been added.");
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      email: email.trim(),
      role: "Member",
    };

    setMembers([...members, newMember]);
    setEmail("");
    setEmailError("");
  };

  const handleRemoveMember = (id: string) => {
    setMembers(members.filter((m) => m.id !== id));
  };

  const handleChangeRole = (id: string, role: "Member" | "Manager") => {
    setMembers(members.map((m) => (m.id === id ? { ...m, role } : m)));
    setEditingRole(null);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    navigate("/auth/org/security", { state: { orgName, members } });
  };

  const handleSkip = () => {
    navigate("/auth/org/security", { state: { orgName, members: [] } });
  };

  const managerCount = members.filter((m) => m.role === "Manager").length;
  const memberCount = members.filter((m) => m.role === "Member").length;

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
          STEP 2 OF 5
        </p>

        {/* Headline */}
        <h1
          className="text-[40px] font-light leading-[1.2] mb-4"
          style={{ color: "#F0F0F0" }}
        >
          Who's on
          <br />
          your team?
        </h1>

        <p
          className="text-[14px] font-normal mb-10"
          style={{ color: "#F0F0F0", opacity: 0.55 }}
        >
          Invite members by email. They'll receive a secure setup link.
        </p>

        {/* Email Input Row */}
        <div className="mb-8">
          <label
            className="block text-[10px] font-light mb-2"
            style={{
              color: "#F0F0F0",
              opacity: 0.35,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            EMAIL ADDRESS
          </label>
          <div className="flex items-end gap-0">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                onKeyPress={(e) => {
                  if (e.key === "Enter") handleAddMember();
                }}
                placeholder="colleague@organisation.com"
                className="w-full bg-transparent border-0 border-b pb-3 text-[14px] font-normal outline-none transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  borderBottomWidth: "1px",
                  borderBottomColor: emailError
                    ? "#FF4444"
                    : "rgba(240, 240, 240, 0.25)",
                  caretColor: "#00C2FF",
                }}
              />
            </div>
            <div
              className="w-[1px] h-8 mx-4"
              style={{ backgroundColor: "#F0F0F0", opacity: 0.1 }}
            />
            <button
              onClick={handleAddMember}
              disabled={!email.trim()}
              className="text-[13px] font-medium transition-opacity duration-200"
              style={{
                color: "#00C2FF",
                opacity: email.trim() && isValidEmail(email) ? 1 : 0.25,
                width: "80px",
                textAlign: "right",
                paddingBottom: "12px",
              }}
            >
              Add
            </button>
          </div>
          {emailError && (
            <motion.p
              className="text-[11px] font-light mt-2"
              style={{ color: "#FF4444" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {emailError}
            </motion.p>
          )}
        </div>

        {/* Members List */}
        <div className="mb-6">
          <AnimatePresence>
            {members.map((member) => (
              <motion.div
                key={member.id}
                className="flex items-center justify-between py-4 border-b"
                style={{ borderBottomColor: "rgba(240, 240, 240, 0.06)" }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div className="flex items-center gap-3 flex-1">
                  <User
                    size={20}
                    strokeWidth={1.5}
                    style={{ color: "#F0F0F0", opacity: 0.4 }}
                  />
                  <div className="flex-1">
                    <p
                      className="text-[14px] font-normal mb-1"
                      style={{ color: "#F0F0F0", opacity: 0.8 }}
                    >
                      {member.email}
                    </p>
                    <div className="relative">
                      <button
                        onClick={() => setEditingRole(editingRole === member.id ? null : member.id)}
                        className="text-[11px] font-normal px-2 py-1 border transition-all duration-200"
                        style={{
                          color: "#F0F0F0",
                          borderColor: "rgba(240, 240, 240, 0.2)",
                          borderRadius: "2px",
                          opacity: 0.7,
                        }}
                      >
                        {member.role}
                      </button>
                      {editingRole === member.id && (
                        <motion.div
                          className="absolute top-8 left-0 z-10 flex gap-2"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <button
                            onClick={() => handleChangeRole(member.id, "Member")}
                            className="text-[11px] font-normal px-3 py-1.5 border transition-all duration-200"
                            style={{
                              color: "#F0F0F0",
                              backgroundColor: "#0D1535",
                              borderColor:
                                member.role === "Member" ? "#00C2FF" : "rgba(240, 240, 240, 0.2)",
                              borderLeftWidth: member.role === "Member" ? "2px" : "1px",
                              borderRadius: "2px",
                            }}
                          >
                            Member
                          </button>
                          <button
                            onClick={() => handleChangeRole(member.id, "Manager")}
                            className="text-[11px] font-normal px-3 py-1.5 border transition-all duration-200"
                            style={{
                              color: "#F0F0F0",
                              backgroundColor: "#0D1535",
                              borderColor:
                                member.role === "Manager" ? "#00C2FF" : "rgba(240, 240, 240, 0.2)",
                              borderLeftWidth: member.role === "Manager" ? "2px" : "1px",
                              borderRadius: "2px",
                            }}
                          >
                            Manager
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveMember(member.id)}
                  className="transition-opacity duration-200"
                  style={{ color: "#F0F0F0", opacity: 0.3 }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.3")}
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Member Count & Skip */}
        <div className="flex items-center justify-between mb-8">
          <p
            className="text-[12px] font-light"
            style={{ color: "#F0F0F0", opacity: 0.35 }}
          >
            {members.length > 0
              ? `${members.length} member${members.length !== 1 ? "s" : ""} to be invited`
              : "You can skip this and invite members after setup."}
          </p>
          {members.length === 0 && (
            <button
              onClick={handleSkip}
              className="text-[12px] font-light transition-opacity duration-200"
              style={{ color: "#F0F0F0", opacity: 0.3 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.3")}
            >
              Skip for now →
            </button>
          )}
        </div>

        {/* CTA Button */}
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
              {members.length > 0 ? `Continue · ${members.length} to invite` : "Continue"}
            </span>
          )}
        </button>
      </div>
    </motion.div>
  );
}