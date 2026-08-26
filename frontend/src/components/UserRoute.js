import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../services/auth";

export default function UserRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  if (getRole() !== "USER") {
    return <Navigate to="/seller" replace />;
  }

  return children;
}
