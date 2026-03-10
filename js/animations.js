/* ══════════════════════════════════════════════════
   VidaDiabetes — animations.js
   Scroll reveal + contadores animados
   ══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  // ── SCROLL REVEAL ──────────────────────────────────
  // Observa elementos .reveal e adiciona .visible ao entrar na tela
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });


  // ── CONTADORES ANIMADOS ────────────────────────────
  // Anima números de 0 até o valor de data-target
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = +el.dataset.target;
        const duration = 1800;
        const step   = target / (duration / 16);
        let current  = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current);
        }, 16);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    counterObserver.observe(el);
  });


  // ── SMOOTH SCROLL para links do menu ───────────────
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ── HEADER: muda opacidade ao rolar ────────────────
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.style.background = 'rgba(4,15,9,0.85)';
    } else {
      header.style.background = 'rgba(4,15,9,0.55)';
    }
  });

});
