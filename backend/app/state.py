from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone
from threading import Lock
from typing import Any


@dataclass
class AnalysisResult:
    session_id: str
    filename: str
    crowd_count: int = 0
    avg_crowd_count: float = 0.0
    max_crowd_count: int = 0
    density: str = "Low"
    density_score: float = 0.0
    status: str = "Ready"
    anomaly: str = "None"
    anomalies: list = field(default_factory=list)
    frames_processed: int = 0
    heatmap_url: str | None = None
    annotated_url: str | None = None
    timeline: list = field(default_factory=list)
    created_at: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class AnalysisStore:
    def __init__(self):
        self._lock = Lock()
        self._current: AnalysisResult | None = None
        self._history: list[AnalysisResult] = []
        self._alerts: list[dict] = []

    @property
    def current(self) -> AnalysisResult | None:
        with self._lock:
            return self._current

    @property
    def alerts(self) -> list[dict]:
        with self._lock:
            return list(self._alerts)

    @property
    def history(self) -> list[AnalysisResult]:
        with self._lock:
            return list(self._history)

    def save(self, result: AnalysisResult) -> None:
        with self._lock:
            self._current = result
            self._history.insert(0, result)
            self._history = self._history[:50]
            for alert in result.anomalies:
                self._alerts.insert(0, {
                    **alert,
                    "session_id": result.session_id,
                    "filename": result.filename,
                    "timestamp": result.created_at,
                })
            self._alerts = self._alerts[:100]

    def status_payload(self) -> dict[str, Any]:
        current = self.current
        if not current:
            return {
                "crowd_count": 0,
                "density": "Low",
                "density_score": 0.0,
                "status": "Ready",
                "anomaly": "None",
                "session_id": None,
            }
        return {
            "crowd_count": current.crowd_count,
            "avg_crowd_count": current.avg_crowd_count,
            "max_crowd_count": current.max_crowd_count,
            "density": current.density,
            "density_score": current.density_score,
            "status": current.status,
            "anomaly": current.anomaly,
            "session_id": current.session_id,
            "frames_processed": current.frames_processed,
            "heatmap_url": current.heatmap_url,
            "annotated_url": current.annotated_url,
        }


store = AnalysisStore()
