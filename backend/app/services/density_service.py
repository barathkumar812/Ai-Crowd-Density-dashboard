from app.config import DENSITY_THRESHOLDS


def calculate_density(crowd_count: int, frame_area: int) -> dict:
    if frame_area <= 0:
        frame_area = 1

    score = round((crowd_count / frame_area) * 100000, 2)

    if crowd_count <= DENSITY_THRESHOLDS["low"]:
        level = "Low"
    elif crowd_count <= DENSITY_THRESHOLDS["medium"]:
        level = "Medium"
    elif crowd_count <= DENSITY_THRESHOLDS["high"]:
        level = "High"
    else:
        level = "Critical"

    return {
        "density": level,
        "density_score": score,
        "crowd_count": crowd_count,
    }
