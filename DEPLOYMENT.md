# BioShield Deployment Guide

## Project Overview

BioShield is an AI-powered invasive plant identification system with:
- **Frontend**: React app using TensorFlow.js for client-side predictions
- **Backend**: Flask API for file uploads and logging
- **ML Model**: TensorFlow.js model (converted from Keras) for browser-based inference

## Updated Folder Structure

```
BioShield/
├── backend/
│   ├── app.py                    # Flask backend server
│   ├── requirements.txt          # Python dependencies
│   ├── invasive_plants.json      # Species information database
│   ├── model/
│   │   ├── classes.txt           # Class names for predictions
│   │   └── invasives_final_model2.keras  # Original Keras model (for reference)
│   ├── uploads/                  # Uploaded images storage
│   └── Dockerfile                # Backend container definition
│
├── frontend/
│   ├── src/                      # React source code
│   ├── public/
│   │   ├── model/                # TensorFlow.js model files
│   │   │   ├── model.json
│   │   │   └── group1-shard*.bin
│   │   └── class_names.json      # Class names mapping
│   ├── package.json              # Node dependencies
│   └── Dockerfile                # Frontend container definition
│
├── docker-compose.yml            # Full stack orchestration
├── .gitignore                    # Git ignore rules
└── DEPLOYMENT.md                 # This file
```

## Architecture

### Frontend (React + TensorFlow.js)
- Loads TensorFlow.js model from `/public/model/model.json`
- Performs image prediction client-side in the browser
- Sends results + image to backend `/upload` endpoint
- No server-side ML inference needed

### Backend (Flask)
- Handles image uploads via `/upload` endpoint
- Logs predictions and metadata
- Serves species information
- No TensorFlow dependency (lightweight)

## Local Development Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the server:**
   ```bash
   python app.py
   ```

   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

   Frontend will run on `http://localhost:3000`

### Testing Locally

1. Open `http://localhost:3000` in your browser
2. Navigate to "Identify" page
3. Upload an image of a plant
4. Click "Analyze" - prediction happens in browser
5. Results are automatically sent to backend

## Docker Deployment

### Quick Start with Docker Compose

1. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

3. **Stop services:**
   ```bash
   docker-compose down
   ```

### Individual Container Deployment

#### Backend Container

1. **Build the image:**
   ```bash
   cd backend
   docker build -t bioshield-backend .
   ```

2. **Run the container:**
   ```bash
   docker run -d \
     -p 5000:5000 \
     -v $(pwd)/uploads:/app/uploads \
     --name bioshield-backend \
     bioshield-backend
   ```

#### Frontend Container

1. **Build the image:**
   ```bash
   cd frontend
   docker build -t bioshield-frontend .
   ```

2. **Run the container:**
   ```bash
   docker run -d \
     -p 3000:80 \
     -e REACT_APP_API_URL=http://localhost:5000 \
     --name bioshield-frontend \
     bioshield-frontend
   ```

## Production Deployment on Linux Server/VM

### Option 1: Docker Compose (Recommended)

1. **SSH into your server:**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Docker and Docker Compose:**
   ```bash
   # Ubuntu/Debian
   sudo apt-get update
   sudo apt-get install docker.io docker-compose -y
   sudo systemctl start docker
   sudo systemctl enable docker
   ```

3. **Clone or upload your project:**
   ```bash
   git clone <your-repo-url>
   cd BioShield
   ```

4. **Update API URL in docker-compose.yml:**
   ```yaml
   environment:
     - REACT_APP_API_URL=http://your-server-ip:5000
   ```

5. **Build and start:**
   ```bash
   docker-compose up -d --build
   ```

