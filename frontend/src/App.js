import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Awareness from "./pages/Awareness";
import Report from "./pages/Report";

function App() {
  return (
    <Router>
      <div className="navbar">
        <h1>🌿 BioShield</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/upload">Identify</Link>
          <Link to="/report">Report</Link>
          <Link to="/awareness">Awareness</Link>
        </nav>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/identify" element={<Upload />} />
          <Route path="/report" element={<Report />} />
          <Route path="/awareness" element={<Awareness />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
