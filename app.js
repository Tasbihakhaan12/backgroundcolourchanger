const COLORS = {
  solid: [
    { name: "Red", hex: "#ff5757" },
    { name: "Orange", hex: "#ff9f5a" },
    { name: "Yellow", hex: "#ffd97d" },
    { name: "Green", hex: "#6ee7b7" },
    { name: "Teal", hex: "#2dd4bf" },
    { name: "Blue", hex: "#60a5fa" },
    { name: "Indigo", hex: "#818cf8" },
    { name: "Purple", hex: "#a78bfa" },
    { name: "Pink", hex: "#f472b6" },
  ],
  gradients: [
    { name: "Sunset", g: "linear-gradient(135deg,#ff6b6b,#ff8e53,#ffc837)" },
    { name: "Ocean", g: "linear-gradient(135deg,#667eea,#764ba2)" },
    { name: "Forest", g: "linear-gradient(135deg,#134e5e,#71b280)" },
    { name: "Northern Lights", g: "linear-gradient(135deg,#00d2fc,#3a47d5)" },
    { name: "Warm Flame", g: "linear-gradient(135deg,#f093fb,#f5576c)" },
    { name: "Soft Mint", g: "linear-gradient(135deg,#4facfe,#00f2fe)" },
    { name: "Deep Purple", g: "linear-gradient(135deg,#43e97b,#38f9d7,#fa7e1e)" },
    { name: "Cosmic", g: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)" },
  ],
};

const DEFAULT_BG = "#0f0f1e", DEFAULT_TEXT = "#e0e0e0";
const $ = (id) => document.getElementById(id);
const applyBg = (bg, name) => {
  document.body.style.background = bg;
  $("colorHex").textContent = name;
  adjustText();
};

document.addEventListener("DOMContentLoaded", () => {
  render("solid", COLORS.solid);
  render("gradient", COLORS.gradients);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".color-btn");
    if (!btn) return;
    const { type, index } = btn.dataset;
    const color = type === "solid" ? COLORS.solid[index] : COLORS.gradients[index];
    applyBg(type === "solid" ? color.hex : color.g, color.name);
  });

  $("resetBtn").addEventListener("click", () => {
    document.body.style.color = DEFAULT_TEXT;
    applyBg(DEFAULT_BG, DEFAULT_BG);
  });

  $("randomBtn").addEventListener("click", () => {
    const arr = Math.random() > 0.5 ? COLORS.gradients : COLORS.solid;
    const c = arr[Math.floor(Math.random() * arr.length)];
    applyBg(c.g || c.hex, c.name);
  });

  $("colorHex").addEventListener("click", () => {
    const text = $("colorHex").textContent;
    navigator.clipboard?.writeText(text)
      .then(() => copyFeedback())
      .catch(() => fallbackCopy(text));
  });

  reset();
});

function render(type, colors) {
  const grid = $(`${type}ColorsGrid`);
  grid.innerHTML = colors.map((c, i) => {
    const style = type === "solid" ? `background-color:${c.hex}` : `background:${c.g}`;
    const code = type === "solid" ? `<span class="color-code">${c.hex}</span>` : "";
    return `<button class="color-btn" style="${style}" data-type="${type}" data-index="${i}" title="${c.name}">
      <span class="color-label">${c.name}</span>${code}</button>`;
  }).join("");
}

function reset() {
  document.body.style.color = DEFAULT_TEXT;
  applyBg(DEFAULT_BG, DEFAULT_BG);
}

function adjustText() {
  const isGradient = document.body.style.background.includes("gradient");
  if (isGradient) {
    document.body.style.color = DEFAULT_TEXT;
    return;
  }
  const rgb = window.getComputedStyle(document.body).backgroundColor.match(/\d+/g);
  const brightness = rgb ? (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 : 0;
  document.body.style.color = brightness > 155 ? "#1a1a2e" : DEFAULT_TEXT;
}

function copyFeedback() {
  const el = $("colorHex");
  const orig = el.textContent;
  el.textContent = "Copied! ✓";
  setTimeout(() => (el.textContent = orig), 2000);
}

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
  copyFeedback();
}