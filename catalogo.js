const contenedor = document.querySelector('#catalogo-secciones');
const inicial = new URLSearchParams(location.search).get('categoria');
const categoriasAnteriores = { faciales: 'facial', corporales: 'silueta', piel: 'facial' };
const seleccion = categoriasAnteriores[inicial] || inicial;

for (const [indice, [clave, titulo]] of Object.entries(categorias).entries()) {
  const servicios = tratamientos.filter((t) => t.categoria === clave);
  const bloque = document.createElement('details');
  bloque.className = 'catalog-section';
  bloque.name = 'especialidades';
  bloque.id = 'seccion-' + clave;
  bloque.open = clave === seleccion;

  const cabecera = document.createElement('summary');
  cabecera.innerHTML = '<span class="catalog-number"></span><span class="catalog-heading"><span class="catalog-title"></span><span class="catalog-count"></span></span><span class="catalog-toggle" aria-hidden="true"></span>';
  cabecera.querySelector('.catalog-number').textContent = String(indice + 1).padStart(2, '0');
  cabecera.querySelector('.catalog-title').textContent = titulo;
  cabecera.querySelector('.catalog-count').textContent = servicios.length + (servicios.length === 1 ? ' tratamiento' : ' tratamientos') + ' · Toca para explorar';
  bloque.append(cabecera);

  const lista = document.createElement('div');
  lista.className = 'catalog-list';
  for (const t of servicios) {
    const ficha = document.createElement('article');
    ficha.className = 'catalog-item';
    const texto = document.createElement('div');
    const nombre = document.createElement('h3');
    nombre.textContent = t.nombre;
    texto.append(nombre);
    if (t.descripcion) {
      const desc = document.createElement('p');
      desc.textContent = t.descripcion;
      texto.append(desc);
    }
    const duracion = document.createElement('span');
    duracion.className = 'catalog-duration';
    duracion.textContent = t.minutos + ' minutos';
    texto.append(duracion);
    const precio = document.createElement('strong');
    precio.textContent = precioUSD(t.precio);
    const reservar = document.createElement('a');
    reservar.className = 'catalog-reserve';
    reservar.href = 'reservar.html?tratamiento=' + encodeURIComponent(t.id);
    reservar.textContent = 'Reservar cita ↗';
    reservar.setAttribute('aria-label', 'Reservar ' + t.nombre);
    ficha.append(texto, precio, reservar);
    lista.append(ficha);
  }
  bloque.append(lista);
  contenedor.append(bloque);
  bloque.addEventListener('toggle', () => {
    if (!bloque.open) return;
    contenedor.querySelectorAll('.catalog-section[open]').forEach((otro) => {
      if (otro !== bloque) otro.open = false;
    });
  });
}
