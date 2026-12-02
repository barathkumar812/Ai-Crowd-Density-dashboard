from flask import Flask

from app.config import MAX_CONTENT_LENGTH
from app.extensions import cors
from app.routes import ALL_BLUEPRINTS
from app.utils.file_utils import ensure_directories


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = MAX_CONTENT_LENGTH

    ensure_directories()
    cors.init_app(app)

    for blueprint in ALL_BLUEPRINTS:
        app.register_blueprint(blueprint)

    return app
