from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="SHIFA_", extra="ignore")

    demo: bool = False                      # secure by default
    exiger_relecture: bool = True
    db_path: Path = Path("shifa.db")
    dossier_cles: Path = Path(".")