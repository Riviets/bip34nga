import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { authService } from "../services/api/authService";
import { setAuthToken } from "../services/api/api";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setAuthToken(token);
        await authService.getMe();
        setIsAuthorized(true);
      } catch {
        authService.logout();
        navigate("/login");
      }
    };

    verifyToken();
  }, [navigate]);

  if (isAuthorized === null) return null;

  return children;
};

export default ProtectedRoute;
