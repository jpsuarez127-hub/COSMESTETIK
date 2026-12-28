// Para activar el envío, escribe aquí el WhatsApp del negocio (593XXXXXXXXX, sin + ni espacios).
const NUMERO = '';
const activo = /^593\d{9}$/.test(NUMERO);
const horarios = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
const buscar = (selector) => document.querySelector(selector);
const pasos = Array.from(document.querySelectorAll('.step'));
const aviso = buscar('#error');
const reloj = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Guayaquil',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
function ahora() {
  const partes = Object.fromEntries(reloj.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return {
    fecha: partes.year + '-' + partes.month + '-' + partes.day,
    hora: partes.hour + ':' + partes.minute,
  };
}
function fechaLarga(iso) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('es-EC', {
    dateStyle: 'full',
    timeZone: 'UTC',
  });
}
const mesDe = (iso) => new Date(iso.slice(0, 7) + '-01T12:00:00Z');
let mes = mesDe(ahora().fecha);
let tratamiento, fecha, hora;

buscar('#aviso').hidden = activo;
buscar('#inactivo').hidden = activo;

function ir(elemento, foco = elemento.querySelector('h2')) {
  foco.focus({ preventScroll: true });
  elemento.scrollIntoView({
    block: 'start',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}
function limpiarAviso() {
  aviso.hidden = true;
  document.querySelectorAll('[aria-invalid]').forEach((campo) => {
    campo.removeAttribute('aria-invalid');
    campo.removeAttribute('aria-describedby');
  });
}
function avanzar(id) {
  limpiarAviso();
  const destino = buscar('#' + id);
  pasos.forEach((paso, i) => (paso.hidden = i > pasos.indexOf(destino)));
  ir(destino);
}
function error(id, mensaje) {
  limpiarAviso();
  const punto = buscar('#' + id);
  const paso = punto.closest('.step');
  paso.hidden = false;
  aviso.textContent = mensaje;
  aviso.hidden = false;
  if (punto === paso) {
    paso.querySelector('h2').after(aviso);
    ir(paso);
  } else {
    punto.closest('label').before(aviso);
    punto.setAttribute('aria-invalid', 'true');
    punto.setAttribute('aria-describedby', 'error');
    ir(aviso, punto);
  }
  return false;
}
function opcion(grupo, titulo, elegida, elegir) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = titulo;
  boton.setAttribute('aria-pressed', elegida);
  boton.addEventListener('click', () => {
    for (const item of grupo.children) item.setAttribute('aria-pressed', item === boton);
    elegir();
  });
  grupo.append(boton);
  return boton;
}
function elegirTratamiento(t) {
  if (tratamiento !== t) {
    fecha = hora = null;
    mes = mesDe(ahora().fecha);
  }
  tratamiento = t;
  buscar('#fecha .selection').textContent = t.nombre + ' · ' + precioUSD(t.precio);
  calendario();
  avanzar('fecha');
}
const solicitado = new URLSearchParams(location.search).get('tratamiento');
for (const t of tratamientos) {
  const elegido = String(t.id) === solicitado;
  const boton = opcion(buscar('.choices'), t.nombre, elegido, () => elegirTratamiento(t));
  const info = document.createElement('span');
  info.textContent = t.minutos + ' min · ' + precioUSD(t.precio);
  boton.append(info);
}

function calendario() {
  const hoy = ahora().fecha;
  if (mes < mesDe(hoy)) mes = mesDe(hoy);
  buscar('#anterior').disabled = +mes === +mesDe(hoy);
  buscar('#mes').textContent = mes.toLocaleDateString('es-EC', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  buscar('#hoy').textContent = 'Hoy es ' + fechaLarga(hoy) + '.';
  const dias = buscar('#dias');
  dias.replaceChildren();
  const dia = new Date(mes);
  while (dia.getUTCMonth() === mes.getUTCMonth()) {
    const iso = dia.toISOString().slice(0, 10);
    const boton = opcion(dias, dia.getUTCDate(), iso === fecha, () => {
      if (iso < ahora().fecha) {
        calendario();
        return error('fecha', 'Ese día ya pasó. Toca otra fecha.');
      }
      if (fecha !== iso) hora = null;
      fecha = iso;
      mostrarHoras();
      avanzar('hora');
    });
    if (dia.getUTCDate() === 1) boton.style.gridColumnStart = dia.getUTCDay() || 7;
    boton.setAttribute('aria-label', fechaLarga(iso));
    boton.disabled = iso < hoy;
    if (iso === hoy) boton.setAttribute('aria-current', 'date');
    dia.setUTCDate(dia.getUTCDate() + 1);
  }
}
function cambiarMes(delta) {
  mes.setUTCMonth(mes.getUTCMonth() + delta);
  calendario();
}
buscar('#anterior').onclick = () => cambiarMes(-1);
buscar('#siguiente').onclick = () => cambiarMes(1);
function pasada(h, instante = ahora()) {
  return fecha < instante.fecha || (fecha === instante.fecha && h <= instante.hora);
}
function mostrarHoras() {
  buscar('#hora .selection').textContent = fechaLarga(fecha);
  const lista = buscar('.times');
  lista.replaceChildren();
  const instante = ahora();
  for (const h of horarios) {
    if (pasada(h, instante)) continue;
    opcion(lista, h, h === hora, () => {
      if (pasada(h)) {
        mostrarHoras();
        return error('hora', 'Esa hora ya pasó. Elige otra hora o cambia el día.');
      }
      hora = h;
      avanzar('datos');
    });
  }
  if (!lista.childElementCount) {
    const volver = document.createElement('button');
    volver.type = 'button';
    volver.textContent = 'Ya no quedan horas para este día. Toca aquí para elegir otro.';
    volver.onclick = () => {
      calendario();
      avanzar('fecha');
    };
    lista.append(volver);
  }
}
function validar() {
  if (!tratamiento) return error('tratamiento', 'Elige un tratamiento.');
  if (!fecha || fecha < ahora().fecha) {
    calendario();
    return error('fecha', 'Toca una fecha de hoy en adelante.');
  }
  if (!hora || pasada(hora)) {
    mostrarHoras();
    return error('hora', 'Elige una hora que aún no haya pasado.');
  }
  if (!buscar('#nombre').value.trim()) return error('nombre', 'Escribe tu nombre para continuar.');
  if (!buscar('#apellido').value.trim()) return error('apellido', 'Escribe tu apellido para continuar.');
  limpiarAviso();
  return true;
}
function datos() {
  return [
    ['Tratamiento', tratamiento.nombre, 'tratamiento'],
    ['Precio', precioUSD(tratamiento.precio), 'tratamiento'],
    ['Duración', tratamiento.minutos + ' min', 'tratamiento'],
    ['Fecha', fechaLarga(fecha), 'fecha'],
    ['Hora', hora, 'hora'],
    ['Nombre', buscar('#nombre').value.trim(), 'datos'],
    ['Apellido', buscar('#apellido').value.trim(), 'datos'],
    ['Comentarios', buscar('#comentarios').value.trim() || 'Sin comentarios', 'datos'],
  ];
}
buscar('#datos').oninput = () => {
  limpiarAviso();
  buscar('#resumen').hidden = true;
};
buscar('#reserva').onsubmit = (evento) => {
  evento.preventDefault();
  if (!validar()) return;
  const detalle = buscar('#detalle');
  detalle.replaceChildren();
  for (const [etiqueta, valor, paso] of datos()) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = etiqueta;
    dd.textContent = valor;
    if (['Tratamiento', 'Fecha', 'Hora', 'Nombre'].includes(etiqueta)) {
      const cambiar = document.createElement('button');
      cambiar.type = 'button';
      cambiar.textContent = 'Cambiar';
      cambiar.setAttribute('aria-label', 'Cambiar ' + (paso === 'datos' ? 'datos' : paso));
      cambiar.onclick = () => {
        if (paso === 'fecha') {
          mes = mesDe(fecha);
          calendario();
        }
        if (paso === 'hora') mostrarHoras();
        ir(buscar('#' + paso));
      };
      dt.append(cambiar);
    }
    detalle.append(dt, dd);
  }
  avanzar('resumen');
};
buscar('#enviar').onclick = () => {
  if (!validar()) return;
  if (!activo) {
    const mensaje = buscar('#inactivo');
    mensaje.tabIndex = -1;
    ir(mensaje, mensaje);
    return;
  }
  const texto = [
    'Hola, quisiera solicitar una cita en Cosmestetik.',
    ...datos().map(([clave, valor]) => clave + ': ' + valor),
  ].join('\n');
  location.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto);
};
const inicial = tratamientos.find((t) => String(t.id) === solicitado);
if (inicial) elegirTratamiento(inicial);
else if (solicitado) error('tratamiento', 'No encontramos ese tratamiento. Elige uno de la lista.');
