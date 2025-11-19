import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">BioShield</span>
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/upload" className="navbar-link">Upload</Link>
          </li>
          <li className="navbar-item">
            <Link to="/awareness" className="navbar-link">Awareness</Link>
          </li>
          <li className="navbar-item">
            <Link to="/report" className="navbar-link">Report</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

