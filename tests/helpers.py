from datetime import datetime, timedelta

NOW = datetime(2026, 12, 1, 20, 0)


def mk(i, jours_avant, h, mg, moment, **kw):
    d = (NOW - timedelta(days=jours_avant)).replace(hour=h, minute=0)
    return {"id": f"m{i}", "date": d, "mg": mg, "moment": moment, **kw}


def patient_hedi():
    """Fictif. Insuline lente + metformine. Réveils élevés, 2 hypos dont une la nuit, un repas sauté."""
    L, i = [], 0
    for j in range(1, 11):                       # 10 jours : réveil haut, soir correct
        i += 1; L.append(mk(i, j, 7, 150 + 5 * (j % 4), "a_jeun"))
        i += 1; L.append(mk(i, j, 20, 190 if j % 2 else 120, "apres_repas"))
    i += 1; L.append(mk(i, 3, 3, 52, "nuit", symptomes=True))
    i += 1; L.append(mk(i, 5, 15, 66, "avant_repas", contexte={"repas_saute"}))
    return L