from flask import Blueprint, jsonify

from app.state import store

monitoring_bp = Blueprint("monitoring", __name__)


@monitoring_bp.route("/api/monitoring/live")
def live_monitoring():
    current = store.current
    if not current:
        return jsonify({
            "active": False,
            "message": "No video processed yet",
            **store.status_payload(),
        })

    return jsonify({
        "active": True,
        "filename": current.filename,
        "timeline": current.timeline,
        **store.status_payload(),
    })
