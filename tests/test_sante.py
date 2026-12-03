from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app


def test_sante():
    client = TestClient(create_app(Settings(demo=False)))
    assert client.get("/sante").json() == {"ok": True}