/* ============================================================
   1. 여기만 고치면 됩니다 (이미지별 텍스트 / 링크)
   ============================================================ */

const TOTAL = 95;                     // 이미지 개수 (초롱이-01 ~ 초롱이-95)
const DEFAULT_TEXT = "나는 초롱입니다."; // 따로 적지 않은 이미지에 나올 기본 텍스트

// 번호: { text: "마우스 올리면 나올 글", link: "클릭하면 갈 주소(없으면 생략)" }
// 적지 않은 번호는 DEFAULT_TEXT가 나오고 링크는 없습니다.
const info = {
    1: { text: "배가고파요.", link: "https://example.com" },
    2: { text: "엄마가 보고싶어요." },
    3: { text: "우리 엄마는 유진이." },
    4: { text: "돈이 없더여." },
    5: { text: "안농." },
    // 7: { text: "원하는 글", link: "https://..." },
};

/* ============================================================
   2. 화면 크기에 맞춰 이미지 채우기 (건드리지 않아도 됩니다)
   ============================================================ */

const wall = document.getElementById("wall");

// style.css의 --cell 값(기본 30px)을 읽어옴
const cell = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cell")) || 30;

// i번째 칸 하나 만들기. 95개를 넘으면 처음부터 다시 반복됩니다.
function makeBox(i) {
    const n = (i % TOTAL) + 1;
    const { text = DEFAULT_TEXT, link } = info[n] || {};

    const box = document.createElement(link ? "a" : "div");
    box.className = "image-box";
    if (link) {
        box.href = link;
        box.target = "_blank";
        box.rel = "noopener";
    }

    const img = document.createElement("img");
    img.src = `chorong/초롱이-${String(n).padStart(2, "0")}.png`;
    img.alt = text;
    img.decoding = "async";

    const label = document.createElement("span");
    label.className = "hover-text";
    label.textContent = text;

    box.append(img, label);
    return box;
}

// 화면에 들어갈 칸 수만큼만 유지 (늘어나면 추가, 줄어들면 제거)
function fill() {
    const cols = Math.floor(wall.clientWidth / cell);
    const rows = Math.ceil(wall.clientHeight / cell);
    const need = cols * rows;

    while (wall.children.length < need) wall.append(makeBox(wall.children.length));
    while (wall.children.length > need) wall.lastChild.remove();
}

fill();

let timer;
window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(fill, 100);
});

/* ============================================================
   3. 마우스 휠로 이미지 확대/축소 (기존 기능 유지)
   ============================================================ */

// 이미지마다 리스너를 달지 않고 wall 하나에서 처리
wall.addEventListener("wheel", (e) => {
    const img = e.target.closest("img");
    if (!img) return;
    e.preventDefault();

    let scale = parseFloat(img.dataset.scale || "1");
    scale += e.deltaY < 0 ? 0.05 : -0.05;
    scale = Math.min(Math.max(scale, 0.5), 50);

    img.dataset.scale = scale;
    img.style.transform = `scale(${scale})`;
}, { passive: false });
