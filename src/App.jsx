import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Skills from "./Pages/Portofolio";
import Experience from "./Pages/Experience";
import Contact from "./Pages/Contact";
import { ArrowUpRight } from "lucide-react";

function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Home />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="footer-mark" href="#Home" aria-label="Back to top">RS<span>.</span></a>
          <p>Designed and built with care by Rithik S.</p>
          <a className="back-to-top" href="#Home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
          <small>© {new Date().getFullYear()} Rithik S.</small>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
