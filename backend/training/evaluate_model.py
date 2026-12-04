
import os
import json
import numpy as np
import tensorflow as tf
import matplotlib.pyplot as plt

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)

# Project paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TEST_DIR = os.path.join(BASE_DIR, "..", "dataset", "test")
MODEL_DIR = os.path.join(BASE_DIR, "models")

MODEL_PATH = os.path.join(MODEL_DIR, "best_skin_model.keras")
CLASS_PATH = os.path.join(MODEL_DIR, "class_names.json")

# Image settings (same as training)
IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32

print("Loading class names...")

with open(CLASS_PATH, "r") as f:
    class_names = json.load(f)

# Load test dataset without augmentation
test_datagen = ImageDataGenerator(
    preprocessing_function=preprocess_input
)

test_data = test_datagen.flow_from_directory(
    TEST_DIR,
    target_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    shuffle=False
)

# Verify class order
test_classes = [
    name for name, index in
    sorted(test_data.class_indices.items(), key=lambda item: item[1])
]

if class_names != test_classes:
    raise ValueError(
        f"Class order mismatch!\n"
        f"Saved classes: {class_names}\n"
        f"Test classes: {test_classes}"
    )

print("\nDataset classes:", class_names)
print("Total test images:", test_data.samples)

# Load trained model
print("\nLoading best trained MobileNetV2 model...")

model = load_model(MODEL_PATH)

if model.output_shape[-1] != len(class_names):
    raise ValueError("Model output does not match number of classes.")

print("Model loaded successfully!")

# Evaluate model
print("\nEvaluating on actual test images...")

test_data.reset()

loss, keras_accuracy = model.evaluate(
    test_data,
    verbose=1
)

# Generate predictions
test_data.reset()

predictions = model.predict(
    test_data,
    verbose=1
)

y_pred = np.argmax(predictions, axis=1)
y_true = test_data.classes

# Calculate actual metrics
accuracy = accuracy_score(y_true, y_pred)

precision = precision_score(
    y_true, y_pred,
    average="weighted",
    zero_division=0
)

recall = recall_score(
    y_true, y_pred,
    average="weighted",
    zero_division=0
)

f1 = f1_score(
    y_true, y_pred,
    average="weighted",
    zero_division=0
)

print("\n========== ACTUAL TEST RESULTS ==========")
print(f"Test Accuracy : {accuracy * 100:.2f}%")
print(f"Precision     : {precision * 100:.2f}%")
print(f"Recall        : {recall * 100:.2f}%")
print(f"F1 Score      : {f1 * 100:.2f}%")
print(f"Test Loss     : {loss:.4f}")

# Class-wise report
report = classification_report(
    y_true,
    y_pred,
    target_names=class_names,
    output_dict=True,
    zero_division=0
)

print("\n========== CLASSIFICATION REPORT ==========")

print(
    classification_report(
        y_true,
        y_pred,
        target_names=class_names,
        zero_division=0
    )
)

# Save results
results = {
    "test_images": int(test_data.samples),
    "classes": class_names,
    "accuracy": float(accuracy),
    "keras_accuracy": float(keras_accuracy),
    "precision_weighted": float(precision),
    "recall_weighted": float(recall),
    "f1_weighted": float(f1),
    "test_loss": float(loss),
    "classification_report": report
}

results_path = os.path.join(
    MODEL_DIR,
    "evaluation_results.json"
)

with open(results_path, "w") as f:
    json.dump(results, f, indent=4)

# Save confusion matrix
cm = confusion_matrix(
    y_true,
    y_pred,
    labels=list(range(len(class_names)))
)

fig, ax = plt.subplots(figsize=(12, 10))

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=class_names
)

display.plot(
    ax=ax,
    cmap="Blues",
    xticks_rotation=45,
    values_format="d"
)

plt.title("Skin AI - Actual Test Confusion Matrix")
plt.tight_layout()

plt.savefig(
    os.path.join(MODEL_DIR, "confusion_matrix.png"),
    dpi=300
)

plt.close()

print("\nEvaluation completed successfully!")
print("Results saved:", results_path)
print("Confusion matrix saved in:", MODEL_DIR)
