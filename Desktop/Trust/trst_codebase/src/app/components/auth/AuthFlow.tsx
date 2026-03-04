import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { StepOne } from "./StepOne";
import { StepTwo } from "./StepTwo";
import { StepThree } from "./StepThree";
import { StepFour, AccountType } from "./StepFour";
import { WelcomePersonal } from "./WelcomePersonal";
import { WelcomeOrganisation } from "./WelcomeOrganisation";

export type ContactType = "email" | "phone";

export function AuthFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [contactType, setContactType] = useState<ContactType>("email");
  const [contactValue, setContactValue] = useState("");
  const [userName, setUserName] = useState("");
  const [userAge, setUserAge] = useState(0);
  const [accountType, setAccountType] = useState<AccountType>(null);

  const handleStepOneComplete = (value: string, type: ContactType) => {
    setContactValue(value);
    setContactType(type);
    setStep(2);
  };

  const handleStepTwoComplete = () => {
    setStep(3);
  };

  const handleStepThreeComplete = (name: string, age: number) => {
    setUserName(name);
    setUserAge(age);
    setStep(4);
  };

  const handleStepFourComplete = (type: AccountType) => {
    setAccountType(type);
    setStep(5);
  };

  const handleWelcomeComplete = () => {
    // Navigate to dashboard based on account type
    if (accountType === "personal") {
      navigate("/dashboard/personal");
    } else {
      navigate("/dashboard/organisation");
    }
  };

  const getFirstName = () => {
    return userName.split(" ")[0];
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: "#0A0F2C", fontFamily: "Inter, sans-serif" }}
    >
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <StepOne onComplete={handleStepOneComplete} />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <StepTwo
              contactValue={contactValue}
              contactType={contactType}
              onBack={() => setStep(1)}
              onComplete={handleStepTwoComplete}
            />
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <StepThree
              onBack={() => setStep(2)}
              onComplete={handleStepThreeComplete}
            />
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <StepFour
              onBack={() => setStep(3)}
              onComplete={handleStepFourComplete}
            />
          </motion.div>
        )}

        {step === 5 && accountType === "personal" && (
          <motion.div
            key="step-5-personal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <WelcomePersonal
              firstName={getFirstName()}
              onComplete={handleWelcomeComplete}
            />
          </motion.div>
        )}

        {step === 5 && accountType === "organisation" && (
          <motion.div
            key="step-5-org"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <WelcomeOrganisation
              firstName={getFirstName()}
              onComplete={handleWelcomeComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}