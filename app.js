const parts = {
  membrane: {
    name: "الغشاء الخلوي",
    text: "هو الغلاف الرقيق الذي يحيط بالخلية ويحميها، ويتحكم فيما يدخل إليها ويخرج منها."
  },
  nucleus: {
    name: "النواة",
    text: "هي مركز التحكم في الخلية، وتحتوي على المادة الوراثية التي تحمل صفات الكائن الحي."
  },
  cytoplasm: {
    name: "السيتوبلازم",
    text: "مادة شبه سائلة تملأ الخلية وتوجد فيها الأجزاء الأخرى، وفيها تحدث معظم التفاعلات الحيوية."
  },
  mitochondria: {
    name: "الميتوكوندريا",
    text: "تُسمى بيت الطاقة في الخلية، لأنها تُنتج الطاقة اللازمة للخلية لتقوم بوظائفها."
  }
};

const info = document.getElementById("info");
const title = document.getElementById("infoTitle");
const text = document.getElementById("infoText");
const buttons = [...document.querySelectorAll(".part")];

function showPart(key) {
  title.textContent = parts[key].name;
  text.textContent = parts[key].text;
  info.classList.remove("flash");
  void info.offsetWidth;
  info.classList.add("flash");
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => showPart(btn.dataset.part));
});

document.addEventListener("keydown", e => {
  const i = buttons.indexOf(document.activeElement);
  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    buttons[(i + 1) % buttons.length].focus();
  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    buttons[(i - 1 + buttons.length) % buttons.length].focus();
  }
});

let size = 22;
function setSize(n) {
  size = Math.min(40, Math.max(16, n));
  document.documentElement.style.setProperty("--size", size + "px");
  try { localStorage.setItem("fontSize", size); } catch (e) {}
}
document.getElementById("fontUp").onclick = () => setSize(size + 4);
document.getElementById("fontDown").onclick = () => setSize(size - 4);

try {
  const saved = localStorage.getItem("fontSize");
  if (saved) setSize(parseInt(saved));
} catch (e) {}
