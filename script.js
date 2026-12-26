/* =========================================================
   jishnu Portfolio – script.js
   ========================================================= */

/* ---------- EDIT YOUR CONTACT DETAILS HERE ---------- */
const CONTACT = {
  email: 'g.jishnu168@gmail.com',                       // your email address
  linkedin: 'https://www.linkedin.com/in/jishnu-g-87b829418/',  // your LinkedIn URL
  github: 'https://github.com/jishnu26bsccs-js'             // your GitHub URL
};

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Loading animation */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 500));
  setTimeout(() => loader.classList.add('hide'), 3000); // safety fallback

  /* 2. Fill every contact link from CONTACT, and the visible email text */
  document.querySelectorAll('[data-link]').forEach(a => {
    const key = a.dataset.link;
    if (key === 'email') {
      a.href = 'mailto:' + CONTACT.email;
    } else {
      a.href = CONTACT[key];
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  document.getElementById('emailText').textContent = CONTACT.email;
  document.getElementById('year').textContent = new Date().getFullYear();

  /* 3. Typing effect for the role */
  const typed = document.getElementById('typed');
  const role = 'Frontend Developer';
  let count = 0;
  const typeNext = () => {
    typed.textContent = role.slice(0, ++count);
    if (count < role.length) setTimeout(typeNext, 85);
  };
  setTimeout(typeNext, 700);

  /* 4. Mobile navigation */
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navLinks');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* 5. Scroll reveal, with a small stagger inside each grid */
  document.querySelectorAll('.skills-grid, .projects-grid, .strengths-grid, .highlights').forEach(grid =>
    [...grid.children].forEach((el, n) => { el.dataset.delay = (n % 4) * 120 + 'ms'; })
  );
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.transitionDelay = el.dataset.delay || '';
      el.classList.add('show');
      obs.unobserve(el);
      setTimeout(() => { el.style.transitionDelay = ''; }, 1500); // keep hover effects snappy
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* 6. Navbar background, active link highlight, back-to-top button */
  const navbar = document.getElementById('navbar');
  const toTop = document.getElementById('toTop');
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...menu.querySelectorAll('a')];
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 600);
    const current = sections.filter(s => y >= s.offsetTop - 200).pop();
    if (current) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* 7. Mouse spotlight on glass cards */
  document.querySelectorAll('.glass').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });

  /* 8. Custom cursor (only on desktop with a mouse) */
  if (window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
    document.body.classList.add('has-cursor');
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('pointermove', e => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    });
    const followRing = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(followRing);
    };
    followRing();
    document.querySelectorAll('a, button, .glass').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  /* 9. Contact form: validates the fields, then opens the visitor's email app with the message filled in */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const message = (data.get('message') || '').trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || !message) {
      status.textContent = 'Please enter your name, a valid email address and a message.';
      status.classList.add('error');
      return;
    }
    status.classList.remove('error');
    status.textContent = 'Opening your email app…';
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    form.reset();
  });

});