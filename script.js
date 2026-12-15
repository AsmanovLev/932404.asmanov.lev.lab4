/* ЛР2: переключение темы. JS меняет значение атрибута data-theme,
   а все цвета берутся из CSS-переменных в style.css. */
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

themeToggle.addEventListener("click", () => {
  const dark = root.dataset.theme === "dark";
  if (dark) {
    delete root.dataset.theme;
    themeToggle.textContent = "Тёмная тема";
  } else {
    root.dataset.theme = "dark";
    themeToggle.textContent = "Светлая тема";
  }
});

/* Треугольная призма: стрелки вверх/вниз переключают грани */
const prism = document.getElementById("prism");
const label = document.getElementById("prism-label");
const names = ["Навыки", "Проекты", "Язык, который учу сейчас"];
let angleIndex = 0; /* не зацикливаем: призма всегда крутится в одну сторону */

function showFace(index) {
  angleIndex = index;
  const face = ((index % 3) + 3) % 3;
  prism.style.setProperty("--i", angleIndex);
  label.textContent = `${names[face]} ${face + 1}/3`;
}

document.getElementById("prism-up").addEventListener("click", () => showFace(angleIndex - 1));
document.getElementById("prism-down").addEventListener("click", () => showFace(angleIndex + 1));

showFace(0);
