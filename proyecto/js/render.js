import { esFavorito, toggleFavorito, actualizarContadorNav } from './favoritos.js';

let todosLosServicios = [];

export async function cargarServicios() {
  if (todosLosServicios.length) return todosLosServicios;
  const res = await fetch('js/data/servicios.json');
  todosLosServicios = await res.json();
  return todosLosServicios;
}

export function crearCardServicio(servicio) {
  const esFav = esFavorito(servicio.id);
  const estrellas = generarEstrellas(servicio.rating);

  const card = document.createElement('article');
  card.className = 'service-card';
  card.innerHTML = `
    <img class="service-card__img" src="${servicio.imagen}" alt="${servicio.nombre}" loading="lazy">
    <div class="service-card__body">
      <span class="service-card__category">${servicio.categoria}</span>
      <h3 class="service-card__title">${servicio.nombre}</h3>
      <p class="service-card__desc">${servicio.descripcion}</p>
      <div style="display:flex; align-items:center; gap:0.4rem; font-size:0.85rem; color: var(--color-text-muted)">
        <span>${estrellas}</span>
        <span>${servicio.rating} (${servicio.reviews} reseñas)</span>
      </div>
      <div class="service-card__footer">
        <span class="service-card__price">$${servicio.precio}</span>
        <div class="service-card__actions">
          <button class="fav-btn ${esFav ? 'active' : ''}" 
            data-id="${servicio.id}" 
            aria-label="${esFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}"
            title="${esFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
            ${esFav ? '❤️' : '🤍'}
          </button>
          <a href="detalle.html?id=${servicio.id}" class="btn btn-primary btn-sm">Ver más</a>
        </div>
      </div>
    </div>
  `;

  card.querySelector('.fav-btn').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const id = parseInt(btn.dataset.id);
    const agregado = toggleFavorito(id);
    btn.classList.toggle('active', agregado);
    btn.textContent = agregado ? '❤️' : '🤍';
    btn.setAttribute('aria-label', agregado ? 'Quitar de favoritos' : 'Agregar a favoritos');
  });

  return card;
}

export function renderizarServicios(contenedor, servicios) {
  contenedor.innerHTML = '';
  if (!servicios.length) {
    contenedor.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">🔍</div>
        <h3>Sin resultados</h3>
        <p>Probá con otro filtro o búsqueda.</p>
      </div>`;
    return;
  }
  servicios.forEach(s => contenedor.appendChild(crearCardServicio(s)));
}

function generarEstrellas(rating) {
  const llenas = Math.floor(rating);
  const media = rating % 1 >= 0.5 ? 1 : 0;
  return '⭐'.repeat(llenas) + (media ? '✨' : '');
}
