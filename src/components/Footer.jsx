import React from "react";

const Footer = () => {
  const foot = {
    padding: "22px 6%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    borderTop: "1px solid rgba(15,23,42,0.04)",
  };

  return (
    <footer style={foot}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 800,
          }}
        >
          F
        </div>
        <div>
          <div style={{ fontWeight: 800 }}>Flident</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>
            © {new Date().getFullYear()} Flident Technologies
          </div>
        </div>
      </div>

      <div style={{ color: "#64748b", fontSize: 13 }}>Built with care • Privacy • Terms</div>
    </footer>
  );
};

export default Footer;
