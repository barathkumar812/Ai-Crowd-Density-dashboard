from app.routes.health import health_bp
from app.routes.upload import upload_bp
from app.routes.monitoring import monitoring_bp
from app.routes.analytics import analytics_bp
from app.routes.heatmap import heatmap_bp
from app.routes.anomaly import anomaly_bp

ALL_BLUEPRINTS = [
    health_bp,
    upload_bp,
    monitoring_bp,
    analytics_bp,
    heatmap_bp,
    anomaly_bp,
]
