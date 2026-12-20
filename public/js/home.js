async function cargarPerfiles() {
  const cont = document.getElementById('tarjetas');
  try {
    const perfiles = await api('/perfiles');
    cont.innerHTML = '';
    perfiles.forEach(p => {
      const nombre = p.user ? p.user.name : 'Integrante';

      const card = document.createElement('article');
      card.className = 'card';

      let foto;
      if (p.foto) {
        foto = document.createElement('img');
        foto.src = p.foto;
        foto.alt = 'Foto de ' + nombre;
        foto.className = 'avatar';
      } else {
        foto = document.createElement('div');
        foto.className = 'avatar avatar-placeholder';
        foto.textContent = iniciales(nombre);
      }

      const h3 = document.createElement('h3');
      h3.textContent = nombre;
      const titulo = document.createElement('p');
      titulo.className = 'titulo';
      titulo.textContent = p.titulo || '';
      const desc = document.createElement('p');
      desc.textContent = p.descripcion || '';
      const link = document.createElement('a');
      link.className = 'btn';
      link.href = 'perfil.html?id=' + p.id;
      link.textContent = 'Ver currículum';

      card.append(foto, h3, titulo, desc, link);
      cont.appendChild(card);
    });
  } catch (e) {
    cont.textContent = 'No se pudieron cargar los perfiles: ' + e.message;
  }
}

renderNav();
cargarPerfiles();