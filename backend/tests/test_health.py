from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.database.session import get_session
from app.main import app

client = TestClient(app)


def test_live_without_database():
    response = client.get("/api/v1/health/live")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_readiness_failure_does_not_leak_details():
    class BrokenSession:
        def execute(self, statement):
            raise OperationalError("secret", {}, Exception("private"))

    app.dependency_overrides[get_session] = lambda: BrokenSession()
    try:
        response = client.get("/api/v1/health/ready")
        assert response.status_code == 503
        assert "secret" not in response.text
        assert response.json()["error"]["code"] == "database_unavailable"
    finally:
        app.dependency_overrides.clear()


def test_readiness_success():
    class Session:
        def execute(self, statement):
            assert str(statement) == "SELECT 1"

    app.dependency_overrides[get_session] = lambda: Session()
    try:
        assert client.get("/api/v1/health/ready").json() == {"status": "ok"}
    finally:
        app.dependency_overrides.clear()
