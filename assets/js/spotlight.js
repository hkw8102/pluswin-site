/* Hall page head spotlight — the pin spot wanders over the stage on its own;
   with a mouse it follows the pointer, then wanders again after 2.5 s still.
   Stops drawing when the section is off screen; static under reduced motion. */
(function () {
  var sec = document.getElementById("hallSpot");
  if (!sec) return;
  var lit = sec.querySelector(".spot-lit");
  if (!lit) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tx = 0.68, ty = 0.58, x = tx, y = ty, last = -1e9, visible = true;

  function apply() {
    lit.style.setProperty("--sx", (x * 100).toFixed(2) + "%");
    lit.style.setProperty("--sy", (y * 100).toFixed(2) + "%");
    lit.style.setProperty("--sr", Math.round(Math.max(170, sec.clientWidth * 0.26)) + "px");
  }
  apply();
  if (reduce) { window.addEventListener("resize", apply); return; }

  sec.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    var r = sec.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
    last = performance.now();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(sec);
  }
  function loop(t) {
    if (visible && !document.hidden) {
      if (t - last > 2500) {
        var s = t / 1000 * 0.35;
        tx = 0.62 + Math.sin(s) * 0.25;
        ty = 0.55 + Math.sin(s * 2) * 0.15;
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      apply();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
