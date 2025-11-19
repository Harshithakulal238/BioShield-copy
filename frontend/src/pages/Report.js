import React, { useState } from 'react';
import './Report.css';

const Report = () => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: ''
  });
  const [image, setImage] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', location: '', description: '' });
      setImage(null);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="report-page">
        <div className="report-container">
          <div className="success-message">
            <div className="success-icon">✅</div>
            <h2>Report Submitted Successfully!</h2>
            <p>
              Your report helps protect our environment. Thank you for your contribution! 🌱
            </p>
            <button 
              onClick={() => setSubmitted(false)} 
              className="btn-submit-another"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page">
      <div className="report-container">
        <div className="report-header">
          <h1>Report a Sighting</h1>
          <p className="report-subtitle">
            Help protect our environment by reporting invasive plant sightings
          </p>
        </div>

        <div className="report-notice">
          <span className="notice-icon">💬</span>
          <p>Your report helps protect our environment. Thank you!</p>
        </div>

        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              <span className="label-icon">👤</span>
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              <span className="label-icon">📍</span>
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter the location of the sighting"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image" className="form-label">
              <span className="label-icon">📷</span>
              Upload Image (Optional)
            </label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="file-input"
            />
            {image && (
              <div className="image-preview">
                <img src={image} alt="Preview" className="preview-img" />
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              <span className="label-icon">📝</span>
              Description / Notes
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-textarea"
              rows="5"
              placeholder="Add any additional details about the sighting..."
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            <span className="btn-icon">🚨</span>
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
};

export default Report;

