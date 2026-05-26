(function () {
  // Hamburger
  const ham = document.getElementById('hamburger');
  const menu = document.getElementById('fullMenu');
  const close = document.getElementById('closeMenu');
  ham.addEventListener('click', () => menu.classList.add('open'));
  close.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

  // Nav shrink
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.height = window.scrollY > 60 ? '58px' : '72px';
  }, { passive: true });

  // Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });
})();
