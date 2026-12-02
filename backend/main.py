
import os
import io
import jwt

from datetime import datetime, timedelta, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image
from pymongo import MongoClient
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB connection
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

# Test database connection
client.admin.command("ping")
print("MongoDB Atlas connected successfully!")


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to Skin AI Backend!",
        "status": "Running successfully"
    })


# Health route
@app.route("/health")
def health():
    return jsonify({"status": "healthy"})


# REGISTER API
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
        return jsonify({"message": "Name is too long"}), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"message": "Enter a valid email address"}), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    # Check whether user already exists
    if users_collection.find_one({"email": email}):
        return jsonify({
            "message": "Email is already registered"
        }), 409

    # Securely hash password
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


# LOGIN API
@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = users_collection.find_one({"email": email})

    if not user or not check_password_hash(
        user["password"], password
    ):
        return jsonify({
            "message": "Invalid email or password"
        }), 401

    # Generate login token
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


# IMAGE UPLOAD API - Existing functionality
@app.route("/upload", methods=["POST"])
def upload_image():

    if "file" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["file"]

    try:
        image = Image.open(io.BytesIO(file.read()))
        image.verify()
    except Exception:
        return jsonify({"error": "Invalid image file"}), 400

    return jsonify({
        "filename": file.filename,
        "message": "Image uploaded successfully",
        "status": "success"
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
