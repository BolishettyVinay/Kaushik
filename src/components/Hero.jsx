import React, { useEffect, useRef, useState } from "react";

const AnimatedHeading = ({ text, style = {} }) => {
  return (
    <h1
      aria-label={text}
      style={{
        margin: 0,
        lineHeight: 1.05,
        fontSize: 44,
        fontWeight: 800,
        color: "#071133",
        letterSpacing: "-0.5px",
        ...style,
      }}
    >
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          className="char"
          style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
        >
          {ch}
        </span>
      ))}
    </h1>
  );
};

const Hero = () => {
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const accentRef = useRef(null);
  const ctaRef = useRef(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const headingEl = headingRef.current;
    if (headingEl) {
      const chars = headingEl.querySelectorAll(".char");
      chars.forEach((ch, i) => {
        ch.animate(
          [
            { transform: "translateY(20px) scale(0.96)", opacity: 0 },
            { transform: "translateY(0px) scale(1)", opacity: 1 },
          ],
          { duration: 680, easing: "cubic-bezier(.2,.9,.2,1)", delay: i * 40 + 120 }
        );
      });
    }

    if (subRef.current) {
      subRef.current.animate(
        [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 600, easing: "ease-out", delay: 520 }
      );
    }

    if (accentRef.current) {
      accentRef.current.animate(
        [{ boxShadow: "0 0 0px rgba(124,58,237,0.0)" }, { boxShadow: "0 0 30px rgba(124,58,237,0.18)" }],
        { duration: 1600, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
      );
    }

    if (ctaRef.current) {
      ctaRef.current.animate(
        [{ transform: "scale(0.98)", opacity: 0.9 }, { transform: "scale(1)", opacity: 1 }],
        { duration: 600, easing: "cubic-bezier(.2,.9,.2,1)", delay: 700 }
      );
    }
  }, []);

  const section = {
    padding: "72px 6%",
    display: "flex",
    gap: 28,
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  };

  const left = { flex: "1 1 520px", minWidth: 300 };
  const right = {
    flex: "0 0 420px",
    minWidth: 260,
    height: 320,
    borderRadius: 18,
    background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
    boxShadow: "0 16px 60px rgba(2,6,23,0.06), inset 0 1px 0 rgba(255,255,255,0.02)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  };

  const heroText = {
    color: "#475569",
    marginTop: 12,
    fontSize: 16,
    maxWidth: 620,
  };

  const cta = {
    marginTop: 22,
    padding: "12px 22px",
    borderRadius: 10,
    background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
    color: "white",
    fontWeight: 800,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 12px 28px rgba(7,89,133,0.12)",
    letterSpacing: 0.3,
  };

  const accent = {
    position: "absolute",
    right: -40,
    top: -80,
    width: 260,
    height: 260,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at 30% 30%, rgba(6,182,212,0.18), rgba(124,58,237,0.10) 40%, transparent 60%)",
    transform: "rotate(15deg)",
    filter: "blur(12px)",
  };

  const cardInner = {
    width: "86%",
    height: "86%",
    borderRadius: 14,
    background: "linear-gradient(135deg, rgba(2,6,23,0.9), rgba(6,12,34,0.86))",
    color: "white",
    display: "flex",
    flexDirection: "column",
    padding: 22,
    boxSizing: "border-box",
    gap: 12,
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto",
  };

  const smallItem = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
  };

  const modalStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  };

  const modalContent = {
    background: "white",
    padding: 24,
    borderRadius: 12,
    maxWidth: 500,
    width: "90%",
    boxSizing: "border-box",
    textAlign: "center",
  };

  return (
    <section style={section}>
      <div style={left}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            ref={accentRef}
            style={{
              width: 10,
              height: 10,
              borderRadius: 6,
              background: "#7c3aed",
              boxShadow: "0 6px 18px rgba(124,58,237,0.18)",
            }}
          />
          <div style={{ fontSize: 13, fontWeight: 700, color: "#7c3aed" }}>
            Enterprise • SAP Solutions
          </div>
        </div>

        <div ref={headingRef} style={{ marginTop: 18 }}>
          <AnimatedHeading text="Digitalize Your Business with Enterprise — SAP" />
        </div>

        <p ref={subRef} style={heroText}>
          Empower your organization with SAP-powered digital transformation.
          Modernize operations, optimize efficiency, and unlock scalable,
          intelligent enterprise workflows backed by AI-driven engineering.
        </p>

        <button ref={ctaRef} style={cta} onClick={() => setShowModal(true)}>
          Explore SAP Solutions
        </button>
      </div>

      <div style={right}>
        <div style={accent} />
        <div style={cardInner}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: "linear-gradient(135deg,#06b6d4,#7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                }}
              >
                F
              </div>
              <div style={{ fontWeight: 800 }}>SAP Enterprise Suite</div>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>v1.0</div>
          </div>

          <div
            style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}
          >
            <div style={smallItem}>
              <div>SAP S/4HANA Migration</div>
              <div style={{ fontWeight: 700 }}>•</div>
            </div>
            <div style={smallItem}>
              <div>Process Automation</div>
              <div style={{ fontWeight: 700 }}>•</div>
            </div>
            <div style={smallItem}>
              <div>Enterprise Integration</div>
              <div style={{ fontWeight: 700 }}>•</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)",
                background: "transparent",
                color: "white",
                cursor: "pointer",
              }}
            >
              Live Demo
            </button>
            <button
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                border: "none",
                background: "#7c3aed",
                color: "white",
                cursor: "pointer",
              }}
            >
              Request Info
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={modalStyle} onClick={() => setShowModal(false)}>
          <div style={modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: 0 }}>About SAP</h2>
            <p style={{ marginTop: 12 }}>
              SAP provides enterprise software to manage business operations and customer relations.
              It helps organizations integrate processes, optimize efficiency, and enable intelligent decision-making.
            </p>
            <button
              style={{
                marginTop: 16,
                padding: "10px 18px",
                borderRadius: 8,
                border: "none",
                background: "#7c3aed",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
