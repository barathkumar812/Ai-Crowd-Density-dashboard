from app.config import OVERCROWDING_THRESHOLD, SPIKE_MULTIPLIER


def detect_anomalies(timeline: list[dict]) -> list[dict]:
    alerts = []
    counts = [entry["count"] for entry in timeline]

    if not counts:
        return alerts

    latest = counts[-1]
    avg = sum(counts) / len(counts)
    peak = max(counts)

    if latest > OVERCROWDING_THRESHOLD:
        alerts.append({
            "type": "overcrowding",
            "severity": "high",
            "message": f"Overcrowding detected: {latest} people in frame",
            "value": latest,
            "threshold": OVERCROWDING_THRESHOLD,
        })

    if len(counts) >= 3 and latest > avg * SPIKE_MULTIPLIER:
        alerts.append({
            "type": "sudden_spike",
            "severity": "medium",
            "message": f"Sudden crowd spike: {latest} vs avg {avg:.1f}",
            "value": latest,
            "average": round(avg, 2),
        })

    if peak > OVERCROWDING_THRESHOLD * 1.5:
        alerts.append({
            "type": "sustained_pressure",
            "severity": "high",
            "message": f"Sustained high density peak at {peak} people",
            "value": peak,
        })

    return alerts


def primary_anomaly(alerts: list[dict]) -> str:
    if not alerts:
        return "None"
    return alerts[0]["message"]
