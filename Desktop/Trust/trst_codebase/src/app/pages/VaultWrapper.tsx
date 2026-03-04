import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { Vault, Seal } from "./Vault";

export function VaultWrapper() {
  const location = useLocation();
  const [seals, setSeals] = useState<Seal[]>([]);

  useEffect(() => {
    // Check if a new seal was added
    if (location.state?.newSeal) {
      const newSeal = location.state.newSeal as Seal;
      setSeals((prev) => [newSeal, ...prev]);
      
      // Clear the isNew flag after animation
      setTimeout(() => {
        setSeals((prev) =>
          prev.map((seal) =>
            seal.id === newSeal.id ? { ...seal, isNew: false } : seal
          )
        );
      }, 2000);

      // Clear location state
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return <Vault seals={seals} />;
}
