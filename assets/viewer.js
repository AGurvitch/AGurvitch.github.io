// Slide viewer: arrows, keyboard, and swipe/scroll between slides
document.querySelectorAll(".viewer").forEach(function (v) {
  var track = v.querySelector(".track");
  var slides = track.querySelectorAll(".slide");
  var count = v.querySelector(".count");
  var total = slides.length;

  function current() {
    return Math.round(track.scrollLeft / track.clientWidth);
  }
  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  }
  function update() {
    count.textContent = (current() + 1) + " / " + total;
  }

  v.querySelector(".prev").addEventListener("click", function () { go(current() - 1); });
  v.querySelector(".next").addEventListener("click", function () { go(current() + 1); });
  track.addEventListener("scroll", function () { window.requestAnimationFrame(update); });
  v.tabIndex = 0;
  v.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
  });
});
