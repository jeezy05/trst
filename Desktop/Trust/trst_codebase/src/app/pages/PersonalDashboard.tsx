import { useEffect } from "react";
import { useNavigate } from "react-router";

export function PersonalDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to vault
    navigate("/vault", { replace: true });
  }, [navigate]);

  return null;
}