import React, { useState } from "react";
import './Navbar.css';
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 6%",
    position: "sticky",
    top: 0,
    background: "linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.7))",
    backdropFilter: "blur(6px)",
    zIndex: 50,
    borderBottom: "1px solid rgba(15,23,42,0.04)",
  };
  const brand = {
    display: "flex",
    gap: 12,
    alignItems: "center",
  };
  const logo = {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "linear-gradient(135deg,#06b6d4,#7c3aed)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: 800,
    fontFamily: "monospace",
    boxShadow: "0 8px 30px rgba(99,102,241,0.12)",
  };
  const navList = {
    display: "flex",
    gap: 18,
    alignItems: "center",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };
  const link = { cursor: "pointer", padding: "8px 10px", borderRadius: 8, color: "#0f172a", fontWeight: 600, fontSize: 14 };
  const cta = {
    padding: "10px 16px",
    borderRadius: 10,
    background: "linear-gradient(90deg,#06b6d4,#7c3aed)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    boxShadow: "0 10px 28px rgba(7,89,133,0.12)",
  };

  const navigate = useNavigate();



  return (
    <nav style={navStyle}>
      <div style={brand}>
        <div style={logo}>F</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Flident</div>
          <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>Discover · Transform · Transcend</div>
        </div>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>&#9776;</button>
        <ul className={"nav-list " + (menuOpen ? "show" : "")}>
        <li style={link} onClick={() => { navigate("/home"); setMenuOpen(false); }}>Home</li>
        <li style={link} onClick={() => { navigate("/services"); setMenuOpen(false); }}>Services</li>
        <li style={link} onClick={() => { navigate("/services/corporate-training"); setMenuOpen(false); }}>Corporate Training</li>
     {/*      <li style={link} onClick={() => navigate("/testimonials")}>Testimonials</li>*/}
        <li style={link} onClick={() => { navigate("/about"); setMenuOpen(false); }}>About</li>
        <li style={link} onClick={() => { navigate("/contact-us"); setMenuOpen(false); }}>Contact</li>
{/*        <li>
          <button style={cta} onClick={() => navigate("/login")}>Get Started</button>
        </li> */}
      </ul>
    </nav>
  );
};

export default Navbar;

