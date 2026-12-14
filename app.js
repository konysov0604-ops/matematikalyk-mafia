// Беттерді басқару
const gamePage = document.getElementById("gamePage");
const pageTitle = document.getElementById("pageTitle");
const pageText = document.getElementById("pageText");

// Басты бетке қайту
function goHome() {
    gamePage.style.display = "none";
    document.querySelector(".game-screen").style.display = "block";
}

// Жаңа бетті ашу
function openPage(title, text) {
    document.querySelector(".game-screen").style.display = "none";

    gamePage.style.display = "block";

    pageTitle.textContent = title;
    pageText.textContent = text;
}

// 1. ОЙЫНДЫ БАСТАУ
function startGame() {
    openPage(
        "ОЙЫНҒА ҚОШ КЕЛДІҢ!",
        "Ойын бөлмесіне қосылу үшін келесі кезеңді күтіңіз."
    );
}

// 2. ОЙЫН ЕРЕЖЕСІ
function showRules() {
    openPage(
        "ОЙЫН ЕРЕЖЕСІ",
        "Ойында 10 оқушы қатысады. 2 мафия, 1 детектив, 1 дәрігер және 6 бейбіт тұрғын болады. Ойын кезеңдерін мұғалім басқарады."
    );
}

// 3. МҰҒАЛІМ ПАНЕЛІ
function teacherPanel() {
    openPage(
        "МҰҒАЛІМ ПАНЕЛІ",
        "Бұл бөлімде мұғалім ойын бөлмесін құрады, QR-код шығарады және ойын барысын басқарады."
    );
}

// 4. ДЫБЫС БАТЫРМАСЫ
let soundEnabled = true;

function toggleSound() {
    soundEnabled = !soundEnabled;

    alert(
        soundEnabled
        ? "Дыбыс қосылды"
        : "Дыбыс өшірілді"
    );
}
