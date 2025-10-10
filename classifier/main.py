from fastapi import FastAPI, UploadFile, File, Form, BackgroundTasks
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from tensorflow.keras.preprocessing.image import ImageDataGenerator, load_img, img_to_array
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
import numpy as np
import io
from PIL import Image
import os
import asyncio
import threading
import time

app = FastAPI(title="Comprehensive Waste Classification FastAPI")

# Serve static files (like index.html)
app.mount("/static", StaticFiles(directory="static"), name="static")

MODEL_PATH = "model/waste_model.h5"

# Training status tracking
training_status = {
    "is_training": False,
    "status": "Model ready",
    "accuracy": None,
    "error": None
}

# Comprehensive waste classification labels (E/O/R structure)
COMPREHENSIVE_CLASSES = [
    "E-waste",        # Electronic waste
    "Organic-Wet",    # Organic/wet waste  
    "Recyclable-Dry"  # Recyclable/dry waste
]

def auto_train_model():
    """Automatically train the comprehensive waste classification model on startup"""
    
    global training_status
    
    # Check if model already exists
    if os.path.exists(MODEL_PATH):
        print("✅ Model already exists, skipping training")
        training_status["status"] = "Model loaded from existing file"
        return True
    
    # Use original dataset with E/O/R structure
    dataset_path = "dataset"
    train_dir = os.path.join(dataset_path, "TRAIN")
    
    # Check if directories exist
    if not os.path.exists(train_dir):
        print(f"❌ Training directory not found: {train_dir}")
        training_status["status"] = "Dataset not found"
        training_status["error"] = f"Training directory not found: {train_dir}"
        return False

    # Check for E, O, R subdirectories
    e_dir = os.path.join(train_dir, "E")
    o_dir = os.path.join(train_dir, "O") 
    r_dir = os.path.join(train_dir, "R")
    
    if not all(os.path.exists(d) for d in [e_dir, o_dir, r_dir]):
        print("❌ Missing E/, O/, or R/ directories in dataset/TRAIN")
        training_status["status"] = "Incomplete dataset structure"
        training_status["error"] = "Missing E/, O/, or R/ directories"
        return False

    try:
        print("🚀 Auto-training comprehensive waste classifier...")
        training_status["is_training"] = True
        training_status["status"] = "Auto-training comprehensive waste classifier..."
        
        # Ultra-fast settings for under 1 minute training
        IMG_SIZE = (64, 64)  # Small images for speed
        BATCH_SIZE = 128     # Large batch for speed

        # Simple data generators (no augmentation for faster training)
        train_datagen = ImageDataGenerator(
            rescale=1./255,
            validation_split=0.2  # Use 20% for validation
        )

        # Training data from E/O/R structure
        train_data = train_datagen.flow_from_directory(
            train_dir,
            target_size=IMG_SIZE,
            batch_size=BATCH_SIZE,
            class_mode='categorical',
            subset='training'
        )

        # Validation data
        val_data = train_datagen.flow_from_directory(
            train_dir,
            target_size=IMG_SIZE,
            batch_size=BATCH_SIZE,
            class_mode='categorical',
            subset='validation'
        )

        print(f"Found classes: {train_data.class_indices}")
        print(f"Number of training samples: {train_data.samples}")
        print(f"Number of validation samples: {val_data.samples}")

        # Ultra-simple model for super fast training (under 1 minute)
        model = Sequential([
            Conv2D(16, (5,5), activation='relu', input_shape=(64,64,3)),  # Fewer filters, larger kernel
            MaxPooling2D(4,4),  # Aggressive pooling
            Flatten(),
            Dense(32, activation='relu'),  # Small dense layer
            Dense(3, activation='softmax')  # 3 classes: E, O, R
        ])

        model.compile(
            optimizer='adam', 
            loss='categorical_crossentropy', 
            metrics=['accuracy']
        )

        training_status["status"] = "Training ultra-fast comprehensive model... (30-60 seconds)"
        
        # Train for just 1 epoch for ultra-fast results
        history = model.fit(
            train_data, 
            epochs=1,  # Just 1 epoch for speed!
            validation_data=val_data,
            verbose=1,
            steps_per_epoch=20,  # Limit training steps for speed
            validation_steps=10   # Limit validation steps
        )

        # Evaluate on validation set
        val_loss, val_accuracy = model.evaluate(val_data, verbose=0)

        # Save the model
        os.makedirs("model", exist_ok=True)
        model.save(MODEL_PATH)

        training_status["is_training"] = False
        training_status["status"] = f"✅ Auto-training completed! Validation accuracy: {val_accuracy:.2%}"
        training_status["accuracy"] = float(val_accuracy)
        
        print(f"✅ Auto-training completed! Validation accuracy: {val_accuracy:.2%}")
        print("🗂️ Model ready to classify: E-waste, Organic/Wet waste, Recyclable/Dry waste")
        
        return True
        
    except Exception as e:
        print(f"❌ Auto-training failed: {str(e)}")
        training_status["is_training"] = False
        training_status["status"] = f"Auto-training failed: {str(e)}"
        training_status["error"] = str(e)
        return False

@app.on_event("startup")
async def startup_event():
    """Train model automatically when server starts"""
    print("🚀 Starting comprehensive waste classification server...")
    auto_train_model()
    print("🌟 Server ready!")

# ---------- TRAINING STATUS ENDPOINT (for monitoring only) ----------
@app.get("/train_status")
async def get_training_status():
    """Get current training status"""
    return training_status

# ---------- 2️⃣ COMPREHENSIVE PREDICT ENDPOINT ----------
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not os.path.exists(MODEL_PATH):
        return JSONResponse({"error": "Model not trained yet. Please train first."}, status_code=400)

    model = load_model(MODEL_PATH)

    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB")
    image = image.resize((64, 64))  # Match training size
    img_array = img_to_array(image) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)
    predicted_class = np.argmax(prediction, axis=1)[0]
    confidence = float(np.max(prediction))
    
    # Get comprehensive class name
    class_name = COMPREHENSIVE_CLASSES[predicted_class] if predicted_class < len(COMPREHENSIVE_CLASSES) else f"Class {predicted_class}"

    # Add disposal recommendations
    disposal_tips = {
        "E-waste": "♻️ Take to e-waste recycling center or electronics store collection point. Contains valuable materials that can be recovered.",
        "Organic-Wet": "🌱 Compost at home or dispose in organic waste bin. Can be converted to nutrient-rich soil amendment.",
        "Recyclable-Dry": "📦 Clean and place in recycling bin. Includes paper, cardboard, clean plastics, glass, and metals."
    }

    return {
        "predicted_class_index": int(predicted_class),
        "predicted_class_name": class_name,
        "confidence": confidence,
        "disposal_tip": disposal_tips.get(class_name, "Please dispose responsibly according to local guidelines."),
        "classification_type": "Comprehensive Waste Classification (Dry/Wet/E-waste)"
    }

# ---------- 3️⃣ CAMERA UI ----------
@app.get("/", response_class=HTMLResponse)
def home():
    with open("static/index.html", "r", encoding="utf-8") as f:
        html = f.read()
    return HTMLResponse(content=html)
