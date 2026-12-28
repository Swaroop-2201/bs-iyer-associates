const disclaimer = document.getElementById('disclaimer');
const acceptButton = document.getElementById('accept-disclaimer');
const openDisclaimerButton = document.getElementById('open-disclaimer');

function openDisclaimer() {
  disclaimer.hidden = false;
  document.body.classList.add('modal-open');
  acceptButton.focus();
}

function acceptDisclaimer() {
  disclaimer.hidden = true;
  document.body.classList.remove('modal-open');
}

acceptButton.addEventListener('click', acceptDisclaimer);
openDisclaimerButton.addEventListener('click', openDisclaimer);

document.body.classList.add('modal-open');

document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');
navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

const enquiryForm = document.getElementById('enquiry-form');
enquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(enquiryForm);
  const message = [
    'Hello, I would like to make a legal enquiry.',
    `Name: ${data.get('name')}`,
    `Mobile: ${data.get('phone')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `Message: ${data.get('message')}`
  ].join('\n');
  window.open(`https://wa.me/919922109963?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
