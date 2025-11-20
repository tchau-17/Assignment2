// src/lib/api-auth.js
const API = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
export async function signup(user) {
  const res = await fetch(`${API}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return res.json();
}

export async function signin(credentials) {
  const res = await fetch(`${API}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials)
  });
  return res.json();
}

export function authenticate(jwt, cb) {
  if (typeof window !== "undefined") {
    localStorage.setItem("jwt", JSON.stringify(jwt));
  }
  cb();
}

export function signout(cb) {
  if (typeof window !== "undefined") localStorage.removeItem("jwt");
  cb();
}

export function isAuthenticated() {
  if (typeof window == "undefined") return false;
  const jwt = localStorage.getItem("jwt");
  return jwt ? JSON.parse(jwt) : false;
}
