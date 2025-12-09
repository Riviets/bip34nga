import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/login");
      return;
    }

    setIsAuthorized(true);
  }, []);

  if (isAuthorized === null) return null;

  return children;
};

export default ProtectedRoute;
