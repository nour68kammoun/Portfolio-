// Ouvrir ou fermer le menu sur tablette et téléphone
function ouvrirMenu() {
    var menu = document.getElementById("menu");

    if (menu.style.display == "flex") {
        menu.style.display = "";        // on revient au style du fichier CSS
    } else {
        menu.style.display = "flex";    // on affiche le menu
    }
}

// Au clic sur le bouton, on appelle la fonction
document.getElementById("bouton-menu").addEventListener("click", ouvrirMenu);
