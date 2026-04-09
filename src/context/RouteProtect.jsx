import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router-dom";

export function AdminRoute({ children }) {
  const { user, isAdmin } = useContext(AuthContext);

  // لما يكون user === undefined، معناها البيانات لسه بتتحمل → متعملش redirect
  if (user === undefined) return null;

  if (!user) return <Navigate to="/signin" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return children;
}