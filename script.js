// PixelCraft Studios — navigation and enquiry helpers.
const BUSINESS_EMAIL = "faizusumra66@gmail.com";
const WHATSAPP_NUMBER = "254186320382"; // Digits only, including Kenya country code.

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("primaryNav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      menuButton.focus();
    }
  });
}

// Let pricing cards preselect the relevant service in the enquiry form.
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.getElementById("service");
    if (select) select.value = link.dataset.service;
  });
});

const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const whatsappFallback = document.getElementById("whatsappFallback");

function makeWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

if (whatsappFallback) {
  whatsappFallback.href = makeWhatsAppUrl("Hello PixelCraft Studios, I'd like to discuss a website project.");
}

if (form && formNote) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Website enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      "",
      "Project details:",
      message
    ].join("\n");

    const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const whatsappText = `Hello PixelCraft Studios!\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`;

    // Keep WhatsApp as a clear alternative if the visitor's device has no mail app.
    if (whatsappFallback) {
      whatsappFallback.href = makeWhatsAppUrl(whatsappText);
      whatsappFallback.textContent = "If your email app doesn't open, send this enquiry on WhatsApp ↗";
    }
    formNote.textContent = "Your email app should open with the enquiry prepared. Please review it and press Send. Alternatively, use the WhatsApp link below. This website does not store submissions.";

    window.location.href = mailto;
  });
}
