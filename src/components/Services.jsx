import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const container = { padding: "56px 6%", textAlign: "center" };
  const grid = {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 26,
  };
  const baseCard = {
    width: 260,
    minHeight: 160,
    borderRadius: 12,
    background: "linear-gradient(180deg, rgba(255,255,255,0.98), white)",
    boxShadow: "0 14px 40px rgba(2,6,23,0.06)",
    padding: 18,
    boxSizing: "border-box",
    textAlign: "left",
    transition: "transform 200ms ease, box-shadow 200ms ease",
    cursor: "pointer",
  };

  const [hoverIdx, setHoverIdx] = useState(null);
  const navigate = useNavigate();

  const items = [
    {
      title: "Product Engineering",
      desc: "Full-stack product development with cloud scale and robust QA.",
      route: "/services/product-engineering",
    },
    {
      title: "AI & Automation",
      desc: "Custom ML pipelines, embeddings, and automation for business workflows.",
      route: "/services/ai-automation",
    },
    {
      title: "Cloud & DevOps",
      desc: "Secure, cost-optimized cloud architecture and CI/CD engineering.",
      route: "/services/cloud-devops",
    },
    {
      title: "Corporate Training",
      desc: "Tailored training programs to upskill your workforce and drive innovation.",
      route: "/services/corporate-training",
    },
  ];

  return (
    <section style={container}>
      <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Our Services</h2>
      <p style={{ color: "#64748b", marginTop: 8 }}>End-to-end engineering, delivered with a design-first approach.</p>

      <div style={grid}>
        {items.map((it, idx) => {
          const isHover = hoverIdx === idx;
          const cardStyle = {
            ...baseCard,
            transform: isHover ? "translateY(-8px) scale(1.02)" : "translateY(0px)",
            boxShadow: isHover ? "0 20px 60px rgba(2,6,23,0.12)" : baseCard.boxShadow,
            border: "1px solid rgba(15,23,42,0.03)",
          };
          const badge = {
            display: "inline-block",
            padding: "6px 10px",
            borderRadius: 8,
            background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
            color: "white",
            fontWeight: 700,
            fontSize: 13,
          };

          return (
            <div
              key={idx}
              style={cardStyle}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              role="button"
              tabIndex={0}
              aria-label={it.title}
              onClick={() => navigate(it.route)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") navigate(it.route);
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={badge}>{idx === 0 ? "Pro" : idx === 1 ? "AI" : idx === 2 ? "Cloud" : "Training"}</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>
                  {idx === 0 ? "Trusted" : idx === 1 ? "Advanced" : idx === 2 ? "Secure" : "Expert"}
                </div>
              </div>

              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{it.title}</div>
              <div style={{ color: "#475569", fontSize: 14 }}>{it.desc}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
