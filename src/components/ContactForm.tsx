"use client";
import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="tool-box" role="status">
        <h2>Note saved in this browser only</h2>
        <p>This form does not send email yet — nothing was delivered to us. Please reach us through our Pinterest profile for editorial corrections.</p>
        <button type="button" className="btn-secondary" onClick={() => { setSubmitted(false); setName(""); setEmail(""); setMessage(""); }}>
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tool-box" style={{ display: "grid", gap: "14px" }}>
      <label>
        Your Name
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: "44px", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <label>
        Email Address
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", minHeight: "44px", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <label>
        Message
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ display: "block", width: "100%", padding: "10px", marginTop: "4px", border: "1px solid var(--line)", background: "var(--bg)", color: "var(--ink)" }}
        />
      </label>
      <p style={{ fontSize: "0.88rem", color: "var(--muted)", margin: 0 }}>Note: this form does not send email yet. For corrections, message us on Pinterest ({`@thepennyplan`}).</p>
      <button type="submit" className="btn-primary">Save Note in Browser</button>
    </form>
  );
}
