import { isAuthenticated } from "./api-auth";
const API = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

export async function createContact(contact) {
  const { token } = isAuthenticated();
  const res = await fetch(`${API}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(contact)
  });
  return res.json();
}

export async function listContacts() {
  const res = await fetch(`${API}/contacts`);
  return res.json();
}

export async function removeContact(contactId) {
  const { token } = isAuthenticated();
  const res = await fetch(`${API}/contacts/${contactId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
}