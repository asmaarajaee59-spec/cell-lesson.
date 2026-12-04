const videos = [...document.querySelectorAll("video")];

// لو الفيديو مش موجود، نظهر رسالة بدل الصفحة الفاضية
videos.forEach(v => {
  v.addEventListener("error", () => {
    v.hidden = true;
    v.nextElementSibling.hidden = false;
  });
});

// زرار التشغيل البطيء
let slow = false;
const btn = document.getElementById("slow");
btn.addEventListener("click", () => {
  slow = !slow;
  videos.forEach(v => v.playbackRate = slow ? 0.75 : 1);
  btn.textContent = slow ? "⏩ سرعة عادية" : "⏪ تشغيل بطيء";
});