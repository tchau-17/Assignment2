// src/lib/api-project.js
import { isAuthenticated } from "./api-auth";
const API = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

export async function createProject(project) {
  const { token } = isAuthenticated();
  const res = await fetch(`${API}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(project)
  });
  return res.json();
}

export async function listProjects() {
  const res = await fetch(`${API}/projects`);
  return res.json();
}

export async function removeProject(projectId) {
  const { token } = isAuthenticated();
  const res = await fetch(`${API}/projects/${projectId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}
