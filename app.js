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
// НЕГІЗГІ ЭЛЕМЕНТТЕР
// ===================================

const gamePage = document.getElementById("gamePage");
const pageTitle = document.getElementById("pageTitle");
const pageText = document.getElementById("pageText");

// ===================================
// ҚОСЫМША БЕТТІ ТАЗАЛАУ
// ===================================
function clearExtraContent() {
    const oldRules = document.getElementById("rulesWrapper");
    if (oldRules) oldRules.remove();

    const oldTeacher = document.getElementById("teacherWrapper");
    if (oldTeacher) oldTeacher.remove();
}

// ===================================
// БАСТЫ БЕТКЕ ҚАЙТУ
// ===================================

function goHome() {
    clearExtraContent();

    gamePage.style.display = "none";

    document.querySelector(".game-screen").style.display = "block";

    pageTitle.style.display = "block";
    pageText.style.display = "block";

    const backButton = gamePage.querySelector("button");
    if (backButton) backButton.style.display = "inline-block";
}

// ===================================
// БЕТ АШУ
// ===================================

function openPage(title, text) {
    clearExtraContent();

    document.querySelector(".game-screen").style.display = "none";
    gamePage.style.display = "block";

    pageTitle.textContent = title;
    pageText.textContent = text;

    pageTitle.style.display = "block";
    pageText.style.display = "block";

    const backButton = gamePage.querySelector("button");
    if (backButton) backButton.style.display = "inline-block";
}

// ===================================
// ОЙЫНҒА ҚОСЫЛУ
// ===================================

function startGame() {
    openPage("ОЙЫНҒА ҚОСЫЛУ", "");

    pageTitle.style.display = "none";
    pageText.style.display = "none";

    const wrapper = document.createElement("div");
    wrapper.id = "joinGameWrapper";
    wrapper.style.position = "relative";
    wrapper.style.width = "100%";
    wrapper.style.maxWidth = "700px";
    wrapper.style.margin = "0 auto";

    const img = document.createElement("img");
    img.src = "819071E5-3CF5-4D58-B68D-EF386473EE62.png";
    img.style.width = "100%";
    img.style.display = "block";

    wrapper.appendChild(img);

    function addInput(id, top, placeholder) {
    const input = document.createElement("input");

    input.id = id;
    input.placeholder = placeholder;

    input.style.position = "absolute";
    input.style.left = "33%";
    input.style.top = top;
    input.style.width = "44%";
    input.style.height = "6%";
    input.style.boxSizing = "border-box";
    input.style.background = "#07152c";
    input.style.border = "none";
    input.style.outline = "none";
    input.style.color = "white";
    input.style.fontSize = "16px";
    input.style.padding = "0 5px";
    input.style.zIndex = "5";

    wrapper.appendChild(input);
}

    addInput("roomCodeInput", "45%", "6 таңбалы код");
    addInput("playerNameInput", "52.5%", "Есіміңді енгіз");

    const joinButton = document.createElement("button");
    joinButton.style.position = "absolute";
    joinButton.style.left = "25%";
    joinButton.style.top = "59.5%";
    joinButton.style.width = "50%";
    joinButton.style.height = "6%";
    joinButton.style.opacity = "0";
    joinButton.style.zIndex = "10";
    joinButton.onclick = async function() {
        const code = document.getElementById("roomCodeInput").value.trim();
        const name = document.getElementById("playerNameInput").value.trim();

        if (!/^\d{6}$/.test(code) || name.length < 2) {
            alert("Код пен есімді дұрыс енгіз!");
            return;
        }

        const { data, error } = await supabaseClient.rpc(
            "join_game_room",
            {
                p_room_code: code,
                p_player_name: name
            }
        );

        if (error) {
            alert(error.message);
            return;
        }

        alert("Ойын бөлмесіне сәтті қосылдың!");
    };

    wrapper.appendChild(joinButton);
    // ТӨМЕНГІ МӘЗІР БАТЫРМАЛАРЫ

function addMenuButton(left, width, action) {
    const btn = document.createElement("button");

    btn.style.position = "absolute";
    btn.style.left = left;
    btn.style.top = "71%";
    btn.style.width = width;
    btn.style.height = "29%";
    btn.style.opacity = "0";
    btn.style.zIndex = "20";
    btn.style.cursor = "pointer";

    btn.onclick = action;
    wrapper.appendChild(btn);
}

addMenuButton("0%", "27%", goHome);
addMenuButton("27%", "25%", showRules);
   addMenuButton("52%", "24%", function() {
    alert("Жеңімпаздар бөлімі әзірге дайындалуда.");
}); 
addMenuButton("76%", "24%", toggleSound);
    gamePage.appendChild(wrapper);
}

