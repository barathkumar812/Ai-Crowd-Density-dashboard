from flask import Blueprint, jsonify, request

from app.services.anomaly_service import detect_anomalies
from app.state import store

anomaly_bp = Blueprint("anomaly", __name__)


@anomaly_bp.route("/api/anomaly/alerts")
def anomaly_alerts():
    limit = request.args.get("limit", default=20, type=int)
    return jsonify({
        "alerts": store.alerts[:limit],
        "total": len(store.alerts),
    })


@anomaly_bp.route("/api/anomaly/detect", methods=["POST"])
def anomaly_detect():
    payload = request.get_json(silent=True) or {}
    timeline = payload.get("timeline")

    if timeline is None:
        current = store.current
        if not current:
            return jsonify({"error": "No analysis data available"}), 404
        timeline = current.timeline

    alerts = detect_anomalies(timeline)
    return jsonify({
        "alerts": alerts,
        "count": len(alerts),
    })
