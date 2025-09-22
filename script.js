// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a link is clicked (mobile UX)
  mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Highlight active nav item based on current pathname (fallback if class not set in HTML)
try {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!a.classList.contains('active') && href && href.endsWith(path)) {
      a.classList.add('active');
    }
  });
} catch {}

// Avoid restoring scroll position and ensure start at top on first load
try {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.addEventListener('load', () => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }
  });
} catch {}

// Contact form handler with mailto integration and honeypot (no external service)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    // Honeypot: if filled, likely a bot -> silently ignore
    if ((data.get('company') || '').toString().trim() !== '') {
      form.reset();
      return;
    }

    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    // Build a mailto link
    const to = 'hello@synthralab.com';
    const subject = encodeURIComponent(`Yeni İletişim: ${name || 'İsimsiz'}`);
    const bodyLines = [
      `Ad: ${name}`,
      `E-posta: ${email}`,
      '',
      'Mesaj:',
      message,
      '',
      `Gönderim: ${new Date().toLocaleString()}`,
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;

    // Try opening the user's mail client
    window.location.href = mailtoLink;
    alert('Mail uygulamanız açılacaktır. Eğer açılmazsa, lütfen şu adrese e‑posta gönderin: hello@synthralab.com');
    form.reset();
  });
}
