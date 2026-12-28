// Préparer un e-mail avec le contenu du formulaire
function envoyerMessage() {
    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;

    // Les champs vides et l'e-mail sont déjà vérifiés par HTML (required, type="email")
    if (message.length < 10) {
        alert("Votre message doit contenir au moins 10 caractères.");
        return false;
    }

    // Sans serveur, les caractères & # % couperaient le message
    var contenu = sujet + message;
    for (var i = 0; i < contenu.length; i++) {
        if (contenu[i] == "&" || contenu[i] == "#" || contenu[i] == "%") {
            alert("Veuillez retirer les caractères & # % du sujet et du message.");
            return false;
        }
    }

    // %0A%0A ajoute deux retours à la ligne dans l'e-mail
    var adresse = "mailto:nour68kammoun@gmail.com"
        + "?subject=" + sujet
        + "&body=" + message + "%0A%0A" + nom + " (" + email + ")";

    open(adresse);

    document.getElementById("retour").textContent =
        "Votre messagerie va s'ouvrir : confirmez l'envoi.";

    return false;   // la page reste affichée
}
