
import os
import io
import json
import jwt
import base64
import numpy as np
import tensorflow as tf

from datetime import datetime, timedelta, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image
from pymongo import MongoClient
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash

from tensorflow.keras.applications.mobilenet_v2 import preprocess_input


# ==========================================
# LOAD ENVIRONMENT VARIABLES
# ==========================================

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024


# ==========================================
# MONGODB CONNECTION
# ==========================================

MONGO_URI = os.getenv("MONGO_URI")
JWT_SECRET = os.getenv("JWT_SECRET")

if not MONGO_URI:
    raise RuntimeError("MONGO_URI is missing in .env")

if not JWT_SECRET:
    raise RuntimeError("JWT_SECRET is missing in .env")

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=10000
)

db = client["skin_ai"]
users_collection = db["users"]

client.admin.command("ping")

print("MongoDB Atlas connected successfully!")


# ==========================================
# LOAD SKIN AI TRAINED MODEL
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR, "models", "best_skin_model.keras"
)

CLASS_PATH = os.path.join(
    BASE_DIR, "models", "class_names.json"
)

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(
        f"Trained model not found: {MODEL_PATH}"
    )

if not os.path.exists(CLASS_PATH):
    raise FileNotFoundError(
        f"Class names file not found: {CLASS_PATH}"
    )

model = tf.keras.models.load_model(
    MODEL_PATH,
    compile=False
)

with open(CLASS_PATH, "r", encoding="utf-8") as f:
    class_names = json.load(f)

if not isinstance(class_names, list) or not class_names:
    raise ValueError("Invalid class_names.json file")

if model.output_shape[-1] != len(class_names):
    raise ValueError(
        "Model output count does not match disease classes"
    )

# Verified MobileNetV2 convolutional layer
grad_model = tf.keras.models.Model(
    inputs=model.inputs,
    outputs=[
        model.get_layer("Conv_1").output,
        model.output
    ]
)

print("Skin AI model loaded successfully!")
print("Model:", MODEL_PATH)
print("Disease classes:", class_names)
print("Grad-CAM layer: Conv_1")


# ==========================================
# HOME API
# ==========================================

@app.route("/")
def home():

    return jsonify({
        "message": "Welcome to Skin AI Backend!",
        "status": "Running successfully"
    })


# ==========================================
# HEALTH API
# ==========================================

@app.route("/health")
def health():

    return jsonify({
        "status": "healthy",
        "model_loaded": True,
        "gradcam_loaded": True
    })


# ==========================================
# REGISTER API
# ==========================================

@app.route("/api/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400

    if len(name) > 100:
        return jsonify({
            "message": "Name is too long"
        }), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({
            "message": "Enter a valid email address"
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    if users_collection.find_one({"email": email}):
        return jsonify({
            "message": "Email is already registered"
        }), 409

    hashed_password = generate_password_hash(password)

    user = {
        "name": name,
        "email": email,
        "password": hashed_password,
        "created_at": datetime.now(timezone.utc)
    }

    users_collection.insert_one(user)

    return jsonify({
        "message": "Registration successful! Please login."
    }), 201


# ==========================================
# LOGIN API
# ==========================================

@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = users_collection.find_one({
        "email": email
    })

    if not user or not check_password_hash(
        user["password"], password
    ):
        return jsonify({
            "message": "Invalid email or password"
        }), 401

    token = jwt.encode(
        {
            "user_id": str(user["_id"]),
            "email": user["email"],
            "exp": datetime.now(timezone.utc) + timedelta(hours=24)
        },
        JWT_SECRET,
        algorithm="HS256"
    )

    return jsonify({
        "message": "Login successful",
        "token": token,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"]
        }
    }), 200


# ==========================================
# IMAGE UPLOAD API
# ==========================================

@app.route("/upload", methods=["POST"])
def upload_image():

    if "file" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        }), 400

    file = request.files["file"]

    try:

        image = Image.open(
            io.BytesIO(file.read())
        )

        image.verify()

    except Exception:

        return jsonify({
            "error": "Invalid image file"
        }), 400

    return jsonify({
        "filename": file.filename,
        "message": "Image uploaded successfully",
        "status": "success"
    }), 200


# ==========================================
# GRAD-CAM HEATMAP GENERATION
# ==========================================

