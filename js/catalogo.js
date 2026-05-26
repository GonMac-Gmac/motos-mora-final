document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('catGrid');
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const pills = document.querySelectorAll('.filter-pill');
  const resCnt = document.getElementById('resultsCount');
  
  let currentCat = 'todas';
  let currentTerm = '';

  if (!grid) return;

  // Cargar datos
  fetch('./data/motos.json')
    .then(res => {
      if (!res.ok) throw new Error("No se pudo cargar el JSON");
      return res.json();
    })
    .then(motos => {
      window.motosData = motos; 
      renderMotos(); 
    })
    .catch(err => {
      console.error("Error cargando JSON:", err);
      grid.innerHTML = '<p style="text-align:center; padding:40px;">Error al cargar el catálogo.</p>';
    });

  // Dibujar tarjetas
  function renderMotos() {
    grid.innerHTML = '';
    let count = 0;
    
    window.motosData.forEach(m => {
      const catFilter = m.categoryFilter ? m.categoryFilter.toLowerCase() : '';
      const nameM = m.name ? m.name.toLowerCase() : '';
      
      // Filtros básicos
      const isCat = currentCat === 'todas' || catFilter.includes(currentCat);
      const isTerm = !currentTerm || nameM.includes(currentTerm) || catFilter.includes(currentTerm);
      
      if (isCat && isTerm) {
        count++;
        
        let badgesHTML = '';
        if (m.badges && m.badges.length > 0) {
          badgesHTML = '<div class="cat-card-badges">';
          m.badges.forEach(b => { badgesHTML += `<span class="badge ${b.class}">${b.text}</span>`; });
          badgesHTML += '</div>';
        }

        // Tarjeta sin precio
        grid.innerHTML += `
          <div class="cat-card animated-fade" onclick="window.location.href='moto.html?id=${m.id}'">
            ${badgesHTML}
            <div class="cat-card-img-wrap">
              <img src="${m.image}" alt="${m.name}" loading="lazy">
            </div>
            <div class="cat-card-body">
              <div class="cat-card-cat">${m.category}</div>
              <div class="cat-card-name">${m.name}</div>
              
              <div class="cat-card-specs">
                <span><strong>Motor:</strong> ${m.specs.cc}</span>
                <span><strong>Potencia:</strong> ${m.specs.hp}</span>
                <span><strong>Transm:</strong> ${m.specs.trans}</span>
              </div>
              
              <span class="cat-card-btn" style="margin-top: 15px;">Ver Detalles</span>
            </div>
          </div>
        `;
      }
    });

    if (resCnt) resCnt.innerHTML = `Mostrando <strong>${count}</strong> modelo${count !== 1 ? 's' : ''}`;
    if (count === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:60px 0; color:var(--gray);"><strong>Sin resultados</strong><br>Intenta ajustar la búsqueda.</div>';
    }
  }

  // Eventos de Categoría
  window.setCategory = function(cat) {
    currentCat = cat;
    pills.forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
    renderMotos();
  }
  pills.forEach(p => p.addEventListener('click', () => setCategory(p.dataset.cat)));

  window.filterBy = function(cat) { 
    setCategory(cat); 
    window.scrollTo({ top: 300, behavior: 'smooth' }); 
    return false; 
  };

  // Eventos de Búsqueda
  function triggerSearch() {
    currentTerm = searchInput.value.toLowerCase().trim();
    renderMotos();
  }
  
  if (searchBtn) searchBtn.addEventListener('click', triggerSearch);
  if (searchInput) {
    searchInput.addEventListener('input', triggerSearch);
    searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') triggerSearch(); });
  }
});