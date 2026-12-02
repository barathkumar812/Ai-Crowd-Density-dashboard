from flask import Blueprint, jsonify

from app.state import store

health_bp = Blueprint("health", __name__)


@health_bp.route("/")
def home():
    return jsonify({"message": "AI Crowd Density Backend Running"})


@health_bp.route("/api/health")
def health():
    return jsonify({"status": "ok", "service": "crowd-density-api"})


@health_bp.route("/api/status")
def status():
    return jsonify(store.status_payload())
