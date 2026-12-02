import os
import uuid
from werkzeug.utils import secure_filename

from app.config import ALLOWED_EXTENSIONS, UPLOAD_FOLDER, HEATMAP_FOLDER, ANNOTATED_FOLDER


def ensure_directories() -> None:
    for folder in (UPLOAD_FOLDER, HEATMAP_FOLDER, ANNOTATED_FOLDER):
        os.makedirs(folder, exist_ok=True)


def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def save_upload(file_storage) -> tuple[str, str]:
    original_name = secure_filename(file_storage.filename or "video.mp4")
    session_id = uuid.uuid4().hex[:12]
    name, ext = os.path.splitext(original_name)
    stored_name = f"{session_id}_{name}{ext or '.mp4'}"
    filepath = os.path.join(UPLOAD_FOLDER, stored_name)
    file_storage.save(filepath)
    return session_id, filepath
