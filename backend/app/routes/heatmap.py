from flask import Blueprint, jsonify, send_from_directory

from app.config import HEATMAP_FOLDER, ANNOTATED_FOLDER
from app.state import store

heatmap_bp = Blueprint("heatmap", __name__)


@heatmap_bp.route("/api/heatmap/latest")
def latest_heatmap():
    current = store.current
    if not current or not current.heatmap_url:
        return jsonify({"error": "No heatmap available"}), 404

    return jsonify({
        "session_id": current.session_id,
        "heatmap_url": current.heatmap_url,
        "annotated_url": current.annotated_url,
        "crowd_count": current.crowd_count,
        "density": current.density,
        "frames_processed": current.frames_processed,
    })


@heatmap_bp.route("/api/outputs/heatmaps/<path:filename>")
def serve_heatmap(filename):
    return send_from_directory(HEATMAP_FOLDER, filename)


@heatmap_bp.route("/api/outputs/annotated/<path:filename>")
def serve_annotated(filename):
    return send_from_directory(ANNOTATED_FOLDER, filename)
