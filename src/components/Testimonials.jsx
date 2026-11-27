import React, { useState } from "react";

const Testimonials = () => {
  const container = { padding: "56px 6%", textAlign: "center" };

  const grid = {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 26,
  };

  const baseCard = {
    width: 280,
    minHeight: 200,
    borderRadius: 12,
    background: "linear-gradient(180deg, rgba(255,255,255,0.98), white)",
    boxShadow: "0 14px 40px rgba(2,6,23,0.06)",
    padding: 20,
    boxSizing: "border-box",
    textAlign: "left",
    transition: "transform 200ms ease, box-shadow 200ms ease",
  };

  const [hoverIdx, setHoverIdx] = useState(null);

  const items = [
    {
      name: "Rahul Mehta",
      company: "TechNova Solutions",
      review:
        "Their product engineering team transformed our outdated system into a scalable cloud platform. Exceptional quality and delivery speed.",
      rating: 5,
    },
    {
      name: "Ananya Sharma",
      company: "FinEdge Pvt Ltd",
      review:
        "The AI automation workflows saved us 40% operational cost. Highly skilled team with deep technical expertise.",
      rating: 5,
    },
    {
      name: "David Roy",
      company: "CloudSphere",
      review:
        "Professional DevOps execution and seamless cloud migration. Security and performance were top-notch.",
      rating: 4,
    },
  ];

  return (
    <section style={container}>
      <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
        What Our Clients Say
      </h2>
      <p style={{ color: "#64748b", marginTop: 8 }}>
        Trusted by businesses worldwide.
      </p>

      <div style={grid}>
        {items.map((it, idx) => {
          const isHover = hoverIdx === idx;

          const cardStyle = {
            ...baseCard,
            transform: isHover
              ? "translateY(-8px) scale(1.02)"
              : "translateY(0px)",
            boxShadow: isHover
              ? "0 20px 60px rgba(2,6,23,0.12)"
              : baseCard.boxShadow,
            border: "1px solid rgba(15,23,42,0.03)",
            cursor: "default",
          };

          return (
            <div
              key={idx}
              style={cardStyle}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              <div style={{ fontSize: 14, color: "#f59e0b", marginBottom: 8 }}>
                {"★".repeat(it.rating)}
              </div>

              <div
                style={{
                  fontSize: 14,
                  color: "#475569",
                  marginBottom: 16,
                  lineHeight: 1.5,
                }}
              >
                "{it.review}"
              </div>

              <div style={{ fontWeight: 800, fontSize: 16 }}>
                {it.name}
              </div>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>
                {it.company}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Testimonials;

