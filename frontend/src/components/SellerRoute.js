import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../services/auth";

export default function SellerRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  if (getRole() !== "SELLER") {
    return <Navigate to="/" replace />;
  }

  return children;
}
