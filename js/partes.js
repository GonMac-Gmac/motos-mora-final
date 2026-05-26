document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('partsGrid');
  const searchInput = document.getElementById('searchParts');
  const pills = document.querySelectorAll('.filter-pill');
  
  let currentCat = 'todas';
  let currentTerm = '';

  if (!grid) return;

  fetch('./data/partes.json')
    .then(res => res.json())
    .then(partes => {
      window.partesData = partes; 
      renderPartes(); 
    })
    .catch(err => {
      console.error("Error cargando JSON de partes:", err);
      grid.innerHTML = '<p style="text-align:center; padding:40px;">Error al cargar los repuestos.</p>';
    });

  function renderPartes() {
    grid.innerHTML = '';
    
    window.partesData.forEach(p => {
      const cat = p.category.toLowerCase();
      const name = p.name.toLowerCase();
      
      const isCat = currentCat === 'todas' || cat.includes(currentCat);
      const isTerm = !currentTerm || name.includes(currentTerm) || cat.includes(currentTerm);
      
      if (isCat && isTerm) {
        grid.innerHTML += `
          <div class="cat-card animated-fade">
            <div class="cat-card-img-wrap" style="height: 180px; padding: 15px;">
              <img src="${p.image}" alt="${p.name}" style="object-fit: contain;">
            </div>
            <div class="cat-card-body">
              <div class="cat-card-cat" style="color: var(--dark); font-weight:800;">${p.category}</div>
              <div class="cat-card-name" style="font-size: 1.2rem;">${p.name}</div>
              <p style="font-size: 0.85rem; color: var(--gray); margin-bottom: 15px; line-height: 1.4;">${p.desc}</p>
              
              <a href="https://wa.me/51941934802?text=Hola,%20me%20interesa%20el%20repuesto:%20${p.name}" target="_blank" class="cat-card-btn" style="text-decoration: none; display:block;">
                <i class="fa-brands fa-whatsapp"></i> Consultar Stock
              </a>
            </div>
          </div>
        `;
      }
    });
  }

  // Filtros
  pills.forEach(p => {
    p.addEventListener('click', () => {
      currentCat = p.dataset.cat;
      pills.forEach(btn => btn.classList.remove('active'));
      p.classList.add('active');
      renderPartes();
    });
  });

  // Buscador
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentTerm = searchInput.value.toLowerCase().trim();
      renderPartes();
    });
  }
});