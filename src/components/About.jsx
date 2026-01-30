import React from "react";

const About = () => {
  const sect = { padding: "48px 6%", background: "linear-gradient(180deg, rgba(124,58,237,0.03), transparent)" };

  return (
    <section style={sect}>
      <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>About Flident</h2>
        <p style={{ color: "#475569", marginTop: 12, fontSize: 15 }}>
          Flident is a forward-thinking technology firm blending design, engineering and ML to build resilient platforms.
          We partner with enterprises to reimagine workflows, automate decisioning and ship products that users love.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
          <div style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>120+</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>Projects delivered</div>
          </div>

          <div style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>50+</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>AI integrations</div>
          </div>

          <div style={{ padding: 14, borderRadius: 10, background: "white", boxShadow: "0 10px 30px rgba(2,6,23,0.06)" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>24/7</div>
            <div style={{ color: "#64748b", fontSize: 13 }}>Operational support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
