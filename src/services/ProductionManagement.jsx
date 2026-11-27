import React from "react";
import { useNavigate } from "react-router-dom";

const ProductionManagement = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "60px 8%",
        background: "#f8fafc",
        minHeight: "100vh",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 32,
        }}
      >
        {/* Back Button */}
        <div>
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: "10px 18px",
              borderRadius: 10,
              border: "none",
              background: "#7c3aed",
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(124,58,237,0.18)",
              position: "sticky",
              top: 20,
            }}
          >
            ← Back
          </button>
        </div>

        <div
          style={{
            flex: 1,
            maxWidth: 1100,
            margin: "0 auto",
            background: "white",
            borderRadius: 18,
            padding: 40,
            boxShadow: "0 10px 40px rgba(15,23,42,0.08)",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "6px 14px",
              borderRadius: 999,
              background: "rgba(124,58,237,0.08)",
              color: "#7c3aed",
              fontWeight: 700,
              fontSize: 13,
              marginBottom: 18,
            }}
          >
             Production Management
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 42,
              lineHeight: 1.1,
              color: "#0f172a",
              fontWeight: 800,
            }}
          >
            SAP Production Management
          </h1>

          <p
            style={{
              marginTop: 24,
              fontSize: 17,
              lineHeight: 1.9,
              color: "#475569",
            }}
          >
            Optimize manufacturing operations with SAP Production Planning
            solutions designed to deliver efficiency, accuracy, and real-time
            control across the entire production lifecycle.
          </p>

          <p
            style={{
              marginTop: 18,
              fontSize: 17,
              lineHeight: 1.9,
              color: "#475569",
            }}
          >
            We help organizations streamline planning, scheduling, and execution
            to ensure smooth and cost-effective manufacturing operations aligned
            with demand.
          </p>

          <div
            style={{
              marginTop: 36,
              padding: 28,
              borderRadius: 16,
              background:
                "linear-gradient(180deg, rgba(124,58,237,0.04), rgba(6,182,212,0.03))",
              border: "1px solid rgba(148,163,184,0.15)",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                marginBottom: 24,
                fontSize: 24,
                color: "#0f172a",
                fontWeight: 700,
              }}
            >
              Training Program Includes
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: 18,
              }}
            >
              {[
                "Production planning and demand management",
                "Bill of Materials (BOM) and routing configuration",
                "Capacity planning and resource optimization",
                "Production order creation, release, and execution (forward scheduling and backword scheduling)",
                "Detailed production scheduling and sequencing of operations",
                "Shop floor control and real-time production tracking",
                "Material requirement planning (MRP) and planning strategies",
                "Integration with procurement, inventory, and quality management",
                "Production confirmation, yield tracking, and variance analysis",
                "Real-time reporting, KPIs, and production performance monitoring",
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: 18,
                    borderRadius: 14,
                    background: "white",
                    border: "1px solid rgba(148,163,184,0.12)",
                  }}
                >
                  <div
                    style={{
                      minWidth: 28,
                      height: 28,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg,#06b6d4,#7c3aed)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                      fontWeight: 700,
                      marginTop: 2,
                    }}
                  >
                    ✓
                  </div>

                  <div
                    style={{
                      color: "#334155",
                      lineHeight: 1.7,
                      fontSize: 15,
                    }}
                  >
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionManagement;