const gamePage = document.getElementById("gamePage");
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
    openPage(
        "МҰҒАЛІМ ПАНЕЛІ",
        "Ойын басқару панелі келесі кезеңде жасалады."
    );
}

function toggleSound() {
    alert("Дыбыс функциясын келесі кезеңде қосамыз.");
}
