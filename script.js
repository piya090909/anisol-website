const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  if (!this.reportValidity()) return;
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("visitorPhone").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const text = `Hello ANISOL,%0A%0AI would like to enquire about your services.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AProject details: ${encodeURIComponent(message)}`;
  document.getElementById("formStatus").textContent = "Opening WhatsApp. Please review and send your message there.";
  window.open(`https://wa.me/918208944595?text=${text}`, "_blank", "noopener,noreferrer");
});
