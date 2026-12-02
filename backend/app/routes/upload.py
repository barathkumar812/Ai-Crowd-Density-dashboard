from flask import Blueprint, jsonify, request

from app.services.pipeline_service import process_video
from app.state import store
from app.utils.file_utils import allowed_file, save_upload

upload_bp = Blueprint("upload", __name__)


@upload_bp.route("/api/upload", methods=["POST"])
def upload_video():
    if "video" not in request.files:
        return jsonify({"error": "No video uploaded"}), 400

    video = request.files["video"]
    if not video.filename:
        return jsonify({"error": "Empty filename"}), 400

    if not allowed_file(video.filename):
        return jsonify({"error": "Unsupported video format"}), 400

    try:
        session_id, filepath = save_upload(video)
        result = process_video(session_id, video.filename, filepath)
        store.save(result)
        return jsonify(result.to_dict())
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    except Exception as exc:
        return jsonify({"error": f"Processing failed: {exc}"}), 500
