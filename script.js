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

/* ЛР3: аудио-иконка — озвучка фразы недели (Web Speech API) */
const speakBtn = document.getElementById("speak-phrase");

if (speakBtn) {
  speakBtn.addEventListener("click", () => {
    const phrase = document.querySelector("#phrase blockquote[lang='de']").textContent;
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = "de-DE";
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  });
}

/* ---------- Лабораторная работа №4. Основы JavaScript ---------- */

/* Данные варианта 17: новые слова, выученные за день */
const wordsPerDay = [12, 55, 8, 63, 4, 27, 51];

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

function filterHighProgress(arr) {
  return arr.filter((n) => n > 50);
}

function calculateSum(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}

const highDays = filterHighProgress(wordsPerDay);
const totalWords = calculateSum(wordsPerDay);
const maxWords = findMax(wordsPerDay);
const averageWords = totalWords / wordsPerDay.length;

/* Цикл: дни с малым прогрессом (≤ 10 слов) и их процент */
let lowDaysCount = 0;
for (let i = 0; i < wordsPerDay.length; i++) {
  if (wordsPerDay[i] <= 10) {
    lowDaysCount++;
  }
}
const lowDaysPercent = Math.round((lowDaysCount / wordsPerDay.length) * 1000) / 10;

console.log(
  `Дней с малым прогрессом (≤ 10 слов): ${lowDaysCount} (${lowDaysPercent}% от всех дней)`
);

if (averageWords > 30) {
  console.log("Отличный темп изучения языка!");
}

/* Вывод на страницу (то же, что в alert и console) */
const wordsArray = document.getElementById("words-array");
const progressList = document.getElementById("progress-list");

if (wordsArray && progressList) {
  wordsArray.textContent = `[${wordsPerDay.join(", ")}]`;
  progressList.innerHTML = "";
  [
    `Всего выучено: ${totalWords} слов`,
    `Дней с высоким прогрессом (> 50 слов): ${highDays.length}`,
    `Максимум за день: ${maxWords} слов`,
    `Дней с малым прогрессом (≤ 10 слов): ${lowDaysCount} (${lowDaysPercent}%)`,
    `Среднее за день: ${averageWords.toFixed(1)} слов`,
  ].forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    progressList.appendChild(li);
  });
}

/* Ввод имени (prompt) и вывод результата (alert) по кнопке */
const lab4Run = document.getElementById("lab4-run");

if (lab4Run) {
  lab4Run.addEventListener("click", () => {
    const studentName = prompt("Как вас зовут?", "");
    const greeting = studentName ? `${studentName}, всего` : "Всего";
    alert(
      `${greeting} выучено ${totalWords} слов, в ${highDays.length} днях прогресс был высоким.`
    );
  });
}
