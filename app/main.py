from fastapi import FastAPI

from app.config import Settings


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or Settings()
    app = FastAPI(title="Shifa AI API")
    app.state.settings = settings

    @app.get("/sante")
    def sante():
        return {"ok": True}

    return app