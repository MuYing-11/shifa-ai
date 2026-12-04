def g_l(mg: float) -> str:
    """mg/dL -> g/L à la française : 130 -> « 1,30 »."""
    return f"{mg / 100:.2f}".replace(".", ",")