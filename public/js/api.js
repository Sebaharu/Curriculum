const API = '/api';

function getToken() { return localStorage.getItem('token'); }
function getUser() {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
}
function saveSession(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
}
function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

async function api(path, options = {}) {
  const headers = { 'Accept': 'application/json', ...(options.headers || {}) };
  if (options.body) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (token) headers['Authorization'] = 'Bearer ' + token;

  const res = await fetch(API + path, { ...options, headers });
  let data = null;
  try { data = await res.json(); } catch { /* sin cuerpo */ }

  if (!res.ok) {
    if (res.status === 401 && token) {
      clearSession();
      window.location.href = 'login.html';
    }
    const err = new Error((data && data.message) || 'Error ' + res.status);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

async function login(email, password) {
  const data = await api('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  saveSession(data);
  return data;
}

async function logout() {
  try { await api('/logout', { method: 'POST' }); } catch { /* token ya inválido */ }
  clearSession();
  window.location.href = 'index.html';
}

function renderNav() {
  const nav = document.getElementById('nav-links');
  if (!nav) return;
  nav.innerHTML = '';
  const add = (text, href) => {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = href;
    nav.appendChild(a);
    return a;
  };
  add('Inicio', 'index.html');
  if (getToken()) {
    add('Administrar mi CV', 'admin.html');
    const out = add('Cerrar sesión', '#');
    out.addEventListener('click', (e) => { e.preventDefault(); logout(); });
  } else {
    add('Iniciar sesión', 'login.html');
  }
}

function iniciales(nombre) {
  return (nombre || '?').split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
}