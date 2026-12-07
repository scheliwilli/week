const STORAGE_KEY = "ege-weekly-plan-checklist";
const checkboxes = [...document.querySelectorAll("[data-check-id]")];
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector(".progress-track");
const progressFill = document.querySelector(".progress-fill");
const storageMessage = document.querySelector("#storage-message");

function showStorageError() {
  storageMessage.textContent = "Не удалось сохранить отметки в браузере. Они останутся до закрытия страницы.";
}

function updateProgress() {
  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  progressLabel.textContent = `${completed} из ${checkboxes.length} отмечено`;
  progressBar.setAttribute("aria-valuenow", String(completed));
  progressFill.style.width = `${(completed / checkboxes.length) * 100}%`;
}

try {
  const savedChecks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(savedChecks)) {
    checkboxes.forEach((checkbox) => {
      checkbox.checked = savedChecks.includes(checkbox.dataset.checkId);
    });
  }
} catch {
  showStorageError();
}

updateProgress();

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    updateProgress();
    try {
      const savedChecks = checkboxes
        .filter((item) => item.checked)
        .map((item) => item.dataset.checkId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedChecks));
      storageMessage.textContent = "";
    } catch {
      showStorageError();
    }
  });
});

document.querySelector("#reset-checklist").addEventListener("click", () => {
  checkboxes.forEach((checkbox) => {
    checkbox.checked = false;
  });
  updateProgress();
  try {
    localStorage.removeItem(STORAGE_KEY);
    storageMessage.textContent = "";
  } catch {
    showStorageError();
  }
});
