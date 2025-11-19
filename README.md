# 🌿 BioShield - AI Invasive Plant Identifier

BioShield is an AI-powered web application that identifies invasive plant species from images using deep learning. The system uses TensorFlow.js for client-side predictions, providing fast and privacy-preserving plant identification.

## Features

- 🔍 **AI-Powered Identification**: Uses EfficientNet-based model for accurate plant species detection
- 🌐 **Client-Side Processing**: Predictions run in the browser using TensorFlow.js (no server-side ML needed)
- 📊 **Detailed Information**: Provides species information, habitat, and removal methods
- 📤 **Upload & Logging**: Backend stores images and prediction metadata
- 🎨 **Modern UI**: Clean, responsive React interface
- 🐳 **Docker Ready**: Full containerization support for easy deployment

## Tech Stack

### Frontend
- React 19
- TensorFlow.js 4.15
- React Router
- Modern CSS

### Backend
- Flask 3.0
- Flask-CORS
- Python 3.9+

## Quick Start

### Local Development

1. **Backend:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python app.py
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access:** Open `http://localhost:3000`

### Docker Deployment

```bash
docker-compose up --build
```

Access at `http://localhost:3000`

## Project Structure

```
BioShield/
├── backend/          # Flask API server
├── frontend/         # React application
├── docker-compose.yml
└── DEPLOYMENT.md     # Detailed deployment guide
```

## How It Works

1. User uploads a plant image through the web interface
2. Frontend loads TensorFlow.js model from `public/model/`
3. Image is preprocessed and analyzed client-side
4. Prediction results are displayed immediately
5. Image and metadata are sent to backend for logging
6. Backend saves the image and logs the prediction

## API Endpoints

- `GET /` - Health check
- `POST /upload` - Upload image and prediction metadata
- `GET /species-info/<name>` - Get species information

## Model Information

- **Model Type**: EfficientNet-based classifier
- **Input Size**: 224x224 RGB images
- **Classes**: 22 invasive plant species
- **Format**: TensorFlow.js (converted from Keras)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including:
- Local development setup
- Docker deployment
- Production deployment on Linux servers
- Troubleshooting guide

## Requirements

- Python 3.9+
- Node.js 18+
- Modern web browser with JavaScript enabled

## License

This project is for educational and research purposes.

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style
- Tests pass (if applicable)
- Documentation is updated

---

**Note**: The ML model files (`model.json` and shard files) should be present in `frontend/public/model/` for the application to work.

