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
async function teacherPanel() {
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

    // БӨЛМЕ АҚПАРАТЫ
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

    // 1. ЖАҢА ОЙЫН БӨЛМЕСІН АШУ
    const createButton = addButton(
        "2%", "37%", "25%", "14%",
        async () => {
            createButton.disabled = true;

            try {
                roomInfo.style.display = "block";
                roomInfo.textContent = "Бөлме құрылуда...";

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
                    <h1 style="letter-spacing:5px">
                        ${room.room_code}
                    </h1>
                    <p>Оқушылар осы код арқылы қосылады.</p>
                `;

            } catch (error) {
                roomInfo.style.display = "block";
                roomInfo.textContent =
                    "Қате: " + error.message;
            } finally {
                createButton.disabled = false;
            }
        }
    );

    // 2. ОЙЫН БАСТАУ
    addButton("22%", "46%", "27%", "16%", () => {
        alert("Ойын бастау функциясын келесі кезеңде қосамыз.");
    });

    // 3. РӨЛДЕРДІ ТАРАТУ
    addButton("50%", "46%", "27%", "16%", () => {
        alert("Рөлдерді тарату функциясын келесі кезеңде қосамыз.");
    });

    gamePage.appendChild(wrapper);
}

function toggleSound() {
    alert("Дыбыс функциясын келесі кезеңде қосамыз.");
}
