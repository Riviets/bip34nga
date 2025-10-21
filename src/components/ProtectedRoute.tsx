import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    //TODO: add authorization logic
    if (true) {
      setIsAuthorized(true);
    }
  }, []);

  if (!isAuthorized) {
    navigate("/login");
    return null;
  } else {
    return children;
  }
};

export default ProtectedRoute;
