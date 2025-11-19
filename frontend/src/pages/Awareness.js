import React from 'react';
import './Awareness.css';

// Plant images - Using placeholder.co for reliable image hosting
const waterHyacinthImg = ' https://cdn.mos.cms.futurecdn.net/amP5Y28YZC2pPUdgvhDe38.jpg';
const lantanaImg = 'https://www.housedigest.com/img/gallery/how-to-successfully-grow-and-take-care-of-lantana-plants/intro-1651584009.jpg';
const partheniumImg = 'https://bs.plantnet.org/image/o/f5f5b5277f13324455804aa2cfc3c3a0ba10d4a8';

const Awareness = () => {
  return (
    <div className="awareness-page">
      <div className="awareness-container">
        <div className="awareness-hero">
          <h1>Invasive Plant Awareness</h1>
          <p className="subtitle">Protect biodiversity — one leaf at a time 🌍</p>
        </div>

        <section className="awareness-section">
          <div className="section-header">
            <div className="section-icon">🌿</div>
            <h2>What Are Invasive Plants?</h2>
          </div>
          <div className="section-content">
            <p>
              Plants that spread rapidly outside their native areas, harming native biodiversity. 
              These plants can aggressively take over ecosystems, competing with and displacing 
              native plant species, which disrupts the natural balance of habitats.
            </p>
          </div>
        </section>

        <section className="awareness-section">
          <div className="section-header">
            <div className="section-icon">⚠️</div>
            <h2>Why Are They Dangerous?</h2>
          </div>
          <div className="section-content">
            <div className="danger-grid">
              <div className="danger-item">
                <span className="danger-icon">🌾</span>
                <h3>Reduced Crop Yields</h3>
                <p>Compete with agricultural crops for resources</p>
              </div>
              <div className="danger-item">
                <span className="danger-icon">🏔️</span>
                <h3>Damaged Soil Health</h3>
                <p>Alter soil composition and nutrient cycles</p>
              </div>
              <div className="danger-item">
                <span className="danger-icon">💧</span>
                <h3>Disturbed Water Systems</h3>
                <p>Block waterways and affect aquatic ecosystems</p>
              </div>
            </div>
          </div>
        </section>

        <section className="awareness-section">
          <div className="section-header">
            <div className="section-icon">🇮🇳</div>
            <h2>Common Invasive Plants in India</h2>
          </div>
          <div className="section-content">
            <div className="plant-grid">
              <div className="plant-card">
                <div className="plant-image-wrapper">
                  <img src={waterHyacinthImg} alt="Water Hyacinth" className="plant-image" />
                </div>
                <h3>Water Hyacinth</h3>
                <p className="plant-latin">Eichhornia crassipes</p>
                <p className="plant-impact">
                  Blocks waterways, reduces oxygen levels, and hinders water transport. 
                  Spreads rapidly through floating mats.
                </p>
              </div>
              <div className="plant-card">
                <div className="plant-image-wrapper">
                  <img src={lantanaImg} alt="Lantana Camara" className="plant-image" />
                </div>
                <h3>Lantana Camara</h3>
                <p className="plant-latin">Lantana camara</p>
                <p className="plant-impact">
                  Forms dense thickets, displaces native plants, and reduces grazing land. 
                  Toxic to livestock if ingested.
                </p>
              </div>
              <div className="plant-card">
                <div className="plant-image-wrapper">
                  <img src={partheniumImg} alt="Parthenium" className="plant-image" />
                </div>
                <h3>Parthenium</h3>
                <p className="plant-latin">Parthenium hysterophorus</p>
                <p className="plant-impact">
                  Causes severe allergies in humans and dermatitis. Suppresses 
                  native vegetation through allelopathic effects.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="awareness-section">
          <div className="section-header">
            <div className="section-icon">🔍</div>
            <h2>How to Identify Them</h2>
          </div>
          <div className="section-content">
            <ul className="identify-list">
              <li>
                <span className="list-icon">🌸</span>
                <strong>Bright Flowers:</strong> Many invasive species have attractive, 
                showy flowers that aid in their spread
              </li>
              <li>
                <span className="list-icon">📈</span>
                <strong>Rapid Growth:</strong> Noticeably faster growth compared to 
                surrounding native plants
              </li>
              <li>
                <span className="list-icon">🌍</span>
                <strong>Unusual Spread:</strong> Aggressive colonization of new areas, 
                forming monocultures
              </li>
              <li>
                <span className="list-icon">🦎</span>
                <strong>Reduced Wildlife:</strong> Fewer birds, insects, and animals 
                in affected areas
              </li>
            </ul>
          </div>
        </section>

        <section className="awareness-section">
          <div className="section-header">
            <div className="section-icon">🛡️</div>
            <h2>How to Prevent Spread</h2>
          </div>
          <div className="section-content">
            <div className="prevent-grid">
              <div className="prevent-item">
                <div className="prevent-number">1</div>
                <p>Avoid dumping garden waste in natural areas</p>
              </div>
              <div className="prevent-item">
                <div className="prevent-number">2</div>
                <p>Use native species for gardening and landscaping</p>
              </div>
              <div className="prevent-item">
                <div className="prevent-number">3</div>
                <p>Report sightings to local environmental authorities</p>
              </div>
              <div className="prevent-item">
                <div className="prevent-number">4</div>
                <p>Support local biodiversity conservation efforts</p>
              </div>
            </div>
          </div>
        </section>

        <section className="awareness-section highlight-section">
          <div className="section-header">
            <div className="section-icon">🤖</div>
            <h2>How AI Helps</h2>
          </div>
          <div className="section-content">
            <p className="ai-description">
              AI image analysis can identify invasive plants from photos and alert 
              authorities faster. By using machine learning algorithms trained on 
              thousands of plant images, AI can quickly distinguish between invasive 
              and native species, enabling rapid response and containment.
            </p>
            <div className="ai-benefits">
              <div className="ai-benefit">
                <span className="benefit-icon">⚡</span>
                <span>Instant Identification</span>
              </div>
              <div className="ai-benefit">
                <span className="benefit-icon">🌐</span>
                <span>Widespread Coverage</span>
              </div>
              <div className="ai-benefit">
                <span className="benefit-icon">📊</span>
                <span>Data Collection</span>
              </div>
            </div>
          </div>
        </section>

        <div className="awareness-footer-quote">
          <p>"Protect biodiversity — one leaf at a time 🌍"</p>
        </div>
      </div>
    </div>
  );
};

export default Awareness;

