
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

// Mobile menu
menu.addEventListener('click', () => {
  nav.classList.toggle('open');

  menu.textContent = nav.classList.contains('open')
    ? '✕'
    : '☰';
});

// Menu close after clicking a link
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.textContent = '☰';
  });
});

// Current year in footer
document.getElementById('year').textContent =
  new Date().getFullYear();

// Contact form WhatsApp submission
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const message = [
    'Hello Visual Guru Ji!',
    `Name: ${data.get('name')}`,
    `Business: ${data.get('business') || 'Not provided'}`,
    `Service: ${data.get('service')}`,
    `Project details: ${data.get('message') || 'Not provided'}`
  ].join('\n');

  window.open(
    `https://wa.me/916377832104?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
});
