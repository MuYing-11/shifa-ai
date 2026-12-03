from app.domain.profil import OBJECTIFS, Profil


def test_defauts_egaux_a_l_objectif_standard():
    p = Profil()
    assert p.cible_a_jeun == OBJECTIFS["standard"]["cible"]
    assert p.cible_apres_repas_max == OBJECTIFS["standard"]["apres"]


def test_risque_hypo_et_action_prolongee():
    assert Profil(traitements={"insuline"}).risque_hypo
    assert Profil(traitements={"sulfamides"}).risque_hypo
    assert not Profil(traitements={"regime"}).risque_hypo
    assert not Profil(traitements={"autres_comprimes"}).risque_hypo
    assert Profil(traitements={"sulfamides"}).action_prolongee
    assert not Profil(traitements={"insuline"}).action_prolongee


def test_age():
    assert Profil(annee_naissance=2002).age(2026) == 24
    assert Profil().age(2026) is None


def test_affichage_auto_grand_a_partir_de_65_ans():
    assert Profil(annee_naissance=1950).personnalisation(2026)["affichage"] == "grand"
    assert Profil(annee_naissance=2002).personnalisation(2026)["affichage"] == "standard"
    assert Profil(annee_naissance=2002, affichage="grand").personnalisation(2026)["affichage"] == "grand"


def test_conseils():
    codes = lambda p, n=0: [c["code"] for c in p.personnalisation(2026, n)["conseils"]]
    assert codes(Profil(annee_naissance=2012)) == ["mineur"]
    assert codes(Profil(annee_naissance=2002, vit_seul=True)) == ["ajouter_proche"]
    assert codes(Profil(annee_naissance=2002, vit_seul=True), n=1) == []     # un proche existe déjà
    assert codes(Profil(annee_naissance=2002)) == []