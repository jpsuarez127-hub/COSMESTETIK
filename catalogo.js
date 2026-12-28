const filtros = document.querySelector('.filters');
const lista = document.querySelector('.service-grid');
const opciones = { todos: 'Todos', ...categorias };
const inicial = new URLSearchParams(location.search).get('categoria');

function mostrar(clave) {
  for (const boton of filtros.children) {
    boton.setAttribute('aria-pressed', boton.value === clave);
  }
  lista.replaceChildren();
  const visibles = tratamientos.filter((t) => clave === 'todos' || t.categoria === clave);
  document.querySelector('#resultado').textContent = visibles.length
    ? visibles.length + (visibles.length === 1 ? ' tratamiento' : ' tratamientos')
    : 'Aún no hay tratamientos en esta categoría. Toca Todos para ver las otras opciones.';
  for (const t of visibles) {
    const ficha = document.createElement('article');
    ficha.className = 'service-card';
    ficha.innerHTML = `
      <div class="service-body">
        <div class="service-meta"><span></span><span></span></div>
        <h2></h2><p></p>
        <details><summary>Más información</summary>
          <p>La atención se adapta a las necesidades de tu piel y bienestar.</p>
        </details>
        <div class="service-bottom"><strong></strong>
          <a class="button main-cta">Reservar <span aria-hidden="true">↗</span></a>
        </div>
      </div>`;
    if (t.imagen) {
      const foto = new Image();
      foto.alt = '';
      foto.loading = 'lazy';
      foto.src = t.imagen;
      ficha.prepend(foto);
    }
    ficha.querySelector('.service-meta span').textContent = categorias[t.categoria];
    ficha.querySelector('.service-meta span:last-child').textContent = t.minutos + ' min';
    ficha.querySelector('h2').textContent = t.nombre;
    ficha.querySelector('p').textContent = t.descripcion;
    ficha.querySelector('strong').textContent = precioUSD(t.precio);
    const enlace = ficha.querySelector('a');
    enlace.href = 'reservar.html?tratamiento=' + encodeURIComponent(t.id);
    enlace.setAttribute('aria-label', 'Reservar ' + t.nombre);
    lista.append(ficha);
  }
}

for (const [clave, titulo] of Object.entries(opciones)) {
  const boton = document.createElement('button');
  boton.value = clave;
  boton.textContent = titulo;
  boton.addEventListener('click', () => {
    mostrar(clave);
    history.replaceState(null, '', '?categoria=' + clave);
  });
  filtros.append(boton);
}
mostrar(Object.hasOwn(opciones, inicial) ? inicial : 'todos');
