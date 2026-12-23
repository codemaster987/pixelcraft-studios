// PixelCraft Studios: edit these settings before publishing.
const BUSINESS_EMAIL = "hello@pixelcraftstudios.example"; // Replace with an email you control.
const WHATSAPP_NUMBER = ""; // Add country code + number, digits only, e.g. 2547XXXXXXXX. Leave blank until ready.

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(
`Name: ${data.get("name")}
Email: ${data.get("email")}
Service: ${data.get("service")}

Project details:
${data.get("message")}`
  );

  if (BUSINESS_EMAIL.includes(".example")) {
    formNote.textContent = "Before using this form, replace the sample email in script.js with your real business email. No information has been sent.";
    return;
  }
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email app should open with the enquiry prepared. Please review and send it.";
});

// Optional WhatsApp contact: add a verified business number above, then you can
// change the contact links to use https://wa.me/ + WHATSAPP_NUMBER.
