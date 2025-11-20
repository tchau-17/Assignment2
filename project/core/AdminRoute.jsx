import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../lib/api-auth";

export default function AdminRoute({ children }) {
  const auth = isAuthenticated();
  if (!auth) return <Navigate to="/signin" />;
  return auth.user.role === "admin" ? children : <Navigate to="/" />;
}
