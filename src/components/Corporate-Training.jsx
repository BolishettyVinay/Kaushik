import React, { useState } from "react";

const CorporateTraining = () => {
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
      <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Corporate Training</h2>
        <p style={{ color: "#475569", marginTop: 12, fontSize: 15 }}>
          Flident is a forward-thinking technology firm blending design, engineering and ML to build resilient platforms.
          We partner with enterprises to reimagine workflows, automate decisioning and ship products that users love.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <div className="stats-card" style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>120+</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>Projects delivered</div>
          </div>

          <div className="stats-card" style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>50+</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>AI integrations</div>
          </div>

          <div className="stats-card" style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>24/7</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>Operational support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateTraining;
