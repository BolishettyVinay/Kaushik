import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ServicesPage from "./pages/ServicesPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import About from "./components/About";
import Contact from "./components/Contact";
import ContactUsPage from "./pages/ContactUs";
import Login from "./components/Login";
import ProductEngineering from "./services/Implementation";
import Implementation from "./services/Implementation";
import Migration from "./services/Migration";
import Support from "./services/Support";
import RollOuts from "./services/RollOuts";
import CorporateTrainingService from "./services/CorporateTraining";
import MaterialManagement from "./services/MaterialManagement";
import ProductionManagement from "./services/ProductionManagement";
import PlantManagement from "./services/PlantManagement";
import ExtendedWarehouseManagement from "./services/extendedWareHouseManagement";
import ABAP from "./services/ABAP";
import U15Fiori from "./services/U15Fiori";
import BASIS from "./services/BASIS";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<>
        <Hero />
        <About />
        <TestimonialsPage />
      </>} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/testimonials" element={<TestimonialsPage />} />
      <Route path="/services/implementation" element={<Implementation />} />
      <Route path="/services/support" element={<Support />} />
      <Route path="/services/roll-outs" element={<RollOuts />} />
      <Route path="/services/migration" element={<Migration />} />
      <Route path="/services/corporate-training" element={<CorporateTrainingService />} />
      <Route path="/services/material-management" element={<MaterialManagement />} />
      <Route path="/services/production-management" element={<ProductionManagement />} />
      <Route path="/services/plant-management" element={<PlantManagement />} />
      <Route path="/services/extended-warehouse-management" element={<ExtendedWarehouseManagement />} />
      <Route path="/services/abap" element={<ABAP />} />
      <Route path="/services/u15-fiori" element={<U15Fiori />} />
      <Route path="/services/basis" element={<BASIS />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact-us" element={<ContactUsPage />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
