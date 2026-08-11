document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     PRELOADER + ANIMACIÓN DE ENTRADA DEL HERO
     ============================================================ */
  const preloader = document.getElementById('preloader');
  let heroEntranceDone = false;

  function playHeroEntrance() {
    const items = document.querySelectorAll('.hero-reveal');
    items.forEach((el, i) => {
      setTimeout(() => el.classList.add('hero-in'), i * 130);
    });
    setTimeout(() => { heroEntranceDone = true; }, items.length * 130 + 900);
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('loaded');
      setTimeout(playHeroEntrance, 450);
    }, 400);
  });

  /* ============================================================
     NAVBAR: fondo al hacer scroll + link activo
     ============================================================ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 140;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
    });

    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ============================================================
     MENÚ HAMBURGUESA (móvil)
     ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinksMenu = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link, .btn-nav').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksMenu.classList.remove('active');
    });
  });

  /* ============================================================
     SCROLL REVEAL (Intersection Observer)
     ============================================================ */
  const revealItems = document.querySelectorAll('[data-aos]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('aos-visible'), i % 4 * 90);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      item.classList.add('aos-visible');
    } else {
      revealObserver.observe(item);
    }
  });

  /* ============================================================
     TYPEWRITER — roles en el hero
     ============================================================ */
  const roles = [
    'Animador 3D',
    'Desarrollador de Videojuegos',
    'Editor de Video',
    'Creador de Contenido',
    'Diseñador Gráfico',
    'Desarrollador Web Full Stack'
  ];
  const typedEl = document.getElementById('typedText');
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();

  /* ============================================================
     CONTADOR DE ESTADÍSTICAS
     ============================================================ */
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute('data-count');
        let count = 0;
        const step = Math.max(target / 60, 1);
        const update = () => {
          count += step;
          if (count < target) {
            el.textContent = Math.floor(count);
            requestAnimationFrame(update);
          } else {
            el.textContent = target;
          }
        };
        update();
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(stat => statObserver.observe(stat));

  /* ============================================================
     FILTROS DE PORTAFOLIO
     ============================================================ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hide', !match);
      });
    });
  });

  /* ============================================================
     FORMULARIO DE CONTACTO (front-end, vía mailto)
     ============================================================ */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    const body = `Nombre: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:masterhoperxd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    formNote.textContent = 'Abriendo tu cliente de correo…';
    setTimeout(() => { formNote.textContent = ''; form.reset(); }, 4000);
  });

  /* ============================================================
     AÑO EN FOOTER
     ============================================================ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ============================================================
     BACK TO TOP
     ============================================================ */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     PARALLAX AL HACER SCROLL (blobs, foto, visual "orbit")
     ============================================================ */
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]')).map(el => ({
    el,
    speed: parseFloat(el.getAttribute('data-parallax'))
  }));

  const heroSection = document.querySelector('.hero');
  const heroTextEl = document.querySelector('.hero-text');
  const heroPhotoEl = document.getElementById('heroPhotoParallax');

  function updateParallax() {
    const y = window.scrollY;

    parallaxItems.forEach(({ el, speed }) => {
      el.style.transform = `translateY(${y * speed}px)`;
    });

    // Efecto de "salida" del hero: se desvanece y se aleja al hacer scroll
    // (se activa solo después de que termina la animación de entrada)
    if (heroSection && heroEntranceDone) {
      const heroHeight = heroSection.offsetHeight;
      const progress = Math.min(y / (heroHeight * 0.8), 1);
      const fade = 1 - progress;
      const shift = progress * 60;

      if (heroTextEl) {
        heroTextEl.style.opacity = fade;
        heroTextEl.style.transform = `translateY(${shift * 0.6}px)`;
      }
      if (heroPhotoEl) {
        heroPhotoEl.style.opacity = fade;
      }
    }
  }

  let parallaxTicking = false;
  window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
      requestAnimationFrame(() => {
        updateParallax();
        parallaxTicking = false;
      });
      parallaxTicking = true;
    }
  });
  updateParallax();

  /* ============================================================
     TILT 3D DE LA FOTO CON EL MOUSE
     ============================================================ */
  const photoFrame = document.getElementById('photoFrame');
  if (photoFrame && window.matchMedia('(hover: hover)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = photoFrame.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const clampedX = Math.max(-1, Math.min(1, dx));
      const clampedY = Math.max(-1, Math.min(1, dy));

      photoFrame.style.transform = `rotateY(${clampedX * 10}deg) rotateX(${clampedY * -10}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      photoFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ============================================================
     PARTÍCULAS DE FONDO (canvas ligero)
     ============================================================ */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    }));
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.5)';
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  if (!prefersReducedMotion) {
    resizeCanvas();
    initParticles();
    animateParticles();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
  }

});
