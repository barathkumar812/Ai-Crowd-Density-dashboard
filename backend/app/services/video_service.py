import cv2

from app.config import FRAME_SAMPLE_INTERVAL, MAX_FRAMES_TO_PROCESS
from app.services.detection_service import detect_persons


def sample_frames(video_path: str):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise ValueError("Unable to open video file")

    frame_index = 0
    sampled_index = 0
    frames_data = []

    while sampled_index < MAX_FRAMES_TO_PROCESS:
        ret, frame = cap.read()
        if not ret:
            break

        if frame_index % FRAME_SAMPLE_INTERVAL == 0:
            detections = detect_persons(frame)
            frames_data.append({
                "frame_index": frame_index,
                "sample_index": sampled_index,
                "detections": detections,
                "count": len(detections),
                "frame": frame.copy(),
            })
            sampled_index += 1

        frame_index += 1

    cap.release()

    if not frames_data:
        raise ValueError("No frames could be read from video")

    return frames_data
