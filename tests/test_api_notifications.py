"""Notifications : le patient reçoit ses rappels, le proche ses alertes ; chacune une seule fois, au bon rôle."""
from datetime import date, datetime

from app.domain.notifications import a_envoyer
from app.domain.plan import Plan, Prise, cle_prise
from app.repository import push as depot_push

ABO = {"endpoint": "https://push.exemple.invalid/abc", "keys": {"p256dh": "cle-publique-du-navigateur", "auth": "secret-auth"}}
MAINTENANT = datetime(2026, 12, 9, 22, 30)
PLAN = {"prises": [{"code": "insuline_soir", "medicament": "Insuline lente", "heures": ["21:00"]}],
        "controles": ["2026-09-10", "2026-12-10"]}


def test_patient_recoit_les_rappels_dus_et_non_faits():
    p = Plan(prises=[Prise("insuline_soir", "Insuline lente", ["21:00"]), Prise("matin", "Metformine", ["08:00"])],
             controles=[date(2026, 12, 10)], depuis=date(2026, 12, 1))
    faites = {cle_prise("insuline_soir", date(2026, 12, 9), "21:00"): "pris"}
    titres = [c["titre"] for _, _, c in a_envoyer(p, "Hédi", [], faites, MAINTENANT, roles=("patient",))]
    assert any("2 h après le dîner" in t for t in titres)
    assert not any("Insuline" in t for t in titres) and not any("Metformine" in t for t in titres)


def test_notifications_une_seule_fois_et_au_bon_role(banc):
    b = banc(maintenant=MAINTENANT)
    pid = b.client.post("/patients", params={"prenom": "Hédi (fictif)"}).json()["id"]
    b.client.put(f"/plan/{pid}", json=PLAN)
    assert b.client.post(f"/push/abonner/{pid}", json={"abonnement": ABO}).json()["ok"]
    code = b.client.post(f"/aidants/{pid}", json={"nom": "Sonia"}).json()["code"]
    abo2 = dict(ABO, endpoint="https://push.exemple.invalid/aidant")
    assert b.client.post("/aidant/abonner", json={"code": code, "abonnement": abo2}).json()["ok"]
    assert b.app.state.tour() > 0
    vers_aidant = [ch for ab, ch in b.envois if ab["endpoint"].endswith("/aidant")]
    assert any("prise non confirmée" in ch["titre"] for ch in vers_aidant) and all(ch["url"] == "/aidant" for ch in vers_aidant)
    assert not any("(fictif)" in ch["titre"] for _, ch in b.envois)
    avant = len(b.envois)
    assert b.app.state.tour() == 0 and len(b.envois) == avant                  # pas de doublon


def test_abonnement_invalide_et_code_aidant_revoque(banc):
    b = banc(maintenant=MAINTENANT)
    pid = b.client.post("/patients").json()["id"]
    assert b.client.post(f"/push/abonner/{pid}", json={"abonnement": {"endpoint": "http://pas-https"}}).status_code == 422
    r = b.client.post(f"/aidants/{pid}", json={"nom": "Sonia"}).json()
    b.client.post("/aidant/abonner", json={"code": r["code"], "abonnement": ABO})
    b.client.post(f"/aidants/{pid}/{r['id']}/revoquer")
    with b.conn() as conn:
        assert depot_push.abonnements(conn, pid, "aidant") == []              # un proche retiré ne reçoit plus rien


def test_abonnement_expire_supprime(banc):
    b = banc(maintenant=MAINTENANT)
    pid = b.client.post("/patients").json()["id"]
    b.client.post(f"/push/abonner/{pid}", json={"abonnement": ABO})
    b.app.state.envoyer = lambda abonnement, charge: False                     # le service répond « n'existe plus »
    b.client.post(f"/push/essai/{pid}")
    with b.conn() as conn:
        assert depot_push.abonnements(conn, pid, "patient") == []


