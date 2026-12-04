const names = {
  membrane: "الغشاء",
  nucleus: "النواة",
  cytoplasm: "السيتوبلازم",
  mitochondria: "الميتوكوندريا"
};mitochondria: "الميتوكوندريا"

const wordsBox = document.getElementById("words");
const feedback = document.getElementById("feedback");
const slots = [...document.querySelectorAll(".slot")];

let selected = null;   // الاسم اللي المستخدم ضغط عليه
let correct = 0;
let mistakes = 0;

// نعمل الأسماء بترتيب عشوائي
const keys = Object.keys(names).sort(() => Math.random() - 0.5);
keys.forEach(key => {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.textContent = names[key];
  chip.draggable = true;
  chip.dataset.key = key;

  chip.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text", key);
    selected = key;
  });

  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
    selected = key;
    chip.classList.add("selected");
  });

  wordsBox.appendChild(chip);
});

function shake(el) {
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}

function place(slot, key) {
  if (!key || slot.classList.contains("filled")) return;
  const chip = document.querySelector('.chip[data-key="' + key + '"]');

  if (slot.dataset.part === key) {
    slot.textContent = names[key] + " ✔";
    slot.classList.add("filled");
    chip.classList.add("used");
    feedback.textContent = "أحسنت! ⭐";
    feedback.className = "feedback good";
    correct++;
    if (correct === slots.length) showWin();
  } else {
    mistakes++;
    shake(slot);
    shake(chip);
    feedback.textContent = "حاول مرة أخرى";
    feedback.className = "feedback bad";
  }
  selected = null;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
}

slots.forEach(slot => {
  slot.addEventListener("dragover", e => {
    e.preventDefault();
    slot.classList.add("over");
  });
  slot.addEventListener("dragleave", () => slot.classList.remove("over"));
  slot.addEventListener("drop", e => {
    e.preventDefault();
    slot.classList.remove("over");
    place(slot, e.dataTransfer.getData("text"));
  });
  slot.addEventListener("click", () => place(slot, selected));
});

function showWin() {
  const stars = Math.max(1, 3 - mistakes);
  document.getElementById("winStars").textContent =
    "⭐".repeat(stars) + "☆".repeat(3 - stars);
  document.getElementById("win").hidden = false;
}

document.getElementById("again").addEventListener("click", () => location.reload());