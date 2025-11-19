import os
import json
from datetime import datetime

import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from PIL import Image
import tensorflow as tf
from tensorflow.keras.applications.efficientnet import preprocess_input

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
UPLOAD_FOLDER = "uploads"
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
MAX_FILE_SIZE = 16 * 1024 * 1024  # 16MB
IMG_SIZE = (224, 224)

# Ensure uploads directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load invasive plants data
INVASIVE_PLANTS_PATH = "invasive_plants.json"
try:
    with open(INVASIVE_PLANTS_PATH, "r", encoding="utf-8") as f:
        INVASIVE_PLANTS = json.load(f)
except FileNotFoundError:
    INVASIVE_PLANTS = {}
    print(f"Warning: {INVASIVE_PLANTS_PATH} not found. Species info will be limited.")

# Load class names
CLASSES_PATH = os.path.join("model", "classes.txt")
try:
    with open(CLASSES_PATH, "r", encoding="utf-8") as f:
        CLASS_NAMES = [line.strip() for line in f.readlines() if line.strip()]
except FileNotFoundError:
    CLASS_NAMES = []
    print(f"Error: {CLASSES_PATH} not found. Predictions will be unavailable.")

# Load TensorFlow model once at startup
MODEL_PATH = os.path.join("model", "invasives_final_model2.keras")
try:
    MODEL = tf.keras.models.load_model(MODEL_PATH)
    print(f"Model loaded successfully from {MODEL_PATH}")
except Exception as e:
    MODEL = None
    print(f"Failed to load model: {e}")

def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

def is_invasive_species(species_name):
    """Check if species is invasive based on invasive_plants.json"""
    # Try exact match first
    if species_name in INVASIVE_PLANTS:
        return True
    
    # Try matching with underscores replaced by spaces
    species_name_spaces = species_name.replace('_', ' ')
    if species_name_spaces in INVASIVE_PLANTS:
        return True
    
    # Check if any key contains the species name
    for key in INVASIVE_PLANTS.keys():
        if species_name in key or species_name_spaces in key:
            return True
    
    return False

def get_species_info(species_name):
    """Get detailed information about a species"""
    # Try exact match
    if species_name in INVASIVE_PLANTS:
        return INVASIVE_PLANTS[species_name]
    
    # Try with spaces
    species_name_spaces = species_name.replace('_', ' ')
    if species_name_spaces in INVASIVE_PLANTS:
        return INVASIVE_PLANTS[species_name_spaces]
    
    # Try partial match
    for key, value in INVASIVE_PLANTS.items():
        if species_name in key or species_name_spaces in key:
            return value
    
    return None

def validate_request(file):
    if MODEL is None or not CLASS_NAMES:
        return False, "Model or class labels not ready"

    if file.filename == "":
        return False, "No file selected"

    if not allowed_file(file.filename):
        return False, f"File type not allowed. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"

    content_length = request.content_length or 0
    if content_length > MAX_FILE_SIZE:
        return False, "File too large. Maximum size is 16MB"

    return True, None

def preprocess_image(file_storage):
    file_storage.stream.seek(0)
    image = Image.open(file_storage).convert("RGB")
    image = image.resize(IMG_SIZE)
    image_array = np.array(image, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)
    image_array = preprocess_input(image_array)
    return image_array

def run_inference(image_array):
    predictions = MODEL.predict(image_array, verbose=0)
    predictions = predictions[0]
    class_index = int(np.argmax(predictions))
    confidence = float(predictions[class_index])
    top_indices = predictions.argsort()[-3:][::-1]
    debug_top = [
        {
            "species": CLASS_NAMES[idx] if idx < len(CLASS_NAMES) else f"class_{idx}",
            "confidence": float(predictions[idx]),
        }
        for idx in top_indices
    ]
    print(f"Top predictions: {debug_top}")
    species = CLASS_NAMES[class_index] if class_index < len(CLASS_NAMES) else "Unknown"
    return species, confidence

def generate_recommendation(species, confidence, is_invasive):
    if not is_invasive:
        return "This plant is not identified as invasive. No immediate action required."

    if confidence < 0.5:
        return "Low confidence result. Please verify with an expert before taking action."

    species_info = get_species_info(species)
    removal_methods = species_info.get("removal_methods") if species_info else None

    if removal_methods:
        joined_methods = "; ".join(removal_methods)
        return f"Invasive species detected. Recommended actions: {joined_methods}"

    if confidence < 0.75:
        return f"Potential invasive species detected ({species}). Consult local authorities for confirmation."

    return f"High confidence invasive species detected ({species}). Report to authorities and follow local eradication guidelines."

def analyze_image(file):
    is_valid, error_message = validate_request(file)
    if not is_valid:
        return jsonify({"error": error_message}), 400

    try:
        # Preprocess and run inference
        image_array = preprocess_image(file)
        species, confidence = run_inference(image_array)
        is_invasive = is_invasive_species(species)
        status = "Invasive" if is_invasive else "Not Invasive"
        recommendation = generate_recommendation(species, confidence, is_invasive)
        species_info = get_species_info(species)

        # Save uploaded image for audit/logging
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        original_filename = secure_filename(file.filename)
        name, ext = os.path.splitext(original_filename)
        filename = f"{timestamp}_{name}{ext}"
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.stream.seek(0)
        file.save(filepath)

        response = {
            "species": species,
            "is_invasive": is_invasive,
            "status": status,
            "recommendation": recommendation,
        }

        # Include full plant information in "info" field
        if species_info:
            response["info"] = species_info

        return jsonify(response), 200
    except Exception as e:
        print(f"Analysis error: {e}")
        return jsonify({"error": f"Analysis failed: {e}"}), 500

@app.route("/", methods=["GET"])
def home():
    return jsonify(
        {
            "message": "BioShield Backend is Running Successfully",
            "status": "ok",
            "endpoints": {
                "/analyze": "POST - Upload image for prediction",
                "/species-info/<species>": "GET - Detailed species info",
            },
        }
    )

@app.route("/analyze", methods=["POST"])
def analyze():
    if "image" not in request.files:
        return jsonify({"error": "No image file provided"}), 400
    file = request.files["image"]
    return analyze_image(file)

@app.route("/upload", methods=["POST"])
def upload():
    """Deprecated alias for /analyze to preserve backward compatibility."""
    if "image" not in request.files:
        return jsonify({"error": "No image file provided"}), 400
    file = request.files["image"]
    return analyze_image(file)

@app.route("/species-info/<species_name>", methods=["GET"])
def get_species_info_endpoint(species_name):
    """Get detailed information about a species"""
    species_name_decoded = species_name.replace('_', ' ')
    info = get_species_info(species_name)
    
    if info:
        return jsonify(info), 200
    else:
        return jsonify({
            "error": f"Information not found for species: {species_name_decoded}"
        }), 404

if __name__ == "__main__":
    # Run on all interfaces, port 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
