const base = document.body.dataset.base || "";

const whatsappIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L.05 24l6.18-1.62a11.92 11.92 0 0 0 5.83 1.49h.01c6.58 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.44Zm-8.46 18.4h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.67.96.98-3.58-.23-.37a9.86 9.86 0 0 1-1.52-5.34A9.86 9.86 0 0 1 12.07 2.1a9.79 9.79 0 0 1 6.99 2.9 9.8 9.8 0 0 1 2.89 6.99 9.94 9.94 0 0 1-9.89 9.89Zm5.42-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
  </svg>`;

const mailIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/>
  </svg>`;

const phoneIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.24 1l-2.21 2.23Z"/>
  </svg>`;

function injectSharedLayout() {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <header class="header" id="header">
        <div class="container header__inner">
          <a class="brand" href="${base}index.html#landing" aria-label="B. S. Iyer & Associates home">
            <img class="brand__logo" src="${base}assets/bsi-circle-logo.png" alt="">
            <span><strong>B. S. Iyer &amp; Associates</strong><small>Advocates &amp; Legal Consultants</small></span>
          </a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><span></span><span></span><span></span></button>
          <nav class="nav" id="main-nav" aria-label="Main navigation">
            <a href="${base}index.html#firm">The Firm</a>
            <a href="${base}practice-areas.html">Expertise</a>
            <a href="${base}index.html#experience">Experience</a>
            <a href="${base}index.html#partners">Partners</a>
            <a href="${base}index.html#offices">Offices</a>
            <a class="nav__cta" href="https://wa.me/919922109963?text=Hello%2C%20I%20would%20like%20to%20make%20a%20legal%20enquiry." target="_blank" rel="noopener">Make an Enquiry</a>
          </nav>
        </div>
      </header>`;
  }

  const enquiry = document.getElementById("shared-enquiry");
  if (enquiry) {
    enquiry.innerHTML = `
      <section class="contact section" id="offices">
        <div class="container">
          <div class="contact__heading"><p class="eyebrow">Contact the Firm</p><h2>Start a conversation</h2></div>
          <div class="contact__grid">
            <div class="office-list">
              <article class="office">
                <span class="office__number">01</span>
                <div><h3>Pune — Shivajinagar</h3><p>108, Amit Court Building, Shivajinagar, Pune</p><a href="https://www.google.com/maps/search/?api=1&query=108+Amit+Court+Building+Shivajinagar+Pune" target="_blank" rel="noopener">View on Google Maps ↗</a></div>
              </article>
              <article class="office">
                <span class="office__number">02</span>
                <div><h3>Pune — Chinchwad</h3><p>D-403, Dream House Society, 4th Floor, Purnanagar, Chinchwad, Pune - 411019</p><a href="https://www.google.com/maps/search/?api=1&query=D-403+Dream+House+Society+Purnanagar+Chinchwad+Pune+411019" target="_blank" rel="noopener">View on Google Maps ↗</a></div>
              </article>
              <div class="contact-direct">
                <a class="contact-direct__icon" href="https://wa.me/919922109963" target="_blank" rel="noopener" aria-label="WhatsApp B. S. Iyer & Associates">${whatsappIcon}</a>
                <div class="contact-direct__text"><span>Call / WhatsApp</span><a href="https://wa.me/919922109963" target="_blank" rel="noopener">+91 99221 09963</a></div>
              </div>
              <div class="contact-direct">
                <a class="contact-direct__icon" href="tel:+919922109963" aria-label="Call B. S. Iyer & Associates">${phoneIcon}</a>
                <div class="contact-direct__text"><span>Phone</span><a href="tel:+919922109963">+91 99221 09963</a></div>
              </div>
              <div class="contact-direct">
                <a class="contact-direct__icon" href="mailto:bsiyerassociates@gmail.com" aria-label="Email B. S. Iyer & Associates">${mailIcon}</a>
                <div class="contact-direct__text"><span>Email</span><a href="mailto:bsiyerassociates@gmail.com">bsiyerassociates@gmail.com</a></div>
              </div>
            </div>
            <form class="enquiry" id="enquiry-form">
              <h3>Send an Enquiry</h3>
              <label>Full Name<input type="text" name="name" autocomplete="name" required></label>
              <label>Mobile Number<input type="tel" name="phone" autocomplete="tel" required></label>
              <label>Email Address<input type="email" name="email" autocomplete="email"></label>
              <label>How can we help?<textarea name="message" rows="4" required></textarea></label>
              <button class="button button--navy" type="submit">Submit via WhatsApp</button>
              <p class="enquiry__note">Submitting opens WhatsApp. Please do not send confidential information through this form.</p>
            </form>
          </div>
        </div>
      </section>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="footer">
        <div class="container footer__grid">
          <div class="brand brand--footer"><img class="brand__logo" src="${base}assets/bsi-circle-logo.png" alt=""><span><strong>B. S. Iyer &amp; Associates</strong><small>Advocates &amp; Legal Consultants</small></span></div>
          <div><h3>Quick Links</h3><a href="${base}index.html#firm">The Firm</a><a href="${base}practice-areas.html">Expertise</a><a href="${base}index.html#partners">Partners</a></div>
          <div><h3>Contact</h3><a href="tel:+919922109963">+91 99221 09963</a><a href="https://wa.me/919922109963" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:bsiyerassociates@gmail.com">bsiyerassociates@gmail.com</a></div>
          <div><h3>Office Addresses</h3><p>108, Amit Court Building, Shivajinagar, Pune</p><p>D-403, Dream House Society, 4th Floor, Purnanagar, Chinchwad, Pune - 411019</p></div>
        </div>
        <div class="container footer__bottom"><p>© <span id="year"></span> B. S. Iyer &amp; Associates. All rights reserved.</p><p class="footer__credit">Made with <span aria-label="love">❤</span> by EDITH Infographics</p>${document.getElementById("landing") ? '<button type="button" class="footer__disclaimer" id="open-disclaimer">Legal Disclaimer</button>' : ""}</div>
      </footer>`;
  }

  if (!document.getElementById("disclaimer") && document.getElementById("landing")) {
    const disclaimer = document.createElement("div");
    disclaimer.id = "disclaimer";
    disclaimer.className = "disclaimer";
    disclaimer.setAttribute("role", "dialog");
    disclaimer.setAttribute("aria-modal", "true");
    disclaimer.setAttribute("aria-labelledby", "disclaimer-title");
    disclaimer.innerHTML = `
      <div class="disclaimer__panel">
        <img class="disclaimer__logo" src="${base}assets/bsi-square-logo.png" alt="B. S. Iyer &amp; Associates">
        <p class="eyebrow">Important Notice</p>
        <h2 id="disclaimer-title">Legal Website Disclaimer</h2>
        <div class="disclaimer__copy">
          <p>In accordance with the rules of the Bar Council of India, law firms are prohibited from soliciting work and advertising. By accessing this website, you acknowledge and agree that no advertisement, solicitation, invitation or inducement has been made to solicit work through this website.</p>
          <p>The use of this website does not create a lawyer-client relationship and should not be construed as an invitation to form such a relationship or as legal advice. The information is provided for general informational purposes only.</p>
          <p>We do not guarantee that the content is complete, accurate or current. B. S. Iyer &amp; Associates is not responsible for consequences arising from actions taken based on the information provided on this website.</p>
        </div>
        <button id="accept-disclaimer" class="button button--gold button--wide" type="button">I Accept</button>
      </div>`;
    document.body.prepend(disclaimer);
  }
}

