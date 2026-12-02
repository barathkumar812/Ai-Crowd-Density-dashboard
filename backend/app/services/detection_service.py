from ultralytics import YOLO

from app.config import CONFIDENCE_THRESHOLD, MODEL_PATH

_model: YOLO | None = None


def get_model() -> YOLO:
    global _model
    if _model is None:
        _model = YOLO(MODEL_PATH)
    return _model


def detect_persons(frame):
    model = get_model()
    results = model(frame, verbose=False)
    detections = []

    for result in results:
        if result.boxes is None:
            continue
        for box in result.boxes:
            cls = int(box.cls[0])
            conf = float(box.conf[0])
            if cls != 0 or conf < CONFIDENCE_THRESHOLD:
                continue
            x1, y1, x2, y2 = box.xyxy[0].tolist()
            cx = (x1 + x2) / 2
            cy = (y1 + y2) / 2
            detections.append({
                "bbox": [int(x1), int(y1), int(x2), int(y2)],
                "centroid": [cx, cy],
                "confidence": round(conf, 3),
            })

    return detections
