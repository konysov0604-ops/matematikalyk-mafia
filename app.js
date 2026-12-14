const gamePage = document.getElementById("gamePage");
const pageTitle = document.getElementById("pageTitle");
const pageText = document.getElementById("pageText");

// Басты бетке қайту
function goHome() {
    gamePage.style.display = "none";
    document.querySelector(".game-screen").style.display = "block";
}

// Ортақ бет ашу
function openPage(title, text) {
    document.querySelector(".game-screen").style.display = "none";
    gamePage.style.display = "block";

    pageTitle.textContent = title;
    pageText.textContent = text;

    const oldImage = document.getElementById("rulesImage");
    if (oldImage) oldImage.remove();
}

// ОЙЫНДЫ БАСТАУ
function startGame() {
    openPage(
        "ОЙЫНҒА ҚОШ КЕЛДІҢ!",
        "Ойынға қосылу бөлімі келесі кезеңде жасалады."
    );
}

// ОЙЫН ЕРЕЖЕСІ
function showRules() {
    openPage("ОЙЫН ЕРЕЖЕСІ", "");

    pageText.style.display = "none";

    const img = document.createElement("img");
    img.id = "rulesImage";
    img.src = "1FF95EF3-B66E-44BB-B4AA-6378D01574E8.png";
    img.alt = "Математикалық мафия ойын ережесі";

    img.style.width = "100%";
    img.style.maxWidth = "1200px";
    img.style.display = "block";
    img.style.margin = "20px auto";
    img.style.borderRadius = "12px";

    gamePage.appendChild(img);
}

// МҰҒАЛІМ ПАНЕЛІ
function teacherPanel() {
    openPage(
        "МҰҒАЛІМ ПАНЕЛІ",
        "Ойын басқару панелі келесі кезеңде жасалады."
    );
}

// ДЫБЫС
function toggleSound() {
    alert("Дыбыс функциясын келесі кезеңде қосамыз.");
}
