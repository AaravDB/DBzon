import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../services/auth";

export default function HomeRedirect() {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  if (getRole() === "SELLER") {
    return <Navigate to="/seller" replace />;
  }

  return <Navigate to="/home" replace />;
}
