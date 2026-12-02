import os

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
OUTPUT_FOLDER = os.path.join(BASE_DIR, "outputs")
HEATMAP_FOLDER = os.path.join(OUTPUT_FOLDER, "heatmaps")
ANNOTATED_FOLDER = os.path.join(OUTPUT_FOLDER, "annotated")
MODEL_PATH = os.path.join(BASE_DIR, "yolov8n.pt")

ALLOWED_EXTENSIONS = {"mp4", "avi", "mov", "mkv", "webm"}
MAX_CONTENT_LENGTH = 200 * 1024 * 1024  # 200 MB

FRAME_SAMPLE_INTERVAL = 5
MAX_FRAMES_TO_PROCESS = 60
CONFIDENCE_THRESHOLD = 0.4

DENSITY_THRESHOLDS = {
    "low": 10,
    "medium": 20,
    "high": 35,
}

OVERCROWDING_THRESHOLD = 20
SPIKE_MULTIPLIER = 1.8
