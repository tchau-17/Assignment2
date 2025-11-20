// src/core/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../lib/api-auth";

export default function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/signin" />;
}