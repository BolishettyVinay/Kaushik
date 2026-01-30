import React, { useState } from "react";

const Contact = () => {
  const sect = { padding: "56px 6%", textAlign: "center" };
  const form = { display: "flex", flexDirection: "column", gap: 12, maxWidth: 540, margin: "18px auto 0" };
  const input = {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid rgba(15,23,42,0.06)",
    fontSize: 14,
    outline: "none",
  };
  const textarea = { ...input, minHeight: 120, resize: "vertical" };
  const submit = {
    padding: "12px 18px",
    borderRadius: 10,
    background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
    color: "white",
    border: "none",
    fontWeight: 800,
    cursor: "pointer",
    marginTop: 6,
  };

  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      alert("Thanks — message captured (demo).");
    }, 900);
  };

  return (
    <section style={sect}>
      <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Contact Us</h2>
      <p style={{ color: "#64748b", marginTop: 8 }}>Start a conversation about your idea or request a demo.</p>

      <form onSubmit={handleSubmit} style={form}>
        <input required placeholder="Your name" style={input} />
        <input required type="email" placeholder="Email address" style={input} />
        <textarea placeholder="Tell us about your project" style={textarea} />
        <button type="submit" style={{ ...submit, opacity: sending ? 0.8 : 1 }}>
          {sending ? "Sending…" : "Send Message"}
        </button>
      </form>
    </section>
  );
};

export default Contact;
