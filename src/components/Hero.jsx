import React, { useEffect, useRef, useState } from "react";
import './Hero.css';

// const AnimatedHeading = ({ text, style = {} }) => {
//   return (
//     <h1
//       aria-label={text}
//       style={{
//         margin: 0,
//         lineHeight: 1.05,
//         fontSize: 40,
//         fontWeight: 800,
//         color: "#071133",
//         letterSpacing: "-0.5px",
//         ...style,
//       }}
//     >
//       {Array.from(text).map((ch, i) => (
//         <span
//           key={i}
//           className="char"
//           style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
//         >
//           {ch}
//         </span>
//       ))}
//     </h1>
//   );
// };
const AnimatedHeading = ({ text, style = {} }) => {
  return (
    <h1
      aria-label={text}
      style={{
        margin: 0,
        lineHeight: 1.05,
        fontSize: 40,
        fontWeight: 800,
        color: "#071133",
        letterSpacing: "-0.5px",
        whiteSpace: "pre-line",
        ...style,
      }}
    >
      {Array.from(text).map((ch, i) => (
        ch === "\n" ? (
          <br key={i} />
        ) : (
          <span
            key={i}
            className="char"
            style={{
              display: "inline-block",
              whiteSpace: ch === " " ? "pre" : "normal",
            }}
          >
            {ch}
          </span>
        )
      ))}
    </h1>
  );
};
const Hero = () => {


  const headingRef = useRef(null);
  const subRef = useRef(null);

  const accentRef = useRef(null);
  const ctaRef = useRef(null);
  const [modalType, setModalType] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);






  const slides = [
    {
      title: "SAP Enterprise Suite",
      version: "v1.0",
      items: [
        "SAP S/4HANA Migration",
        "Process Automation",
        "Enterprise Integration",
      ],
    },
    // {
    //   title: "Cloud Solutions",
    //   version: "v2.0",
    //   items: ["SAP Analytics Cloud", "Real-time Reporting", "Data Integration"],  //  comment out 
    // },
    {
      title: "Digital Transformation",
      version: "v1.5",
      items: ["AI-Driven Insights", "Process Optimization", "Change Management"],
    },
    {
      title: "Supply Chain",
      version: "v3.0",
      items: ["Inventory Management", "Vendor Integration", "Demand Planning"],
    },
  ];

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

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);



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

  //   const largeModalContent = {
  //   background: "white",
  //   padding: 48,
  //   borderRadius: 12,
  //   width: "80%",
  //   height: "70vh",
  //   overflow: "auto",
  //   boxSizing: "border-box",
  //   textAlign: "center",
  // };


  const largeModalContent = {
    background: "white",
    padding: 48,
    borderRadius: 12,
    width: "80%",
    height: "70vh",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    textAlign: "center",
    overflow: "hidden",
  };


  return (
    <section className="hero-section">
      <div style={left} >
        <div style={{ display: "flex", alignItems: "center", gap: 12, }}>

          <div style={{ fontSize: 13, marginLeft: 12, fontWeight: 700, color: "#7c3aed" }}>
            Transform Your Enterprise. Accelerate Your Future.
          </div>
        </div>
        {/* 
        <div ref={headingRef} style={{ marginTop: 6, paddingLeft: 12 }}>
          <AnimatedHeading text={"Drive Business Growth Through                     Next-Generation SAP AI Solutions "} />
        </div> */}

        <div ref={headingRef} style={{ marginTop: 6, paddingLeft: 12 }}>
          <AnimatedHeading
            text={"Drive Business Growth Through\nNext-Generation SAP AI Solutions"}
          />
        </div>
        <p ref={subRef} style={{ ...heroText, padding: "15px" }}>
          Empower your organization with SAP-powered digital transformation. Modernize operations, optimize efficiency, and unlock scalable, intelligent enterprise workflows.
        </p>

        <button ref={ctaRef} style={cta} onClick={() => setModalType("sap")}>
          Explore SAP Solutions
        </button>
      </div>

      <div style={right}>
        <div style={accent} />
        <div style={cardInner}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: 1,
            transition: "opacity 0.6s ease-in-out",
          }}>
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
              <div style={{ fontWeight: 800, transition: "all 0.6s ease-in-out" }}>{slides[currentSlide].title}</div>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", transition: "all 0.6s ease-in-out" }}>{slides[currentSlide].version}</div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 10,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {slides[currentSlide].items.map((item, idx) => (
              <div
                key={idx}
                style={{
                  ...smallItem,
                  animation: `smoothSlideIn 0.6s ease-out ${idx * 0.08}s both`,
                  transition: "all 0.6s ease-in-out",
                }}
              >
                <div>{item}</div>
                <div style={{ fontWeight: 700 }}>•</div>
              </div>
            ))}
          </div>

          <div style={{
            display: "flex",
            gap: 10,
            justifyContent: "space-between",
            alignItems: "center",
            transition: "all 0.6s ease-in-out",
          }}>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "transparent",
                  color: "white",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              >
                ← Prev
              </button>
              <button
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "none",
                  background: "#7c3aed",
                  color: "white",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              >
                Next →
              </button>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", transition: "all 0.6s ease-in-out" }}>
              {currentSlide + 1} / {slides.length}
            </div>
          </div>
        </div>
        <style>{`
            @keyframes smoothSlideIn {
              from {
                opacity: 0;
                transform: translateX(15px);
              }
              to {
                opacity: 1;
                transform: translateX(0);
              }
            }
          `}</style>
      </div>

      {modalType && (
        <div style={modalStyle} onClick={() => setModalType(null)}>
          <div
            style={
              modalType === "sap"
                ? {
                  ...modalContent,
                  position: "relative",
                }
                : {
                  ...largeModalContent,
                  position: "relative",
                }
            }
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Right Cross Button */}
            <button
              onClick={() => setModalType(null)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "none",
                background: "rgba(15,23,42,0.08)",
                color: "#0f172a",
                fontSize: 22,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "0.2s ease",
              }}
            >
              ×
            </button>

            {modalType === "sap" && (
              <>
                <h2 style={{ margin: 0 }}>About SAP</h2>

                <p style={{ marginTop: 12 }}>
                  SAP provides enterprise software to manage business operations and
                  customer relations. It helps organizations integrate processes,
                  optimize efficiency, and enable intelligent decision-making.
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                    marginTop: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("pharma")}
                  >
                    Pharmaceutical
                  </button>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("industry")}
                  >
                    Manufacturing Industry
                  </button>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("medical")}
                  >
                    Logistics & Supply Chain
                  </button>
                </div>
              </>
            )}

            {modalType === "industry" && (
              <>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h2 style={{ margin: 0 }}>Manufacturing Industry</h2>

                  <p
                    style={{
                      marginTop: 20,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    Manufacturers operate in highly complex and tightly regulated
                    environments where production efficiency, process precision,
                    compliance, and operational reliability are critical to success.
                  </p>

                  <p
                    style={{
                      marginTop: 18,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    Manufacturers can optimize capacity utilization, sequence
                    production orders effectively, reduce bottlenecks, and respond
                    quickly to changing demand with greater agility and accuracy.
                  </p>

                  <p
                    style={{
                      marginTop: 18,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    SAP S/4HANA provides an intelligent digital core that streamlines
                    and integrates end-to-end production processes from production
                    planning, shop floor operations, quality management, and plant
                    maintenance to supply chain, procurement, finance, data-driven and
                    fully aligned with enterprise-wide objectives within a single,
                    unified platform.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                    marginTop: 20,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#7c3aed",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType(null)}
                  >
                    Close
                  </button>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("sap")}
                  >
                    Back
                  </button>
                </div>
              </>
            )}

            {modalType === "pharma" && (
              <>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h2 style={{ margin: 0 }}>Pharmaceuticals</h2>

                  <p
                    style={{
                      marginTop: 20,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    In the pharmaceutical and life sciences industry, maintaining the
                    highest standards of quality, regulatory compliance, and
                    production accuracy is essential. SAP S/4HANA provides an
                    intelligent digital platform that enables pharmaceutical
                    manufacturers, biotech organizations, and medical device companies
                    to streamline operations, accelerate innovation, and ensure
                    complete traceability across the manufacturing lifecycle.
                  </p>

                  <p
                    style={{
                      marginTop: 18,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    Efficiently manage formulations, batch production, batch
                    traceability, and controlled manufacturing processes with
                    end-to-end visibility and regulatory compliance. SAP Quality
                    Management (QM) to automate quality inspections, deviation
                    handling. Also ensures equipment accuracy and regulatory
                    compliance through planned calibration processes.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                    marginTop: 20,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#7c3aed",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType(null)}
                  >
                    Close
                  </button>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("sap")}
                  >
                    Back
                  </button>
                </div>
              </>
            )}

            {modalType === "medical" && (
              <>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <h2 style={{ margin: 0 }}>Logistics and Supply Chain</h2>

                  <p
                    style={{
                      marginTop: 20,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    Wholesale and distribution businesses operate in a highly
                    competitive environment marked by thin margins, complex supply
                    networks, and rising customer expectations. With SAP S/4 HANA
                    logistics business gains a unified, intelligent platform to manage
                    inventory, orders, suppliers, and customers seamlessly across the
                    enterprise.
                  </p>

                  <p
                    style={{
                      marginTop: 18,
                      maxWidth: 900,
                      lineHeight: 1.9,
                      fontSize: 16,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    With the SAP Extended Warehouse Management solution, warehouses
                    can run more efficiently, organize warehouses for faster picking
                    and packing, reduce excess stock and avoid shortages. Which
                    benefits business in building stronger supplier relationships, less
                    stock waste and faster deliveries.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    justifyContent: "center",
                    marginTop: 20,
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#7c3aed",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType(null)}
                  >
                    Close
                  </button>

                  <button
                    style={{
                      padding: "10px 18px",
                      borderRadius: 8,
                      border: "none",
                      background: "#06b6d4",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => setModalType("sap")}
                  >
                    Back
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
