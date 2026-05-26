/* ============================================
   MOTOS MORA — filtros.js (For catalogo.html)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const cards    = document.querySelectorAll('.cat-card');
  const pills    = document.querySelectorAll('.filter-pill');
  const types    = document.querySelectorAll('.type-card');
  const searchIn = document.getElementById('searchInput');
  const noRes    = document.getElementById('noResults');
  const resCnt   = document.getElementById('resultsCount');
  let activeCat  = 'todas';

  if (cards.length > 0) {
    function updateResults() {
      const term = searchIn ? searchIn.value.toLowerCase().trim() : '';
      let n = 0;
      cards.forEach(c => {
        const cats  = c.dataset.cat || '';
        const name  = (c.dataset.name || '').toLowerCase();
        const catOk = activeCat === 'todas' || cats.includes(activeCat);
        const srOk  = !term || name.includes(term) || cats.includes(term);
        if (catOk && srOk) { c.classList.remove('hidden'); n++; }
        else c.classList.add('hidden');
      });
      if (noRes) noRes.style.display = n === 0 ? 'block' : 'none';
      if (resCnt) resCnt.innerHTML = `Mostrando <strong>${n}</strong> moto${n !== 1 ? 's' : ''}`;
    }

    function setActive(cat) {
      activeCat = cat;
      pills.forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
      types.forEach(t => t.classList.toggle('active', t.dataset.type === cat));
      updateResults();
    }

    // Global function to be called from inline onclick (like footer links)
    window.filterBy = function(cat) { 
        setActive(cat); 
        window.scrollTo({ top: 300, behavior: 'smooth' }); 
        return false; 
    };

    pills.forEach(p => p.addEventListener('click', () => setActive(p.dataset.cat)));
    types.forEach(t => t.addEventListener('click', () => setActive(t.dataset.type)));
    
    if (searchIn) {
        searchIn.addEventListener('input', updateResults);
        searchIn.addEventListener('keydown', e => { if (e.key === 'Enter') updateResults(); });
    }
    
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', updateResults);

    updateResults();
  }
});
