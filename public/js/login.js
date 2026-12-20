renderNav();

if (getToken()) window.location.href = 'admin.html';

document.getElementById('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const err = document.getElementById('error');
  err.textContent = '';
  try {
    await login(
      document.getElementById('email').value,
      document.getElementById('password').value
    );
    window.location.href = 'admin.html';
  } catch (ex) {
    err.textContent = ex.status === 401 || ex.status === 422
      ? 'Correo o contraseña incorrectos.'
      : 'Error: ' + ex.message;
  }
});