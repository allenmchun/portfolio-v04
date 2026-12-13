(function () {
  var mark = document.querySelector(".brand-mark");
  if (!mark) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var flip = mark.animate(
    [
      { transform: "rotateY(0deg)" },
      { transform: "rotateY(180deg)" }
    ],
    {
      duration: 500,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both"
    }
  );
  flip.pause();
  flip.currentTime = 0;

  mark.addEventListener("pointerenter", function (event) {
    if (event.pointerType === "touch") return;
    if (flip.playbackRate < 0) {
      flip.reverse();
      return;
    }
    if (flip.playState !== "finished") flip.play();
  });

  mark.addEventListener("pointerleave", function (event) {
    if (event.pointerType === "touch") return;
    if (flip.currentTime === 0) return;
    if (flip.playbackRate > 0) flip.reverse();
  });
})();
