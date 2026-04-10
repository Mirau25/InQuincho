const FAV_KEY = 'servicios_favoritos';

export function getFavoritos() {
  return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
}

export function esFavorito(id) {
  return getFavoritos().includes(id);
}

export function toggleFavorito(id) {
  const favs = getFavoritos();
  const idx = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
  } else {
    favs.splice(idx, 1);
  }
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  actualizarContadorNav();
  return idx === -1; // true = fue agregado
}

export function actualizarContadorNav() {
  const count = getFavoritos().length;
  const badge = document.querySelector('.fav-count');
  if (!badge) return;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}
