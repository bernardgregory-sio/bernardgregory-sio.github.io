function verifierFormulaire() {

    
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;

    if (nom === "" || prenom === "") {
        alert("Nom et prénom obligatoires");
        return false;
    }

    
    let civilite = document.getElementsByName("civilite");
    let civiliteChoisie = false;

    for (let i = 0; i < civilite.length; i++) {
        if (civilite[i].checked) {
            civiliteChoisie = true;
        }
    }

    if (!civiliteChoisie) {
        alert("Veuillez choisir une civilité");
        return false;
    }

    
    let nat = document.getElementById("nationalite").value;
    if (nat === "") {
        alert("Veuillez choisir une nationalité");
        return false;
    }

    
    let mdp = document.getElementById("mdp").value;
    let mdp2 = document.getElementById("mdp2").value;

    if (mdp.length < 8) {
        alert("Mot de passe : minimum 8 caractères");
        return false;
    }

    let minuscule = false;
    let majuscule = false;
    let chiffre = false;
    let special = false;
    let caracteresSpeciaux = "!@#$%.";

    for (let i = 0; i < mdp.length; i++) {
        let c = mdp[i];

        if (c >= 'a' && c <= 'z') minuscule = true;
        else if (c >= 'A' && c <= 'Z') majuscule = true;
        else if (c >= '0' && c <= '9') chiffre = true;
        else if (caracteresSpeciaux.includes(c)) special = true;
    }

    if (!minuscule || !majuscule || !chiffre || !special) {
        alert("Mot de passe invalide (minuscule, majuscule, chiffre, caractère spécial)");
        return false;
    }

    if (mdp !== mdp2) {
        alert("Les mots de passe ne correspondent pas");
        return false;
    }

    
    let email = document.getElementById("email").value;
    let positionArobase = email.indexOf("@");

    if (positionArobase === -1) {
        alert("Email invalide");
        return false;
    }

    let partieGauche = email.substring(0, positionArobase);
    let partieDroite = email.substring(positionArobase + 1);

    if (partieGauche.length === 0) {
        alert("Email invalide");
        return false;
    }

    let domainesAutorises = ["com", "fr", "net"];
    let extension = partieDroite.split(".").pop();

    if (!domainesAutorises.includes(extension)) {
        alert("Domaine email invalide");
        return false;
    }


    let sports = document.getElementsByClassName("sport");
    let nbCoches = 0;

    for (let i = 0; i < sports.length; i++) {
        if (sports[i].checked) {
            nbCoches++;
        }
    }

    if (nbCoches < 2) {
        alert("Veuillez choisir au moins 2 centres d'intérêt");
        return false;
    }

    alert("Formulaire validé");
    return true;
}
