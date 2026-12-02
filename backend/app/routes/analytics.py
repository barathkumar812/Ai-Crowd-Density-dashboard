from flask import Blueprint, jsonify

from app.state import store

analytics_bp = Blueprint("analytics", __name__)


@analytics_bp.route("/api/analytics/summary")
def analytics_summary():
    current = store.current
    history = store.history

    if not current:
        return jsonify({
            "total_sessions": 0,
            "avg_crowd_count": 0,
            "max_crowd_count": 0,
            "alert_rate": 0,
            "density_distribution": {"Low": 0, "Medium": 0, "High": 0, "Critical": 0},
        })

    density_distribution = {"Low": 0, "Medium": 0, "High": 0, "Critical": 0}
    alert_count = 0
    crowd_values = []

    for session in history:
        density_distribution[session.density] = density_distribution.get(session.density, 0) + 1
        crowd_values.append(session.avg_crowd_count)
        if session.anomalies:
            alert_count += 1

    return jsonify({
        "total_sessions": len(history),
        "avg_crowd_count": round(sum(crowd_values) / len(crowd_values), 2) if crowd_values else 0,
        "max_crowd_count": max((s.max_crowd_count for s in history), default=0),
        "alert_rate": round((alert_count / len(history)) * 100, 1) if history else 0,
        "density_distribution": density_distribution,
        "latest": current.to_dict(),
    })


@analytics_bp.route("/api/analytics/history")
def analytics_history():
    return jsonify({
        "sessions": [session.to_dict() for session in store.history],
    })
