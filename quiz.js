const questions = [
  { q: "أي جزء هو مركز التحكم في الخلية؟",
    options: ["الغشاء", "النواة", "السيتوبلازم"], answer: 1 },
  { q: "أي جزء يحمي الخلية؟",
    options: ["الغشاء الخلوي", "النواة", "الميتوكوندريا"], answer: 0 },
  { q: "أي جزء ينتج الطاقة للخلية؟",
    options: ["السيتوبلازم", "الفجوة", "الميتوكوندريا"], answer: 2 },
  { q: "ما المادة التي تملأ الخلية؟",
    options: ["السيتوبلازم", "النواة", "الغشاء"], answer: 0 },
  { q: "أين توجد المعلومات الوراثية؟",
    options: ["الغشاء", "النواة", "الفجوة"], answer: 1 }
];

let current = 0;
let score = 0;
let answered = false;

const el = id => document.getElementById(id);

function showQuestion() {
  answered = false;
  const item = questions[current];
  el("progress").textContent = "السؤال " + (current + 1) + " من " + questions.length;
  el("question").textContent = item.q;
  el("feedback").textContent = "";
  el("feedback").className = "feedback";
  el("nextBtn").hidden = true;

  const box = el("options");
  box.innerHTML = "";
  item.options.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = text;
    b.addEventListener("click", () => choose(i, b));
    box.appendChild(b);
  });
  box.firstChild.focus();
}

function choose(i, btn) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const all = [...document.querySelectorAll(".option")];
  all.forEach(b => b.disabled = true);

  if (i === item.answer) {
    score++;
    btn.classList.add("correct");
    btn.textContent = "✔ " + btn.textContent;
    el("feedback").textContent = "أحسنت! ⭐";
    el("feedback").className = "feedback good";
  } else {
    btn.classList.add("wrong");
    btn.textContent = "✖ " + btn.textContent;
    all[item.answer].classList.add("correct");
    all[item.answer].textContent = "✔ " + all[item.answer].textContent;
    el("feedback").textContent = "حاول مرة أخرى";
    el("feedback").className = "feedback bad";
  }

  const last = current === questions.length - 1;
  el("nextBtn").textContent = last ? "عرض النتيجة" : "السؤال التالي";
  el("nextBtn").hidden = false;
  el("nextBtn").focus();
}

function showResult() {
  el("quizBox").hidden = true;
  el("progress").hidden = true;
  el("result").hidden = false;
  el("resultText").textContent = "حصلت على " + score + " من " + questions.length;
  el("stars").textContent = "⭐".repeat(score) + "☆".repeat(questions.length - score);

  let best = score;
  try {
    const old = parseInt(localStorage.getItem("bestScore"));
    if (!isNaN(old) && old > best) best = old;
    localStorage.setItem("bestScore", best);
  } catch (e) {}
  el("best").textContent = "أفضل نتيجة: " + best + " من " + questions.length;
}

el("nextBtn").addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  } else {
    showResult();
  }
});

el("again").addEventListener("click", () => {
  current = 0;
  score = 0;
  el("result").hidden = true;
  el("quizBox").hidden = false;
  el("progress").hidden = false;
  showQuestion();
});

// التنقل بين الاختيارات بالأسهم
document.addEventListener("keydown", e => {
  const opts = [...document.querySelectorAll(".option")];
  const i = opts.indexOf(document.activeElement);
  if (i === -1) return;
  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    opts[(i + 1) % opts.length].focus();
  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    opts[(i - 1 + opts.length) % opts.length].focus();
  }
});

showQuestion();