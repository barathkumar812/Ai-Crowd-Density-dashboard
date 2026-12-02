import os

import cv2
import numpy as np

from app.config import ANNOTATED_FOLDER, HEATMAP_FOLDER


def generate_heatmap(frames_data, session_id: str) -> str:
    reference = frames_data[-1]["frame"]
    height, width = reference.shape[:2]
    accumulation = np.zeros((height, width), dtype=np.float32)

    for frame_data in frames_data:
        for detection in frame_data["detections"]:
            cx, cy = detection["centroid"]
            cv2.circle(
                accumulation,
                (int(cx), int(cy)),
                radius=25,
                color=1.0,
                thickness=-1,
            )

    accumulation = cv2.GaussianBlur(accumulation, (0, 0), sigmaX=21, sigmaY=21)
    normalized = cv2.normalize(accumulation, None, 0, 255, cv2.NORM_MINMAX)
    colored = cv2.applyColorMap(normalized.astype(np.uint8), cv2.COLORMAP_JET)
    overlay = cv2.addWeighted(reference, 0.45, colored, 0.55, 0)

    filename = f"{session_id}_heatmap.jpg"
    filepath = os.path.join(HEATMAP_FOLDER, filename)
    cv2.imwrite(filepath, overlay)
    return f"/api/outputs/heatmaps/{filename}"


def generate_annotated_frame(frames_data, session_id: str) -> str:
    last_frame = frames_data[-1]["frame"].copy()
    detections = frames_data[-1]["detections"]

    for detection in detections:
        x1, y1, x2, y2 = detection["bbox"]
        cv2.rectangle(last_frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
        label = f"person {detection['confidence']:.2f}"
        cv2.putText(
            last_frame,
            label,
            (x1, max(y1 - 8, 0)),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.5,
            (0, 255, 0),
            1,
            cv2.LINE_AA,
        )

    filename = f"{session_id}_annotated.jpg"
    filepath = os.path.join(ANNOTATED_FOLDER, filename)
    cv2.imwrite(filepath, last_frame)
    return f"/api/outputs/annotated/{filename}"
