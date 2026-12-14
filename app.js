// ===================================
// SUPABASE БАЙЛАНЫСЫ
// ===================================

const SUPABASE_URL = "https://yoqwmeajegflijrmpppp.supabase.co";

const SUPABASE_KEY = "sb_publishable_ZJKk17rJHnfK86yZhqJhPA_77u96qo7";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ===================================
// САЙТТЫҢ НЕГІЗГІ КОДЫ
// ===================================

const gamePage = document.getElementById("gamePage");
const pageTitle = document.getElementById("pageTitle");
const pageText = document.getElementById("pageText");const gamePage = document.getElementById("gamePage");
const pageTitle = document.getElementById("pageTitle");
const pageText = document.getElementById("pageText");

function goHome() {
    gamePage.style.display = "none";
    document.querySelector(".game-screen").style.display = "block";

    pageTitle.style.display = "block";
    pageText.style.display = "block";
    gamePage.querySelector("button").style.display = "inline-block";
}

function openPage(title, text) {
    document.querySelector(".game-screen").style.display = "none";
    gamePage.style.display = "block";

    pageTitle.textContent = title;
    pageText.textContent = text;
    pageTitle.style.display = "block";
    pageText.style.display = "block";
    gamePage.querySelector("button").style.display = "inline-block";

    const oldImage = document.getElementById("rulesImage");
    if (oldImage) oldImage.remove();
}

function startGame() {
    openPage(
        "ОЙЫНҒА ҚОШ КЕЛДІҢ!",
        "Ойынға қосылу бөлімі келесі кезеңде жасалады."
    );
}

function showRules() {
    openPage("ОЙЫН ЕРЕЖЕСІ", "");

    pageTitle.style.display = "none";
    pageText.style.display = "none";
    gamePage.querySelector("button").style.display = "none";

    const wrapper = document.createElement("div");
    wrapper.style.position = "relative";
    wrapper.style.width = "100%";
    wrapper.style.maxWidth = "1200px";
    wrapper.style.margin = "20px auto";

    const img = document.createElement("img");
    img.id = "rulesImage";
    img.src = "1FF95EF3-B66E-44BB-B4AA-6378D01574E8.png";
    img.alt = "Ойын ережесі";
    img.style.width = "100%";
    img.style.display = "block";
    img.style.borderRadius = "12px";

    const homeButton = document.createElement("button");
    homeButton.style.position = "absolute";
    homeButton.style.left = "3%";
    homeButton.style.bottom = "2%";
    homeButton.style.width = "23%";
    homeButton.style.height = "14%";
    homeButton.style.opacity = "0";
    homeButton.onclick = goHome;

    wrapper.appendChild(img);
    wrapper.appendChild(homeButton);
    gamePage.appendChild(wrapper);
}
function teacherPanel() {
    openPage("МҰҒАЛІМ ПАНЕЛІ", "");

    pageTitle.style.display = "none";
    pageText.style.display = "none";
    gamePage.querySelector("button").style.display = "none";

    const old = document.getElementById("teacherWrapper");
    if (old) old.remove();

    const wrapper = document.createElement("div");
    wrapper.id = "teacherWrapper";
    wrapper.style.position = "relative";
    wrapper.style.width = "100%";
    wrapper.style.maxWidth = "1600px";
    wrapper.style.margin = "0 auto";

    const img = document.createElement("img");
    img.src = "BD228651-CA1A-46E3-BDCB-16FB03E182BF.png";
    img.style.width = "100%";
    img.style.display = "block";

    function addButton(left, top, width, height, action) {
        const btn = document.createElement("button");
        btn.style.position = "absolute";
        btn.style.left = left;
        btn.style.top = top;
        btn.style.width = width;
        btn.style.height = height;
        btn.style.opacity = "0";
        btn.style.cursor = "pointer";
        btn.onclick = action;
        wrapper.appendChild(btn);
    }

    addButton("2%", "37%", "25%", "14%", () => {
        alert("Жаңа ойын бөлмесін ашу");
    });

    addButton("22%", "46%", "27%", "16%", () => {
        alert("Ойын бастау");
    });

    addButton("50%", "46%", "27%", "16%", () => {
        alert("Рөлдерді тарату");
    });

    wrapper.appendChild(img);
    gamePage.appendChild(wrapper);
}
    img.style.cursor = "pointer";

function toggleSound() {
    alert("Дыбыс функциясын келесі кезеңде қосамыз.");
}
