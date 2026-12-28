// Les bonnes réponses, dans l'ordre des questions
var bonnesReponses = [
    "Sfax",
    "2023",
    "Lycée Fadhel Ben Achour",
    "Business Intelligence",
    "Djagora Foundation",
    "L'adéquation formation–emploi",
    "Informatique",
    "Club Microsoft Tech",
    "Arabe",
    "Tunisie"
];

// Retourne la valeur du bouton radio coché, ou "" si aucun
function reponseChoisie(numero) {
    var choix = document.getElementById("quiz")["q" + numero];

    for (var i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            return choix[i].value;
        }
    }
    return "";
}

// Question 11 : les trois premières cases doivent être cochées, pas la 4e
function corrigerClubs() {
    var cases = document.getElementById("quiz")["q11"];
    var correction = document.getElementById("correction11");

    if (cases[0].checked && cases[1].checked && cases[2].checked && !cases[3].checked) {
        correction.textContent = "✔ Correct : les trois clubs";
        correction.style.color = "#2E7D4F";
        return 1;
    }
    correction.textContent = "✘ Incorrect. Bonnes réponses : SOS Villages d'Enfants, IDER et Microsoft Tech";
    correction.style.color = "#B3261E";
    return 0;
}

// Au moins une case de la question 11 est-elle cochée ?
function clubCoche() {
    var cases = document.getElementById("quiz")["q11"];
    for (var i = 0; i < cases.length; i++) {
        if (cases[i].checked) {
            return true;
        }
    }
    return false;
}

// Calculer la note et afficher la correction
function corrigerQuiz() {
    // 1) Vérifier que toutes les questions ont une réponse
    for (var n = 1; n <= bonnesReponses.length; n++) {
        if (reponseChoisie(n) == "") {
            alert("Veuillez répondre à la question " + n + ".");
            return;
        }
    }

    if (!clubCoche()) {
        alert("Veuillez répondre à la question 11.");
        return;
    }

    // 2) Comparer chaque réponse avec la bonne réponse
    var score = 0;

    for (var n = 1; n <= bonnesReponses.length; n++) {
        var correction = document.getElementById("correction" + n);
        var bonne = bonnesReponses[n - 1];   // un tableau commence à 0

        if (reponseChoisie(n) == bonne) {
            score++;
            correction.textContent = "✔ Correct : " + bonne;
            correction.style.color = "#2E7D4F";
        } else {
            correction.textContent = "✘ Incorrect. Bonne réponse : " + bonne;
            correction.style.color = "#B3261E";
        }
    }

    score = score + corrigerClubs();

    // 3) Afficher le score
    document.getElementById("score").textContent =
        "Votre note : " + score + " / " + (bonnesReponses.length + 1);
}

// Effacer la correction (les réponses sont vidées par le bouton reset)
function effacerCorrection() {
    for (var n = 1; n <= bonnesReponses.length; n++) {
        document.getElementById("correction" + n).textContent = "";
    }
    document.getElementById("correction11").textContent = "";
    document.getElementById("score").textContent = "";
}

document.getElementById("valider").addEventListener("click", corrigerQuiz);
document.getElementById("recommencer").addEventListener("click", effacerCorrection);
