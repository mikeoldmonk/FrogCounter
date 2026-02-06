let count = 0;
const counterDisplay = document.getElementById("counter");
const frog = document.getElementById("frog");
const resetBtn = document.getElementById("reset");

// 1. Пытаемся достать сохраненное значение при запуске
chrome.storage.local.get(["frogClicks"], (result) => {
  if (result.frogClicks) {
    count = result.frogClicks;
    counterDisplay.textContent = count;
  }
});

// 2. Логика клика
frog.addEventListener("click", () => {
  count++;
  counterDisplay.textContent = count;

  // Сохраняем новое значение
  chrome.storage.local.set({ frogClicks: count });

  // Анимация
  frog.classList.add("bounce");
  setTimeout(() => {
    frog.classList.remove("bounce");
  }, 100);
});

// 3. Логика сброса
resetBtn.addEventListener("click", () => {
  count = 0;
  counterDisplay.textContent = count;
  // Очищаем и в памяти браузера
  chrome.storage.local.set({ frogClicks: 0 });
});
