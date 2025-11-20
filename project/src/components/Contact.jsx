// src/components/Contact.jsx
import React, { useState, useEffect } from "react";
import { createContact, listContacts } from "../../lib/api-contact";
import { isAuthenticated } from "../../lib/api-auth";

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "", success: "", error: "" });
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    const data = await listContacts();
    if (!data.error) setContacts(data);
  }

  const handleChange = name => e => setValues({ ...values, [name]: e.target.value, error: "" });
  const submit = async e => {
    e.preventDefault();
    const res = await createContact({ name: values.name, email: values.email, message: values.message });
    if (res.error) setValues({ ...values, error: res.error });
    else {
      setValues({ name: "", email: "", message: "", success: "Gửi liên hệ thành công" });
      loadContacts();
    }
  };

  return (
    <div>
      <h2>Contact</h2>
      {values.error && <div style={{color:'red'}}>{values.error}</div>}
      {values.success && <div style={{color:'green'}}>{values.success}</div>}
      <form onSubmit={submit}>
        <input placeholder="Name" value={values.name} onChange={handleChange("name")} />
        <input placeholder="Email" value={values.email} onChange={handleChange("email")} />
        <textarea placeholder="Message" value={values.message} onChange={handleChange("message")} />
        <button type="submit">Send</button>
      </form>

      <h3>All Contacts</h3>
      <ul>
        {contacts.map(c => <li key={c._id}>{c.name} — {c.email} — {c.message}</li>)}
      </ul>
    </div>
  );
}