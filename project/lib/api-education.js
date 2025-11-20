export async function createEducation(data) {
  const { token } = isAuthenticated();
  return fetch(`${API}/educations`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  }).then(r => r.json());
}
export async function listEducations() { return fetch(`${API}/educations`).then(r => r.json()); }
export async function updateEducation(id, data) {
  const { token } = isAuthenticated();
  return fetch(`${API}/educations/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  }).then(r => r.json());
}
export async function removeEducation(id) {
  const { token } = isAuthenticated();
  return fetch(`${API}/educations/${id}`, { method: "DELETE", headers: { Authorization:`Bearer ${token}` } }).then(r=>r.json());
}