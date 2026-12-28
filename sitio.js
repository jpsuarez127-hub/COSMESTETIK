const menu = document.querySelector('.mobile-nav');
document.addEventListener('click', (event) => {
  if (menu && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (menu && event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const header = document.querySelector('.site-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header', header.offsetHeight + 'px');
}).observe(header);

// Cuatro tratamientos diferentes en cada visita; el HTML conserva una selección sin JavaScript.
const destacados = document.querySelector('#tratamientos .category-grid');
if (destacados && typeof tratamientos !== 'undefined') {
  const seleccion = [...tratamientos];
  for (let i = seleccion.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [seleccion[i], seleccion[j]] = [seleccion[j], seleccion[i]];
  }
  [...destacados.querySelectorAll('.category')].forEach((tarjeta, i) => {
    const t = seleccion[i];
    tarjeta.href = 'reservar.html?tratamiento=' + encodeURIComponent(t.id);
    tarjeta.querySelector('h3').textContent = t.nombre;
    tarjeta.querySelector('p').textContent = t.minutos + ' min · ' + precioUSD(t.precio);
  });
}
