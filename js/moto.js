document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const motoId = urlParams.get('id');
  const container = document.getElementById('moto-detail');

  if (motoId && container) {
    fetch('/data/motos.json') 
      .then(res => {
        if (!res.ok) throw new Error("No se pudo cargar el archivo JSON");
        return res.json();
      })
      .then(motos => {
        const moto = motos.find(m => m.id === motoId);
        
        if (moto) {
          
          // Extracción de datos con valores por defecto si no existen
          const dimLargo = moto.fichaTecnica?.Dimensiones?.Largo || '-';
          const dimAncho = moto.fichaTecnica?.Dimensiones?.Ancho || '-';
          const dimAlto = moto.fichaTecnica?.Dimensiones?.Alto || '-';
          const motorTipo = moto.fichaTecnica?.Motor?.['Tipo de Motor'] || moto.specs.cc;
          const motorPotencia = moto.fichaTecnica?.Motor?.['Potencia Máxima'] || moto.specs.hp;
          const motorTanque = moto.fichaTecnica?.Motor?.Tanque || '-';
          
          // Extraer número para el círculo (Ej: "168.9" de "168.9 cc")
          const ccNumber = moto.specs.cc.replace(/[^0-9.]/g, '');

          // Badges
          let badgeHTML = '';
          if (moto.badges && moto.badges.length > 0) {
            badgeHTML = `<span class="badge ${moto.badges[0].class}" style="padding:6px 15px; font-size:0.8rem; margin-bottom:10px; display:inline-block;">${moto.badges[0].text}</span>`;
          }

          // --- NIVEL 1: PANTALLA DIVIDIDA ---
          const heroHTML = `
            <div class="split-hero">
              <div class="split-left">
                <a href="catalogo.html" class="split-back">← Volver al listado</a>
                
                <img src="${moto.image}" alt="${moto.name}" class="split-left-moto">
                
                <div class="split-left-content">
                  <div class="split-slogan">Vive tu camino diferente</div>
                  <h1 class="split-title">${moto.name.replace(' ', '<br>')}</h1>
                </div>
              </div>
              <div class="split-right">
                ${badgeHTML}
                <h2 class="split-right-title">${moto.name}</h2>
                <a href="https://wa.me/51941934802?text=Quiero%20cotizar%20la%20${moto.name}" class="btn-cotizar" target="_blank">Cotizar</a>
                <a href="https://wa.me/51941934802?text=Quiero%20financiar%20la%20${moto.name}" class="btn-financiar" target="_blank">Financiar</a>
              </div>
            </div>
          `;

          // --- NIVEL 2: SHOWROOM CENTRAL ---
          const showroomHTML = `
            <div class="showroom-section">
              <div class="showroom-hero">
                <div class="sr-left">
                  <h2 class="sr-slogan">Actitud y Control</h2>
                  <p class="sr-desc">La ${moto.name} combina diseño agresivo, tecnología y rendimiento. Pensada para quienes buscan dominar cada recorrido con estilo y comodidad absoluta.</p>
                  <img src="${moto.image}" alt="Frente" class="sr-front-img">
                  <ul class="sr-dimensions">
                    <li><span>Largo</span> <span>${dimLargo}</span></li>
                    <li><span>Ancho</span> <span>${dimAncho}</span></li>
                    <li><span>Alto</span> <span>${dimAlto}</span></li>
                  </ul>
                </div>
                <div class="sr-center">
                  <div class="sr-circle">
                    <span class="sr-cc-label">Cilindrada</span>
                    <span class="sr-cc-val">${ccNumber}<small>cc</small></span>
                  </div>
                  <div class="sr-colors">
                    <div class="color-dot" style="background: #3ebcf2;"></div>
                    <div class="color-dot" style="background: #111827;"></div>
                    <div class="color-dot" style="background: #9ca3af;"></div>
                    <div class="color-dot" style="background: #ffffff;"></div>
                  </div>
                </div>
                <div class="sr-right">
                  <div class="sr-card">
                    <div class="sr-card-title">Motor</div>
                    <div class="sr-card-val">${motorTipo}</div>
                  </div>
                  <div class="sr-card">
                    <div class="sr-card-title">Potencia</div>
                    <div class="sr-card-val">${motorPotencia}</div>
                  </div>
                  <div class="sr-card">
                    <div class="sr-card-title">Capacidad de Tanque</div>
                    <div class="sr-card-val">${motorTanque}</div>
                  </div>
                </div>
              </div>
            </div>
          `;

          // --- NIVEL 3: FICHA TÉCNICA ---
          let fichaHTML = '';
          if (moto.fichaTecnica) {
            let boxesHTML = '';
            for (const [sectionName, sectionData] of Object.entries(moto.fichaTecnica)) {
              let listHTML = '';
              for (const [key, value] of Object.entries(sectionData)) {
                listHTML += `<li><span class="ficha-label">${key}</span><span class="ficha-value">${value}</span></li>`;
              }
              boxesHTML += `
                <div class="ficha-box">
                  <h3 class="ficha-box-title">${sectionName}</h3>
                  <ul class="ficha-list">${listHTML}</ul>
                </div>
              `;
            }
            fichaHTML = `
              <div class="bg-light-gray">
                <div class="ficha-tecnica-container">
                  <h2 class="ficha-title">Especificaciones Técnicas</h2>
                  <div class="ficha-grid">
                    ${boxesHTML}
                  </div>
                </div>
              </div>
            `;
          }

          // --- UNIR LOS 3 NIVELES Y PINTAR ---
          container.innerHTML = heroHTML + showroomHTML + fichaHTML;

        } else {
          container.innerHTML = '<h2 style="text-align:center; padding:100px;">Moto no encontrada.</h2>';
        }
      })
      .catch(err => {
        console.error("Error al cargar:", err);
        container.innerHTML = '<h2 style="text-align:center; padding:100px;">Error al cargar los datos. Revisa la consola.</h2>';
      });
  } else if (container) {
    container.innerHTML = '<h2 style="text-align:center; padding:100px;">Por favor, selecciona una moto del catálogo.</h2>';
  }
});