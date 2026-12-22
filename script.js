
function openMessage() {
  const message = document.getElementById("message");
  const button = document.getElementById("openBtn");

  message.classList.remove("hidden");
  button.style.display = "none";

  document.querySelector(".gift").textContent = "🎄🎁❤️";
}