// ===================================
// ОЙЫН ЕРЕЖЕСІ
// ===================================

function showRules() {
    openPage("ОЙЫН ЕРЕЖЕСІ", "");

    pageTitle.style.display = "none";
    pageText.style.display = "none";

    const backButton = gamePage.querySelector("button");
    if (backButton) backButton.style.display = "none";

    const wrapper = document.createElement("div");
    wrapper.id = "rulesWrapper";
    wrapper.style.position = "relative";
    wrapper.style.width = "100%";
    wrapper.style.maxWidth = "1200px";
    wrapper.style.margin = "20px auto";

    const img = document.createElement("img");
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
    homeButton.style.zIndex = "10";
    homeButton.onclick = goHome;

    wrapper.appendChild(img);
    wrapper.appendChild(homeButton);
    gamePage.appendChild(wrapper);
}

// ===================================
// МҰҒАЛІМ ПАНЕЛІ
// ===================================

async function teacherPanel() {
    openPage("МҰҒАЛІМ ПАНЕЛІ", "");

    pageTitle.style.display = "none";
    pageText.style.display = "none";

    const backButton = gamePage.querySelector("button");
    if (backButton) backButton.style.display = "none";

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

    wrapper.appendChild(img);

    function addButton(left, top, width, height, action) {
        const btn = document.createElement("button");

        btn.style.position = "absolute";
        btn.style.left = left;
        btn.style.top = top;
        btn.style.width = width;
        btn.style.height = height;
        btn.style.opacity = "0";
        btn.style.cursor = "pointer";
        btn.style.zIndex = "10";

        btn.onclick = action;

        wrapper.appendChild(btn);

        return btn;
    }

    const roomInfo = document.createElement("div");
    roomInfo.style.position = "absolute";
    roomInfo.style.top = "5%";
    roomInfo.style.left = "5%";
    roomInfo.style.zIndex = "20";
    roomInfo.style.background = "#101a35";
    roomInfo.style.color = "white";
    roomInfo.style.padding = "15px";
    roomInfo.style.borderRadius = "12px";
    roomInfo.style.display = "none";

    wrapper.appendChild(roomInfo);

    // ЖАҢА ОЙЫН БӨЛМЕСІН АШУ

    const createButton = addButton(
        "2%",
        "37%",
        "25%",
        "14%",
        async function () {
            createButton.disabled = true;

            roomInfo.style.display = "block";
            roomInfo.textContent = "Бөлме құрылуда...";

            try {
                const { data, error } =
                    await supabaseClient.rpc("create_game_room");

                if (error) throw error;

                const room = Array.isArray(data) ? data[0] : data;

                if (!room || !room.room_code) {
                    throw new Error("Бөлме коды алынбады");
                }

                roomInfo.innerHTML = `
                    <h3>Ойын бөлмесі ашылды!</h3>
                    <p>Бөлме коды:</p>
                    <h1>${room.room_code}</h1>
                    <p>Оқушылар осы код арқылы қосылады.</p>
                `;

            } catch (error) {
                roomInfo.textContent = "Қате: " + error.message;
            } finally {
                createButton.disabled = false;
            }
        }
    );

    // ОЙЫН БАСТАУ

    addButton("22%", "46%", "27%", "16%", function () {
        alert("Ойын бастау функциясын келесі кезеңде қосамыз.");
    });

    // РӨЛДЕРДІ ТАРАТУ

    addButton("50%", "46%", "27%", "16%", function () {
        alert("Рөлдерді тарату функциясын келесі кезеңде қосамыз.");
    });

    gamePage.appendChild(wrapper);
}

// ===================================
// ДЫБЫС
// ===================================

function toggleSound() {
    alert("Дыбыс функциясын келесі кезеңде қосамыз.");
}

// ===================================
// HTML БАТЫРМАЛАРЫНА ҚОСУ
// ===================================

window.goHome = goHome;
window.openPage = openPage;
window.startGame = startGame;
window.showRules = showRules;
window.teacherPanel = teacherPanel;
window.toggleSound = toggleSound;
