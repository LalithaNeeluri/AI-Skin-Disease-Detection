
import os
import json
import tensorflow as tf
import matplotlib.pyplot as plt

from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.layers import GlobalAveragePooling2D, Dense, Dropout
from tensorflow.keras.models import Model, load_model
from tensorflow.keras.callbacks import ModelCheckpoint, CSVLogger

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TRAIN_DIR = os.path.join(BASE_DIR, "..", "dataset", "train")
VAL_DIR = os.path.join(BASE_DIR, "..", "dataset", "val")
MODEL_DIR = os.path.join(BASE_DIR, "models")

os.makedirs(MODEL_DIR, exist_ok=True)

IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32
ADDITIONAL_EPOCHS = 17

BEST_MODEL = os.path.join(MODEL_DIR, "best_skin_model.keras")
LATEST_MODEL = os.path.join(MODEL_DIR, "latest_skin_model.keras")

train_datagen = ImageDataGenerator(
    preprocessing_function=preprocess_input,
    rotation_range=20,
    width_shift_range=0.1,
    height_shift_range=0.1,
    zoom_range=0.15,
    horizontal_flip=True
)

val_datagen = ImageDataGenerator(
    preprocessing_function=preprocess_input
)

train_data = train_datagen.flow_from_directory(
    TRAIN_DIR,
    target_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    shuffle=True
)

val_data = val_datagen.flow_from_directory(
    VAL_DIR,
    target_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    shuffle=False
)

class_names = list(train_data.class_indices.keys())

with open(os.path.join(MODEL_DIR, "class_names.json"), "w") as f:
    json.dump(class_names, f, indent=4)

print("Classes:", class_names)
print("Training images:", train_data.samples)
print("Validation images:", val_data.samples)

# Load yesterday's saved model
if os.path.exists(LATEST_MODEL):
    print("Resuming from latest saved model...")
    model = load_model(LATEST_MODEL)

elif os.path.exists(BEST_MODEL):
    print("Loading yesterday's best trained model...")
    model = load_model(BEST_MODEL)

else:
    print("No saved model found. Creating a new MobileNetV2 model.")

    base_model = MobileNetV2(
        weights="imagenet",
        include_top=False,
        input_shape=(224, 224, 3)
    )

    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.3)(x)
    output = Dense(len(class_names), activation="softmax")(x)

    model = Model(inputs=base_model.input, outputs=output)

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss="categorical_crossentropy",
        metrics=["accuracy"]
    )

# Ensure model output matches dataset classes
if model.output_shape[-1] != len(class_names):
    raise ValueError("Saved model class count does not match dataset.")

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.0001),
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

callbacks = [
    ModelCheckpoint(
        LATEST_MODEL,
        save_best_only=False,
        save_weights_only=False,
        verbose=1
    ),
    ModelCheckpoint(
        BEST_MODEL,
        monitor="val_loss",
        save_best_only=True,
        verbose=1
    ),
    CSVLogger(
        os.path.join(MODEL_DIR, "training_log.csv"),
        append=True
    )
]

history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=ADDITIONAL_EPOCHS,
    callbacks=callbacks
)

model.save(os.path.join(MODEL_DIR, "skin_disease_model.keras"))

plt.figure(figsize=(10, 5))
plt.plot(history.history["accuracy"], label="Training Accuracy")
plt.plot(history.history["val_accuracy"], label="Validation Accuracy")
plt.title("Skin AI - Accuracy")
plt.xlabel("Additional Epoch")
plt.ylabel("Accuracy")
plt.legend()
plt.savefig(os.path.join(MODEL_DIR, "accuracy.png"))
plt.close()

plt.figure(figsize=(10, 5))
plt.plot(history.history["loss"], label="Training Loss")
plt.plot(history.history["val_loss"], label="Validation Loss")
plt.title("Skin AI - Loss")
plt.xlabel("Additional Epoch")
plt.ylabel("Loss")
plt.legend()
plt.savefig(os.path.join(MODEL_DIR, "loss.png"))
plt.close()

print("\nAdditional training completed!")
print("Models saved in:", MODEL_DIR)
