
import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

if not MONGO_URI:
    print("MongoDB URI not found. Check your .env file.")

else:
    try:
        client = MongoClient(
            MONGO_URI,
            serverSelectionTimeoutMS=10000
        )

        # Test database connection
        client.admin.command("ping")

        print("MongoDB Atlas connected successfully!")

        db = client["skin_ai"]

        print("Database name:", db.name)

        client.close()

    except Exception as error:
        print("MongoDB connection failed:")
        print(error)
