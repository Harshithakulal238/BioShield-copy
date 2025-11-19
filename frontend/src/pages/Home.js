import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="home-hero">
        <div className="floating-leaves">
          <span className="leaf">🌿</span>
          <span className="leaf">🍃</span>
          <span className="leaf">🌱</span>
        </div>
        <h1 className="home-title">AI Invasive Plant Identifier</h1>
        <p className="home-subtitle">
          Detect and learn about invasive plant species using AI technology
        </p>
        <p className="home-description">
          This project raises awareness about invasive plants that threaten ecosystems. 
          Using AI-based image analysis, users can identify harmful species and learn 
          how to control their spread.
        </p>
        <div className="home-buttons">
          <Link to="/upload" className="btn btn-primary">
            <span className="btn-icon">📸</span>
            Upload Image
          </Link>
          <Link to="/awareness" className="btn btn-secondary">
            <span className="btn-icon">🧠</span>
            Learn Awareness
          </Link>
          <Link to="/report" className="btn btn-tertiary">
            <span className="btn-icon">🚨</span>
            Report Sighting
          </Link>
        </div>
      </div>
      <div className="home-features">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>AI Detection</h3>
          <p>Advanced AI technology identifies invasive plant species from images</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌱</div>
          <h3>Learn & Educate</h3>
          <p>Comprehensive information about invasive species and their impact</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌍</div>
          <h3>Protect Nature</h3>
          <p>Report sightings to help protect biodiversity and ecosystems</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

