function el(tag, texto, clase) {
  const e = document.createElement(tag);
  if (texto !== undefined && texto !== null) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}

function seccion(titulo, items, pintar) {
  const s = el('section', null, 'seccion');
  s.appendChild(el('h2', titulo));
  if (!items.length) {
    s.appendChild(el('p', 'Sin información registrada.', 'vacio'));
  } else {
    items.forEach(i => s.appendChild(pintar(i)));
  }
  return s;
}

function fechaTxt(f) { return f ? f.substring(0, 10) : ''; }

async function cargarPerfil() {
  const id = new URLSearchParams(window.location.search).get('id');
  const cab = document.getElementById('cabecera');
  const cont = document.getElementById('secciones');

  if (!id) { cab.textContent = 'Falta el parámetro id.'; return; }

  try {
    const [perfil, cursos, habilidades, experiencias, proyectos] = await Promise.all([
      api('/perfiles/' + id),
      api('/cursos?perfil_id=' + id),
      api('/habilidades?perfil_id=' + id),
      api('/experiencias?perfil_id=' + id),
      api('/proyectos?perfil_id=' + id),
    ]);

    const nombre = perfil.user ? perfil.user.name : 'Integrante';
    document.title = nombre + ' - CV Digital';

    cab.innerHTML = '';
    let foto;
    if (perfil.foto) {
      foto = el('img', null, 'avatar');
      foto.src = perfil.foto;
      foto.alt = 'Foto de ' + nombre;
    } else {
      foto = el('div', iniciales(nombre), 'avatar avatar-placeholder');
    }
    cab.append(foto, el('h1', nombre), el('p', perfil.titulo || '', 'titulo'));

    cont.innerHTML = '';

    const sobre = el('section', null, 'seccion');
    sobre.appendChild(el('h2', 'Presentación'));
    sobre.appendChild(el('p', perfil.descripcion || 'Sin descripción.'));
    if (perfil.email_contacto) sobre.appendChild(el('p', 'Correo: ' + perfil.email_contacto, 'meta'));
    if (perfil.telefono) sobre.appendChild(el('p', 'Teléfono: ' + perfil.telefono, 'meta'));
    cont.appendChild(sobre);
        const formacion = el('section', null, 'seccion');
    formacion.appendChild(el('h2', 'Formación académica'));
    const pf = el('p', perfil.formacion || 'Sin información registrada.', perfil.formacion ? '' : 'vacio');
    pf.style.whiteSpace = 'pre-line';
    formacion.appendChild(pf);
    cont.appendChild(formacion);

    cont.appendChild(seccion('Cursos aprobados', cursos, c => {
      const d = el('div', null, 'item');
      d.appendChild(el('strong', c.nombre));
      d.appendChild(el('div', [c.institucion, fechaTxt(c.fecha)].filter(Boolean).join(' · '), 'meta'));
      return d;
    }));

    cont.appendChild(seccion('Habilidades técnicas', habilidades, h => {
      const d = el('div', null, 'item');
      d.appendChild(el('strong', h.nombre));
      if (h.nivel) d.appendChild(el('span', ' — ' + h.nivel, 'meta'));
      return d;
    }));

    cont.appendChild(seccion('Experiencia laboral', experiencias, x => {
      const d = el('div', null, 'item');
      d.appendChild(el('strong', x.cargo + ' en ' + x.empresa));
      const rango = [fechaTxt(x.fecha_inicio), fechaTxt(x.fecha_fin) || 'actualidad'].join(' a ');
      d.appendChild(el('div', rango, 'meta'));
      if (x.descripcion) d.appendChild(el('p', x.descripcion));
      return d;
    }));

    cont.appendChild(seccion('Proyectos', proyectos, p => {
      const d = el('div', null, 'item');
      d.appendChild(el('strong', p.titulo));
      if (p.descripcion) d.appendChild(el('p', p.descripcion));
      if (p.url) {
        const a = el('a', p.url);
        a.href = p.url;
        a.target = '_blank';
        a.rel = 'noopener';
        d.appendChild(a);
      }
      return d;
    }));
  } catch (e) {
    cab.textContent = 'No se pudo cargar el perfil: ' + e.message;
  }
}

renderNav();
cargarPerfil();