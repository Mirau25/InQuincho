const USERS_KEY = 'app_usuarios';
const SESSION_KEY = 'app_sesion';

export function getUsuarios() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

export function getSesion() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
}

export function registrarUsuario({ nombre, email, password }) {
  const usuarios = getUsuarios();
  if (usuarios.find(u => u.email === email)) {
    return { ok: false, mensaje: 'Ya existe una cuenta con ese email.' };
  }
  usuarios.push({ nombre, email, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
  return { ok: true };
}

export function loginUsuario({ email, password }) {
  const usuarios = getUsuarios();
  const usuario = usuarios.find(u => u.email === email && u.password === password);
  if (!usuario) {
    return { ok: false, mensaje: 'Email o contraseña incorrectos.' };
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ nombre: usuario.nombre, email: usuario.email }));
  return { ok: true, usuario };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}

// Redirige a login si no hay sesión activa
export function requiereAuth() {
  if (!getSesion()) {
    window.location.href = 'login.html';
  }
}

// Actualiza la UI del navbar según sesión
export function actualizarNavAuth() {
  const sesion = getSesion();
  const authLinks = document.getElementById('auth-links');
  if (!authLinks) return;
  if (sesion) {
    authLinks.innerHTML = `
      <span style="color: var(--color-text-muted); font-size:0.9rem">Hola, ${sesion.nombre}</span>
      <button class="btn btn-outline btn-sm" id="logout-btn">Salir</button>
    `;
    document.getElementById('logout-btn')?.addEventListener('click', logout);
  } else {
    authLinks.innerHTML = `
      <a href="login.html" class="btn btn-outline btn-sm">Iniciar sesión</a>
      <a href="registro.html" class="btn btn-primary btn-sm">Registrarse</a>
    `;
  }
}