def test_cle_publique_creee_une_fois_et_privee_protegee(banc, tmp_path):
    b = banc()
    cle = b.client.get("/push/cle").json()["cle"]
    assert len(cle) > 80 and b.client.get("/push/cle").json()["cle"] == cle
    prive = tmp_path / "vapid_prive.pem"
    assert prive.exists() and oct(prive.stat().st_mode & 0o777) == "0o600"


MEDECIN = {"nom": "Dr Fictif", "specialite": "Endocrinologie", "email": "dr@exemple.invalid",
           "mot_de_passe": "un-long-mot-de-passe"}
ABO_MEDECIN = dict(ABO, endpoint="https://push.exemple.invalid/medecin")


def _medecin_lie(b, pid):
    from fastapi.testclient import TestClient
    code = b.client.post(f"/medecins/{pid}", json={"nom": "Mon médecin"}).json()["code"]
    medecin = TestClient(b.app, base_url="http://testserver")
    medecin.post("/api/medecin/inscription", json=MEDECIN)
    assert medecin.post("/api/medecin/ajouter-patient", json={"code": code}).json()["ok"]
    return medecin, code


def test_valeur_basse_envoyee_au_proche_et_au_medecin_une_seule_fois(banc):
    b = banc(maintenant=MAINTENANT)
    pid = b.client.post("/patients", params={"prenom": "Hédi"}).json()["id"]
    medecin, _ = _medecin_lie(b, pid)
    assert medecin.post("/api/medecin/abonner", json={"abonnement": ABO_MEDECIN}).json()["ok"]
    code = b.client.post(f"/aidants/{pid}", json={"nom": "Sonia"}).json()["code"]
    b.client.post("/aidant/abonner", json={"code": code, "abonnement": dict(ABO, endpoint="https://push.exemple.invalid/aidant")})
    r = b.client.post(f"/mesures/{pid}", json={"valeur": 0.45, "unite": "g/L", "moment": "autre"}).json()
    assert r["alertes"]
    b.app.state.tour()
    vers_medecin = [ch for ab, ch in b.envois if ab["endpoint"].endswith("/medecin")]
    vers_aidant = [ch for ab, ch in b.envois if ab["endpoint"].endswith("/aidant")]
    assert len(vers_medecin) == 1 and vers_medecin[0]["titre"] == "Hédi : sucre très bas"
    assert "0,45 g/L" in vers_medecin[0]["corps"] and vers_medecin[0]["url"] == f"/medecin/patient/{pid}"
    assert any("sucre bas" in ch["titre"] and "0,45 g/L" in ch["corps"] for ch in vers_aidant)
    avant = len(b.envois)
    b.app.state.tour()
    assert len(b.envois) == avant                                                # pas de doublon
    carte = medecin.get("/api/medecin/patients").json()["patients"][0]
    assert len(carte["alertes"]) == 1 and "très basse" in carte["alertes"][0]


def test_medecin_sans_acces_ne_recoit_plus_rien(banc):
    b = banc(maintenant=MAINTENANT)
    pid = b.client.post("/patients", params={"prenom": "Hédi"}).json()["id"]
    medecin, _ = _medecin_lie(b, pid)
    medecin.post("/api/medecin/abonner", json={"abonnement": ABO_MEDECIN})
    for x in b.client.get(f"/aidants/{pid}").json():              # la liste contient aussi les codes médecin
        b.client.post(f"/aidants/{pid}/{x['id']}/revoquer")
    b.client.post(f"/mesures/{pid}", json={"valeur": 0.45, "unite": "g/L", "moment": "autre"})
    b.app.state.tour()
    assert not [ab for ab, _ in b.envois if ab["endpoint"].endswith("/medecin")]


def test_abonnement_medecin_demande_une_connexion(banc):
    b = banc(maintenant=MAINTENANT)
    assert b.client.post("/api/medecin/abonner", json={"abonnement": ABO_MEDECIN}).status_code in (401, 403)
