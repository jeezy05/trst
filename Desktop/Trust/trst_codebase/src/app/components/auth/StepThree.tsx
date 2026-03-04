import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import logoLight from "../../../assets/440687b2633ada54be879b3f3a4b832a549ed0ed.png";

interface StepThreeProps {
  onBack: () => void;
  onComplete: (name: string, age: number) => void;
}

export function StepThree({ onBack, onComplete }: StepThreeProps) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [nameFocused, setNameFocused] = useState(false);
  const [ageFocused, setAgeFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const ageNum = parseInt(age);
  const ageError = age && (ageNum < 13 || ageNum > 100);
  const isValid = name.length > 0 && age.length > 0 && !ageError;

  const getAgeErrorMessage = () => {
    if (!age) return "";
    if (ageNum < 13) return "trst requires users to be 13 or older.";
    if (ageNum > 100) return "Please enter a valid age.";
    return "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValid || isLoading) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onComplete(name, ageNum);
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
        <div className="max-w-[400px] mx-auto">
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
            STEP 3 OF 4
          </p>

          {/* Headline */}
          <h1
            className="text-[48px] font-light leading-[1.2] mb-4"
            style={{ color: "#F0F0F0" }}
          >
            Let's know
            <br />
            who you are.
          </h1>

          {/* Supporting Text */}
          <p
            className="text-[14px] font-normal mb-12"
            style={{ color: "#F0F0F0", opacity: 0.55 }}
          >
            Just the basics. Nothing unnecessary.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Full Name Input */}
            <div className="relative mb-10">
              <motion.label
                className="block text-[10px] font-light mb-2"
                style={{
                  color: nameFocused ? "#00C2FF" : "#F0F0F0",
                  opacity: nameFocused ? 1 : name ? 0.5 : 0.35,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
                animate={nameFocused || name ? { y: 0 } : { y: 0 }}
                transition={{ duration: 0.2 }}
              >
                Full Name
              </motion.label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setNameFocused(true)}
                onBlur={() => setNameFocused(false)}
                placeholder="your full name"
                disabled={isLoading}
                className="w-full bg-transparent border-0 border-b pb-3 text-[18px] font-normal outline-none transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  borderBottomWidth: "1px",
                  borderBottomColor: nameFocused
                    ? "#00C2FF"
                    : "rgba(240, 240, 240, 0.25)",
                  caretColor: "#00C2FF",
                }}
              />
              <style>{`
                input::placeholder {
                  color: #F0F0F0;
                  opacity: ${nameFocused ? 0 : 0.3};
                  transition: opacity 0.1s;
                  font-weight: 400;
                }
              `}</style>
            </div>

            {/* Age Input */}
            <div className="relative mb-2">
              <motion.label
                className="block text-[10px] font-light mb-2"
                style={{
                  color: ageFocused ? "#00C2FF" : ageError ? "#FF4444" : "#F0F0F0",
                  opacity: ageFocused ? 1 : age ? 0.5 : 0.35,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
                animate={ageFocused || age ? { y: 0 } : { y: 0 }}
                transition={{ duration: 0.2 }}
              >
                Age
              </motion.label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={3}
                value={age}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "" || /^\d+$/.test(val)) {
                    setAge(val);
                  }
                }}
                onFocus={() => setAgeFocused(true)}
                onBlur={() => setAgeFocused(false)}
                placeholder="your age"
                disabled={isLoading}
                className="w-full bg-transparent border-0 border-b pb-3 text-[18px] font-normal outline-none transition-all duration-300"
                style={{
                  color: "#F0F0F0",
                  borderBottomWidth: "1px",
                  borderBottomColor: ageError
                    ? "#FF4444"
                    : ageFocused
                    ? "#00C2FF"
                    : "rgba(240, 240, 240, 0.25)",
                  caretColor: "#00C2FF",
                }}
              />
            </div>

            {/* Age Error Message */}
            {ageError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[11px] font-normal mb-2"
                style={{ color: "#FF4444" }}
              >
                {getAgeErrorMessage()}
              </motion.p>
            )}

            {/* Privacy Note */}
            <p
              className="text-[11px] font-normal text-right mb-12"
              style={{ color: "#F0F0F0", opacity: 0.25 }}
            >
              Used only for account verification.
            </p>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={!isValid || isLoading}
              className="relative w-full h-12 border text-[14px] font-medium overflow-hidden transition-all duration-300"
              style={{
                borderColor:
                  isValid && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                color: isValid && !isLoading ? "#00C2FF" : "rgba(0, 194, 255, 0.2)",
                borderWidth: "1px",
                borderRadius: "2px",
                letterSpacing: "0.05em",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e) => {
                if (isValid && !isLoading) {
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
                "Continue"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}