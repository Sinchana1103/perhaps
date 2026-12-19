const list = document.querySelector("#choice-list");
const count = document.querySelector("#option-count");
const result = document.querySelector("#result");
const winner = document.querySelector("#winner");
const pickButton = document.querySelector("#pick-button");
const toast = document.querySelector("#toast");
let toastTimer;

function updateRows() {
  const rows = [...list.querySelectorAll(".choice-row")];
  count.textContent = `${String(rows.length).padStart(2, "0")} / 10`;
  rows.forEach((row, index) => {
    row.querySelector("span").textContent = String(index + 1).padStart(2, "0");
    row.querySelector("input").setAttribute("aria-label", `Option ${index + 1}`);
  });
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addOption() {
  if (list.children.length >= 10) {
    notify("Ten options is quite enough.");
    return;
  }
  const row = document.createElement("div");
  row.className = "choice-row";
  const number = document.createElement("span");
  const input = document.createElement("input");
  input.maxLength = 90;
  input.placeholder = "Another possibility";
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove";
  remove.setAttribute("aria-label", "Remove option");
  remove.textContent = "×";
  row.append(number, input, remove);
  list.append(row);
  input.focus();
  updateRows();
}

function removeOption(button) {
  if (list.children.length <= 2) {
    notify("Keep at least two options.");
    return;
  }
  button.closest(".choice-row").remove();
  result.classList.remove("visible");
  updateRows();
}

function getOptions() {
  return [...list.querySelectorAll("input")]
    .map(input => input.value.trim())
    .filter(Boolean);
}

function makeChoice() {
  const options = getOptions();
  if (options.length < 2) {
    notify("Add at least two options first.");
    return;
  }

  result.classList.remove("visible");
  pickButton.disabled = true;
  pickButton.innerHTML = "Considering the possibilities…";
  const selected = options[Math.floor(Math.random() * options.length)];

  window.setTimeout(() => {
    winner.textContent = selected;
    pickButton.disabled = false;
    pickButton.innerHTML = 'Pick for me <span>↗</span>';
    result.classList.add("visible");
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 700);
}

list.addEventListener("click", event => {
  if (event.target.classList.contains("remove")) removeOption(event.target);
});
list.addEventListener("input", () => result.classList.remove("visible"));
document.querySelector("#add-option").addEventListener("click", addOption);
pickButton.addEventListener("click", makeChoice);
document.querySelector("#again-button").addEventListener("click", makeChoice);
document.querySelector("#accept-button").addEventListener("click", () => notify("Choice made. On with it."));
updateRows();
