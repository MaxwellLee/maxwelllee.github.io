"use strict";
document.getElementById("night-button").onclick = () => window.fuyaoFlight?.toggleNight();
document.getElementById("find-button").onclick = () => window.fuyaoFlight?.openSearch();
document.getElementById("close-search").onclick = () => window.fuyaoFlight?.closeSearch();
document.getElementById("dash-button").onclick = () => window.fuyaoFlight?.burst();
for (const button of document.querySelectorAll("[data-flight-key]")) {
  const code = button.dataset.flightKey;
  button.addEventListener("pointerdown", event => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    window.fuyaoFlight?.setControl(code, true);
  });
  button.addEventListener("lostpointercapture", () => window.fuyaoFlight?.setControl(code, false));
}
window.addEventListener("fuyao-state", ({detail}) => {
  document.getElementById("dash-status").textContent = detail.bursting ? "突进中" : detail.cooldown > 0 ? Math.ceil(detail.cooldown) + " s" : "就绪";
});
