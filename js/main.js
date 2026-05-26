/* ============================================
   MOTOS MORA — main.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HAMBURGER MENU ── */
  const hamburger = document.getElementById('hamburger');
  const fullMenu  = document.getElementById('fullMenu');
  const closeMenu = document.getElementById('closeMenu');
  
  if (hamburger && fullMenu) {
    hamburger.addEventListener('click', () => fullMenu.classList.add('open'));
    if (closeMenu) closeMenu.addEventListener('click', () => fullMenu.classList.remove('open'));
    fullMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => fullMenu.classList.remove('open'))
    );
  }

  /* ── NAV SHRINK ── */
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.height = window.scrollY > 60 ? '58px' : '72px';
    }, { passive: true });
  }

  /* ── COUNTER ANIMATION ── */
  function fmtStat(el, n) {
    const t = +el.dataset.target;
    if (t >= 10000) return '+' + Math.round(n / 1000) + 'k';
    if (t >= 10)    return '+' + Math.round(n);
    return Math.round(n);
  }

  if ('IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el  = en.target;
        const tgt = +el.dataset.target;
        const t0  = performance.now();
        const dur = 1400;
        (function tick(now) {
          const p = Math.min((now - t0) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = fmtStat(el, e * tgt);
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.dist-stat-num[data-target]').forEach(el => cObs.observe(el));

    /* fade-in cards */
    const fObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.style.opacity   = '1';
        en.target.style.transform = 'translateY(0)';
        fObs.unobserve(en.target);
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.noticia-card, .serv-card, .qa-item').forEach(el => {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition= 'opacity 0.5s ease, transform 0.5s ease';
      fObs.observe(el);
    });
  }


  /* ==========================================
     1. LÓGICA DEL HERO SLIDER (Banner Principal)
     ========================================== */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const slideNum = document.getElementById('slideNum');
  let currentSlide = 0;

  if (slides.length > 0 && dots.length > 0) {
    function goToSlide(index) {
      // Quitamos la clase 'active' al actual
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      
      // Actualizamos al nuevo índice
      currentSlide = index;
      
      // Ponemos la clase 'active' al nuevo
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
      
      // Actualizamos el numerito (01, 02, 03)
      if (slideNum) slideNum.textContent = '0' + (currentSlide + 1);
    }

    // Le damos click a cada puntito
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
      });
    });

    // (Opcional) Hacer que cambie solo cada 5 segundos
    setInterval(() => {
      let nextSlide = (currentSlide + 1) % slides.length;
      goToSlide(nextSlide);
    }, 5000);
  }

  /* ==========================================
     2. LÓGICA DEL MOTO VIEWER (Flechas < >)
     ========================================== */
  const vPrev = document.getElementById('vPrev');
  const vNext = document.getElementById('vNext');
  const vImg = document.getElementById('viewerImg');
  const vName = document.getElementById('vName');
  const vCC = document.getElementById('vCC');
  const vHP = document.getElementById('vHP');
  const vTrans = document.getElementById('vTrans');
  const vBadge = document.getElementById('vBadge');

  if (vPrev && vNext) {
    // Vamos a leer las motos de tu JSON para que el visor sea automático
    fetch('/data/motos.json')
      .then(res => res.json())
      .then(motos => {
        // Tomamos solo las primeras 4 motos para este carrusel
        let viewerMotos = motos.slice(0, 4);
        let vIndex = 0;

        function updateViewer() {
          // Aplicamos un pequeño efecto visual (opcional)
          vImg.style.opacity = 0.5;
          
          setTimeout(() => {
            let m = viewerMotos[vIndex];
            vImg.src = m.image;
            vName.textContent = m.name;
            vCC.textContent = m.specs.cc;
            vHP.textContent = m.specs.hp;
            vTrans.textContent = m.specs.trans;
            
            if (m.badges && m.badges.length > 0) {
              vBadge.textContent = m.badges[0].text;
              vBadge.style.display = 'block';
            } else {
              vBadge.style.display = 'none';
            }
            vImg.style.opacity = 1; // Restaurar opacidad
          }, 200);
        }

        // Clic en flecha izquierda
        vPrev.addEventListener('click', () => {
          vIndex = (vIndex - 1 + viewerMotos.length) % viewerMotos.length;
          updateViewer();
        });

        // Clic en flecha derecha
        vNext.addEventListener('click', () => {
          vIndex = (vIndex + 1) % viewerMotos.length;
          updateViewer();
        });

        // Cargar la primera moto al iniciar
        updateViewer();
      })
      .catch(err => console.log("Error cargando motos para el visor:", err));
  }
});