6. **Set up reverse proxy (Nginx) - Optional but recommended:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
       }

       location /api {
           proxy_pass http://localhost:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Option 2: Manual Deployment

#### Backend Setup

1. **Install Python and dependencies:**
   ```bash
   sudo apt-get update
   sudo apt-get install python3 python3-pip python3-venv -y
   ```

2. **Set up the application:**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

3. **Run with Gunicorn (production WSGI server):**
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

4. **Set up systemd service (optional):**
   ```bash
   sudo nano /etc/systemd/system/bioshield-backend.service
   ```
   
   Add:
   ```ini
   [Unit]
   Description=BioShield Backend
   After=network.target

   [Service]
   User=your-user
   WorkingDirectory=/path/to/BioShield/backend
   Environment="PATH=/path/to/BioShield/backend/venv/bin"
   ExecStart=/path/to/BioShield/backend/venv/bin/gunicorn -w 4 -b 0.0.0.0:5000 app:app

   [Install]
   WantedBy=multi-user.target
   ```

   Enable and start:
   ```bash
   sudo systemctl enable bioshield-backend
   sudo systemctl start bioshield-backend
   ```

#### Frontend Setup

1. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Build the application:**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

3. **Serve with Nginx:**
   ```bash
   sudo apt-get install nginx -y
   sudo cp -r build/* /var/www/html/
   ```

   Or configure Nginx:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /path/to/frontend/build;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

## Environment Variables

### Backend
- `FLASK_ENV`: Set to `production` for production
- `FLASK_APP`: Set to `app.py`

### Frontend
- `REACT_APP_API_URL`: Backend API URL (default: `http://localhost:5000`)

## API Endpoints

### `GET /`
Health check endpoint.

**Response:**
```json
{
  "message": "BioShield Backend is Running Successfully",
  "status": "ok"
}
```

### `POST /upload`
Upload image and prediction metadata.

**Request:**
- `image`: Image file (multipart/form-data)
- `species`: Detected species name
- `confidence`: Confidence score (0-1)
- `is_invasive`: Boolean string ("true"/"false")

**Response:**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "filename": "20240101_120000_image.jpg",
  "species": "Lantana_camara",
  "confidence": 0.95,
  "is_invasive": true,
  "species_info": { ... }
}
```

### `GET /species-info/<species_name>`
Get detailed information about a species.

**Response:**
```json
{
  "common_name": "Lantana",
  "description": "...",
  "habitat": "...",
  "removal_methods": [...],
  "image_url": "...",
  "reference": "..."
}
```

## Troubleshooting

### Frontend Issues

1. **Model not loading:**
   - Check that `public/model/model.json` exists
   - Check browser console for CORS errors
   - Verify model files are in correct location

2. **API calls failing:**
   - Verify backend is running on correct port
   - Check `REACT_APP_API_URL` environment variable
   - Check browser console for CORS errors

### Backend Issues

1. **CORS errors:**
   - Ensure `Flask-CORS` is installed
   - Check `CORS(app)` is in `app.py`

2. **Upload directory issues:**
   - Ensure `uploads/` directory exists
   - Check file permissions

3. **Port already in use:**
   - Change port in `app.py` or use different port mapping in Docker

### Docker Issues

1. **Build fails:**
   - Check Dockerfile syntax
   - Verify all required files exist
   - Check Docker logs: `docker-compose logs`

2. **Containers not starting:**
   - Check port conflicts
   - Verify docker-compose.yml syntax
   - Check container logs: `docker logs <container-name>`

## Security Considerations

1. **File Upload:**
   - File size limits enforced (16MB max)
   - File type validation
   - Secure filename handling

2. **CORS:**
   - Configured for development
   - Restrict origins in production

3. **Environment Variables:**
   - Never commit `.env` files
   - Use secure secrets management in production

## Maintenance

### Logs
- Backend logs: Check container logs or systemd journal
- Frontend logs: Browser console
- Upload logs: Backend console output

### Updates
1. Pull latest code
2. Rebuild containers: `docker-compose up -d --build`
3. Or restart services if using manual deployment

### Backup
- Regular backups of `uploads/` directory
- Backup `invasive_plants.json` if modified
- Database backups if added in future

## Support

For issues or questions:
1. Check browser console for frontend errors
2. Check backend logs for API errors
3. Verify all dependencies are installed
4. Ensure model files are present

---

**Last Updated:** 2024
**Version:** 1.0.0