injectSharedLayout();

const revealTargets = document.querySelectorAll(
  ".intro__grid, .values, .section-heading, .services, .experience__grid, .partner-grid, " +
  ".jurisdictions__inner, .contact__grid, .detail-grid, .practice-preview"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const header = document.getElementById("header");
if (header) {
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const disclaimer = document.getElementById("disclaimer");
const acceptButton = document.getElementById("accept-disclaimer");
const openDisclaimerButton = document.getElementById("open-disclaimer");

function openDisclaimer() {
  if (!disclaimer) return;
  disclaimer.hidden = false;
  document.body.classList.add("modal-open");
  acceptButton.focus();
}

function acceptDisclaimer() {
  disclaimer.hidden = true;
  document.body.classList.remove("modal-open");
}

if (acceptButton) acceptButton.addEventListener("click", acceptDisclaimer);
if (openDisclaimerButton) openDisclaimerButton.addEventListener("click", openDisclaimer);
if (disclaimer) {
  document.body.classList.add("modal-open");
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("main-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const enquiryForm = document.getElementById("enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const message = [
      "Hello, I would like to make a legal enquiry.",
      `Name: ${data.get("name")}`,
      `Mobile: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Message: ${data.get("message")}`
    ].join("\n");
    window.open(`https://wa.me/919922109963?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}
