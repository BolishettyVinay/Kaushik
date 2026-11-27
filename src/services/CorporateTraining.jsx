import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const cardStyle = {
  width: 300,
  minHeight: 140,
  borderRadius: 12,
  background: "linear-gradient(180deg, rgba(255,255,255,0.98), white)",
  boxShadow: "0 8px 24px rgba(2,6,23,0.10)",
  padding: 24,
  boxSizing: "border-box",
  textAlign: "center",
  margin: 16,
  cursor: "pointer",
  transition: "transform 200ms ease, box-shadow 200ms ease",
};

const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.25)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContent = {
  background: "white",
  borderRadius: 16,
  padding: 40,
  minWidth: 400,
  boxShadow: "0 8px 40px rgba(2,6,23,0.18)",
  textAlign: "center",
};

const CorporateTrainingService = () => {
  const [showModal, setShowModal] = useState(false);
  const [showTechModal, setShowTechModal] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(null);
  const navigate = useNavigate();

  // Helper for card click
  const handleCardClick = (route) => {
    setShowModal(false);
    setShowTechModal(false);
    navigate(route);
  };

  const getCardStyle = (idx) => ({
    ...cardStyle,
    transform: hoverIdx === idx ? "scale(1.05) translateY(-8px)" : "scale(1) translateY(0)",
    boxShadow: hoverIdx === idx ? "0 20px 60px rgba(2,6,23,0.12)" : cardStyle.boxShadow,
  });

  return (
    <div style={{ padding: 32 }}>
      <h1>Corporate Training</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap", marginTop: 32 }}>
        <div
          style={getCardStyle(0)}
          onClick={() => setShowModal(true)}
          role="button"
          tabIndex={0}
          aria-label="SAP Functional Modules"
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setShowModal(true); }}
          onMouseEnter={() => setHoverIdx(0)}
          onMouseLeave={() => setHoverIdx(null)}
        >
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>SAP Functional Modules</h2>
          <p style={{ color: "#475569", fontSize: 15 }}>
            Explore SAP modules, business processes, and functional configuration. Perfect for consultants and business analysts.
          </p>
        </div>
        <div
          style={getCardStyle(1)}
          onClick={() => setShowTechModal(true)}
          role="button"
          tabIndex={0}
          aria-label="SAP Technical Modules"
          onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setShowTechModal(true); }}
          onMouseEnter={() => setHoverIdx(1)}
          onMouseLeave={() => setHoverIdx(null)}
        >
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>SAP Technical Modules</h2>
          <p style={{ color: "#475569", fontSize: 15 }}>
            Dive into SAP ABAP, integrations, and technical architecture. Ideal for developers and technical leads.
          </p>
        </div>
      </div>

      {showModal && (
        <div style={modalOverlay} onClick={() => setShowModal(false)}>
          <div style={modalContent} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: 24 }}>SAP Functionality Modules</h2>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/material-management")}
                role="button" tabIndex={0} aria-label="Material Management"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/material-management"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Material Management</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Oversees procurement, sourcing, inventory, and logistics invoice verification..</p>
              </div>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/production-management")}
                role="button" tabIndex={0} aria-label="Production Management"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/production-management"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Production Management</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Optimize manufacturing processes and production planning.</p>
              </div>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/plant-management")}
                role="button" tabIndex={0} aria-label="Plant maintenance"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/plant-management"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Plant maintenance</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Oversee plant operations and maintenance activities.</p>
              </div>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/extended-warehouse-management")}
                role="button" tabIndex={0} aria-label="Extended Warehouse Management"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/extended-warehouse-management"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Extended Warehouse Management</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Optimizes inventory levels and enhances warehouse visibility, traceability, and space utilization..</p>
              </div>
            </div>
            <button style={{ marginTop: 32, padding: "10px 24px", borderRadius: 8, background: "#7c3aed", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }} onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}

      {showTechModal && (
        <div style={modalOverlay} onClick={() => setShowTechModal(false)}>
          <div style={modalContent} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: 24 }}>SAP Technical Modules</h2>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/abap")}
                role="button" tabIndex={0} aria-label="ABAP"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/abap"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>ABAP</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Advanced Business Application Programming for SAP development.</p>
              </div>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/u15-fiori")}
                role="button" tabIndex={0} aria-label="U15-FIORI"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/u15-fiori"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>U15-FIORI</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>Modern SAP user experience with FIORI and UI5 technologies.</p>
              </div>
              <div style={{ ...cardStyle, cursor: "pointer" }} onClick={() => handleCardClick("/services/basis")}
                role="button" tabIndex={0} aria-label="BASIS"
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") handleCardClick("/services/basis"); }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>BASIS</h3>
                <p style={{ color: "#475569", fontSize: 14 }}>SAP system administration, configuration, and maintenance.</p>
              </div>
            </div>
            <button style={{ marginTop: 32, padding: "10px 24px", borderRadius: 8, background: "#06b6d4", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }} onClick={() => setShowTechModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorporateTrainingService;
