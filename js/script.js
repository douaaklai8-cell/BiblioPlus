/* BiblioPlus - JavaScript avec les notions du cours */

// Recherche et filtrage des livres dans le catalogue
let champRecherche = document.getElementById("recherche");
let choixCategorie = document.getElementById("categorie");

function filtrerLivres() {
    let cartes = document.getElementsByClassName("book-card");
    let recherche = champRecherche.value.toLowerCase();
    let categorie = choixCategorie.value;
    let nombre = 0;

    for (let i = 0; i < cartes.length; i++) {
        let titre = cartes[i].getAttribute("data-title");
        let type = cartes[i].getAttribute("data-category");
        let titreCorrespond = titre.indexOf(recherche) !== -1;
        let categorieCorrespond = (categorie === "tous" || categorie === type);

        if (titreCorrespond && categorieCorrespond) {
            cartes[i].style.display = "block";
            nombre++;
        } else {
            cartes[i].style.display = "none";
        }
    }

    document.getElementById("compteur").innerText = nombre + " livre(s) trouvé(s)";

    if (nombre === 0) {
        document.getElementById("aucun-resultat").style.display = "block";
    } else {
        document.getElementById("aucun-resultat").style.display = "none";
    }
}

if (champRecherche !== null && choixCategorie !== null) {
    champRecherche.addEventListener("keyup", filtrerLivres);
    choixCategorie.addEventListener("change", filtrerLivres);
}

// Boutons de demande d'emprunt
let boutonsEmprunt = document.getElementsByClassName("borrow-btn");
for (let i = 0; i < boutonsEmprunt.length; i++) {
    boutonsEmprunt[i].addEventListener("click", function () {
        alert("Votre demande d'emprunt a été prise en compte (simulation). Pensez à vous inscrire auprès de la bibliothèque.");
    });
}

// Vérification du formulaire d'inscription
let formulaireInscription = document.getElementById("form-inscription");
if (formulaireInscription !== null) {
    formulaireInscription.addEventListener("submit", function (event) {
        event.preventDefault();
        let nom = document.getElementById("nom").value;
        let motDePasse = document.getElementById("motdepasse").value;
        let confirmation = document.getElementById("confirmation").value;
        let erreur = document.getElementById("erreur-inscription");

        if (nom.length < 3) {
            erreur.innerText = "Veuillez saisir un nom complet (3 caractères minimum).";
        } else if (motDePasse.length < 6) {
            erreur.innerText = "Le mot de passe doit contenir au moins 6 caractères.";
        } else if (motDePasse !== confirmation) {
            erreur.innerText = "Les deux mots de passe ne sont pas identiques.";
        } else {
            erreur.style.color = "#315b43";
            erreur.innerText = "Inscription validée ! (Démonstration : aucune donnée n'est enregistrée.)";
            document.getElementById("nom").value = "";
            document.getElementById("email").value = "";
            document.getElementById("motdepasse").value = "";
            document.getElementById("confirmation").value = "";
        }
    });
}

// Vérification simple du formulaire de connexion
let formulaireConnexion = document.getElementById("form-connexion");
if (formulaireConnexion !== null) {
    formulaireConnexion.addEventListener("submit", function (event) {
        event.preventDefault();
        let email = document.getElementById("email-connexion").value;
        let motDePasse = document.getElementById("password-connexion").value;
        let erreur = document.getElementById("erreur-connexion");

        if (email === "" || motDePasse === "") {
            erreur.innerText = "Veuillez remplir tous les champs.";
        } else {
            erreur.style.color = "#315b43";
            erreur.innerText = "Formulaire vérifié. La connexion réelle nécessite un serveur.";
        }
    });
}

// Vérification du formulaire de contact
let formulaireContact = document.getElementById("form-contact");
if (formulaireContact !== null) {
    formulaireContact.addEventListener("submit", function (event) {
        event.preventDefault();
        let nom = document.getElementById("contact-nom").value;
        let email = document.getElementById("contact-email").value;
        let message = document.getElementById("message").value;
        let erreur = document.getElementById("erreur-contact");

        if (nom === "" || email === "" || message === "") {
            erreur.innerText = "Veuillez remplir tous les champs obligatoires.";
        } else {
            alert("Merci " + nom + " ! Votre message a été vérifié (simulation).");
            document.getElementById("contact-nom").value = "";
            document.getElementById("contact-email").value = "";
            document.getElementById("message").value = "";
            erreur.innerText = "";
        }
    });
}