def generate_gradcam(processed_image, original_image, class_index):

    with tf.GradientTape() as tape:

        # Get convolutional features and predictions
        conv_outputs, predictions = grad_model(
            processed_image,
            training=False
        )

        # Get score of predicted class
        class_score = predictions[:, class_index]

    # Calculate gradients
    gradients = tape.gradient(
        class_score,
        conv_outputs
    )

    if gradients is None:
        raise ValueError(
            "Unable to calculate Grad-CAM gradients"
        )

    # Average gradients across spatial dimensions
    pooled_gradients = tf.reduce_mean(
        gradients,
        axis=(0, 1, 2)
    )

    # Remove batch dimension
    conv_outputs = conv_outputs[0]

    # Generate Grad-CAM heatmap
    heatmap = tf.reduce_sum(
        conv_outputs * pooled_gradients,
        axis=-1
    )

    heatmap = tf.maximum(heatmap, 0)

    heatmap = heatmap / (
        tf.reduce_max(heatmap) +
        tf.keras.backend.epsilon()
    )

    # Resize heatmap
    heatmap = tf.image.resize(
        heatmap[..., tf.newaxis],
        (224, 224)
    ).numpy().squeeze()

    # Generate JET-style color heatmap
    heatmap_rgb = np.zeros(
        (224, 224, 3),
        dtype=np.uint8
    )

    heatmap_rgb[:, :, 0] = (
        np.clip(
            1.5 - np.abs(4 * heatmap - 3),
            0, 1
        ) * 255
    ).astype(np.uint8)

    heatmap_rgb[:, :, 1] = (
        np.clip(
            1.5 - np.abs(4 * heatmap - 2),
            0, 1
        ) * 255
    ).astype(np.uint8)

    heatmap_rgb[:, :, 2] = (
        np.clip(
            1.5 - np.abs(4 * heatmap - 1),
            0, 1
        ) * 255
    ).astype(np.uint8)

    # Convert original image to NumPy array
    original_array = np.array(
        original_image,
        dtype=np.float32
    )

    # Overlay heatmap on original image
    overlay = (
        0.55 * original_array +
        0.45 * heatmap_rgb.astype(np.float32)
    )

    overlay = np.clip(
        overlay,
        0,
        255
    ).astype(np.uint8)

    # Convert overlay into PNG
    overlay_image = Image.fromarray(overlay)

    buffer = io.BytesIO()

    overlay_image.save(
        buffer,
        format="PNG"
    )

    # Convert image into Base64
    gradcam_base64 = base64.b64encode(
        buffer.getvalue()
    ).decode("utf-8")

    return "data:image/png;base64," + gradcam_base64


# ==========================================
# SKIN DISEASE PREDICTION API WITH GRAD-CAM
# ==========================================

@app.route("/api/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return jsonify({
            "error": "Please upload a skin image"
        }), 400

    file = request.files["file"]

    if not file.filename:
        return jsonify({
            "error": "No file selected"
        }), 400

    try:

        # Read uploaded image
        image_bytes = file.read()

        # Open and convert image
        image = Image.open(
            io.BytesIO(image_bytes)
        ).convert("RGB")

        # Resize to MobileNetV2 input size
        image = image.resize((224, 224))

        # Convert to NumPy array
        image_array = np.array(
            image,
            dtype=np.float32
        )

        # Add batch dimension
        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        # MobileNetV2 preprocessing
        processed_image = preprocess_input(
            image_array.copy()
        )

        # Get model predictions
        predictions = model.predict(
            processed_image,
            verbose=0
        )

        probabilities = predictions[0]

        # Validate predictions
        if len(probabilities) != len(class_names):
            raise ValueError(
                "Prediction output does not match disease classes"
            )

        if not np.all(np.isfinite(probabilities)):
            raise ValueError(
                "Model returned invalid prediction values"
            )

        # Find predicted class
        predicted_index = int(
            np.argmax(probabilities)
        )

        predicted_disease = class_names[
            predicted_index
        ]

        # Calculate confidence
        confidence = float(
            probabilities[predicted_index] * 100
        )

        # Generate actual Grad-CAM
        gradcam_image = generate_gradcam(
            processed_image,
            image,
            predicted_index
        )

        # Generate probabilities for all six classes
        class_probabilities = []

        for index, class_name in enumerate(class_names):

            class_probabilities.append({

                "class_name": class_name,

                "probability": round(
                    float(probabilities[index] * 100),
                    2
                )

            })

        # Sort by probability
        class_probabilities.sort(
            key=lambda item: item["probability"],
            reverse=True
        )

        # Return complete analysis
        return jsonify({

            "status": "success",

            "predicted_disease": predicted_disease,

            "confidence": round(confidence, 2),

            "gradcam_image": gradcam_image,

            "class_probabilities": class_probabilities,

            "message": "Prediction and Grad-CAM completed successfully"

        }), 200

    except Exception as e:

        app.logger.exception(
            "Prediction failed"
        )

        return jsonify({

            "error": "Prediction failed",

            "details": str(e)

        }), 500


# ==========================================
# HANDLE LARGE FILE ERROR
# ==========================================

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "error": "Image size must be less than 10 MB"
    }), 413


# ==========================================
# RUN FLASK SERVER
# ==========================================

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )
