if (!getToken()) window.location.href = 'login.html';

function el(tag, texto, clase) {
  const e = document.createElement(tag);
  if (texto !== undefined && texto !== null) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}

function aviso(texto, ok = true) {
  const s = document.getElementById('estado');
  s.textContent = texto;
  s.className = ok ? 'ok' : 'fallo';
  setTimeout(() => { s.className = ''; s.textContent = ''; }, 4000);
}

function mensajeError(e) {
  if (e.data && e.data.errors) return Object.values(e.data.errors).flat().join(' ');
  return e.message;
}

const f10 = v => (v ? String(v).substring(0, 10) : '');

const ENTIDADES = [
  { clave: 'cursos', titulo: 'Cursos aprobados',
    campos: [
      { n: 'nombre', l: 'Nombre', t: 'text', req: true },
      { n: 'institucion', l: 'Institución', t: 'text' },
      { n: 'fecha', l: 'Fecha', t: 'date' } ],
    resumen: i => i.nombre + (i.institucion ? ' — ' + i.institucion : '') },
  { clave: 'habilidades', titulo: 'Habilidades técnicas',
    campos: [
      { n: 'nombre', l: 'Habilidad', t: 'text', req: true },
      { n: 'nivel', l: 'Nivel', t: 'text' } ],
    resumen: i => i.nombre + (i.nivel ? ' (' + i.nivel + ')' : '') },
  { clave: 'experiencias', titulo: 'Experiencia laboral',
    campos: [
      { n: 'cargo', l: 'Cargo', t: 'text', req: true },
      { n: 'empresa', l: 'Empresa', t: 'text', req: true },
      { n: 'fecha_inicio', l: 'Fecha de inicio', t: 'date' },
      { n: 'fecha_fin', l: 'Fecha de término', t: 'date' },
      { n: 'descripcion', l: 'Descripción', t: 'textarea', full: true } ],
    resumen: i => i.cargo + ' en ' + i.empresa },
  { clave: 'proyectos', titulo: 'Proyectos',
    campos: [
      { n: 'titulo', l: 'Título', t: 'text', req: true },
      { n: 'url', l: 'URL', t: 'text' },
      { n: 'descripcion', l: 'Descripción', t: 'textarea', full: true } ],
    resumen: i => i.titulo }
];

function crearCampo(c, valor) {
  const lab = el('label', c.l + (c.req ? ' *' : ''));
  if (c.full) lab.classList.add('full');
  const inp = c.t === 'textarea' ? document.createElement('textarea') : document.createElement('input');
  if (c.t !== 'textarea') inp.type = c.t;
  if (c.t === 'textarea') inp.rows = 3;
  inp.name = c.n;
  inp.required = !!c.req;
  inp.value = c.t === 'date' ? f10(valor) : (valor || '');
  lab.appendChild(inp);
  return lab;
}

function leerForm(form, campos) {
  const body = {};
  campos.forEach(c => {
    const v = form.elements[c.n].value.trim();
    body[c.n] = v === '' && !c.req ? null : v;
  });
  return body;
}

function montarEntidad(cfg, perfilId, cont) {
  const sec = el('section', null, 'seccion');
  sec.appendChild(el('h2', cfg.titulo));
  const lista = el('div');
  const form = el('form', null, 'admin-form');
  let editando = null;

  cfg.campos.forEach(c => form.appendChild(crearCampo(c, '')));
  const guardar = el('button', 'Agregar', 'btn btn-chico');
  guardar.type = 'submit';
  const cancelar = el('button', 'Cancelar edición', 'btn btn-sec btn-chico');
  cancelar.type = 'button';
  cancelar.style.display = 'none';
  const barra = el('div', null, 'full acciones');
  barra.append(guardar, cancelar);
  form.appendChild(barra);

  function reset() {
    editando = null;
    form.reset();
    guardar.textContent = 'Agregar';
    cancelar.style.display = 'none';
  }

  async function cargar() {
    lista.innerHTML = '';
    try {
      const items = await api('/' + cfg.clave + '?perfil_id=' + perfilId);
      if (!items.length) lista.appendChild(el('p', 'Sin información registrada.', 'vacio'));
      items.forEach(it => {
        const fila = el('div', null, 'fila');
        fila.appendChild(el('span', cfg.resumen(it)));
        const acc = el('div', null, 'acciones');
        const bEd = el('button', 'Editar', 'btn btn-sec btn-chico');
        const bDel = el('button', 'Eliminar', 'btn btn-danger btn-chico');
        bEd.addEventListener('click', () => {
          editando = it.id;
          cfg.campos.forEach(c => {
            form.elements[c.n].value = c.t === 'date' ? f10(it[c.n]) : (it[c.n] || '');
          });
          guardar.textContent = 'Guardar cambios';
          cancelar.style.display = '';
          form.scrollIntoView({ behavior: 'smooth' });
        });
        bDel.addEventListener('click', async () => {
          if (!confirm('¿Eliminar este elemento?')) return;
          try {
            await api('/' + cfg.clave + '/' + it.id, { method: 'DELETE' });
            aviso('Eliminado.');
            if (editando === it.id) reset();
            cargar();
          } catch (e) { aviso(mensajeError(e), false); }
        });
        acc.append(bEd, bDel);
        fila.appendChild(acc);
        lista.appendChild(fila);
      });
    } catch (e) { lista.textContent = 'Error: ' + e.message; }
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const body = leerForm(form, cfg.campos);
    try {
      if (editando) {
        await api('/' + cfg.clave + '/' + editando, { method: 'PUT', body: JSON.stringify(body) });
        aviso('Cambios guardados.');
      } else {
        await api('/' + cfg.clave, { method: 'POST', body: JSON.stringify(body) });
        aviso('Agregado.');
      }
      reset();
      cargar();
    } catch (e) { aviso(mensajeError(e), false); }
  });
  cancelar.addEventListener('click', reset);

  sec.append(lista, form);
  cont.appendChild(sec);
  cargar();
}

function montarPerfil(perfil, cont) {
  const campos = [
    { n: 'titulo', l: 'Título profesional', t: 'text', req: true },
    { n: 'email_contacto', l: 'Correo de contacto', t: 'text' },
    { n: 'telefono', l: 'Teléfono', t: 'text' },
    { n: 'foto', l: 'Foto (ruta o URL, ej. img/uno.jpg)', t: 'text' },
    { n: 'formacion', l: 'Formación académica (una por línea)', t: 'textarea', full: true },
    { n: 'descripcion', l: 'Descripción profesional', t: 'textarea', full: true }
  ];
  const sec = el('section', null, 'seccion');
  sec.appendChild(el('h2', 'Mi perfil'));
  const form = el('form', null, 'admin-form');
  campos.forEach(c => form.appendChild(crearCampo(c, perfil[c.n])));
  const b = el('button', 'Guardar perfil', 'btn btn-chico');
  b.type = 'submit';
  const barra = el('div', null, 'full acciones');
  barra.appendChild(b);
  form.appendChild(barra);

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    try {
      await api('/perfiles/' + perfil.id, { method: 'PUT', body: JSON.stringify(leerForm(form, campos)) });
      aviso('Perfil actualizado.');
    } catch (e) { aviso(mensajeError(e), false); }
  });

  sec.appendChild(form);
  cont.appendChild(sec);
}

async function iniciar() {
  const cont = document.getElementById('paneles');
  renderNav();
  try {
    const me = await api('/me');
    const uid = me.id !== undefined ? me.id : (me.user ? me.user.id : null);
    const perfiles = await api('/perfiles');
    const perfil = perfiles.find(p => p.user_id === uid);
    if (!perfil) { cont.textContent = 'No se encontró tu perfil.'; return; }

    const nombre = perfil.user ? perfil.user.name : '';
    document.getElementById('saludo').textContent = 'Administrar mi CV' + (nombre ? ' — ' + nombre : '');

    cont.innerHTML = '';
    montarPerfil(perfil, cont);
    ENTIDADES.forEach(cfg => montarEntidad(cfg, perfil.id, cont));
  } catch (e) {
    cont.textContent = 'Error al cargar: ' + e.message;
  }
}

iniciar();