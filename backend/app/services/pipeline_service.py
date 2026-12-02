from app.services.anomaly_service import detect_anomalies, primary_anomaly
from app.services.density_service import calculate_density
from app.services.heatmap_service import generate_annotated_frame, generate_heatmap
from app.services.video_service import sample_frames
from app.state import AnalysisResult


def process_video(session_id: str, filename: str, video_path: str) -> AnalysisResult:
    frames_data = sample_frames(video_path)
    timeline = [
        {
            "frame_index": item["frame_index"],
            "count": item["count"],
        }
        for item in frames_data
    ]

    counts = [item["count"] for item in frames_data]
    latest_count = counts[-1]
    avg_count = round(sum(counts) / len(counts), 2)
    max_count = max(counts)

    height, width = frames_data[-1]["frame"].shape[:2]
    density_info = calculate_density(latest_count, height * width)
    anomalies = detect_anomalies(timeline)
    anomaly_label = primary_anomaly(anomalies)

    if anomalies:
        status = "Alert"
    elif latest_count > 0:
        status = "Processed"
    else:
        status = "Ready"

    heatmap_url = generate_heatmap(frames_data, session_id)
    annotated_url = generate_annotated_frame(frames_data, session_id)

    return AnalysisResult(
        session_id=session_id,
        filename=filename,
        crowd_count=latest_count,
        avg_crowd_count=avg_count,
        max_crowd_count=max_count,
        density=density_info["density"],
        density_score=density_info["density_score"],
        status=status,
        anomaly=anomaly_label,
        anomalies=anomalies,
        frames_processed=len(frames_data),
        heatmap_url=heatmap_url,
        annotated_url=annotated_url,
        timeline=timeline,
    )
