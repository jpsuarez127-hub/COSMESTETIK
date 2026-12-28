// Para añadir un tratamiento, copia una fila y usa un id nuevo y una categoría de esta lista.
// El precio se expresa en dólares, la duración en minutos. La imagen es opcional.
const categorias = {
  faciales: 'Faciales',
  corporales: 'Corporales',
  masajes: 'Masajes y bienestar',
  piel: 'Cuidado de la piel',
};

const tratamientos = [
  {
    id: 1,
    categoria: 'faciales',
    nombre: 'Limpieza facial profunda',
    precio: 35,
    minutos: 90,
    descripcion: 'Una limpieza cuidadosa para renovar y refrescar tu piel.',
    imagen:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    categoria: 'faciales',
    nombre: 'Hidratación facial',
    precio: 30,
    minutos: 60,
    descripcion: 'Un momento de nutrición y confort para tu rostro.',
    imagen: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    categoria: 'masajes',
    nombre: 'Masaje relajante',
    precio: 30,
    minutos: 60,
    descripcion: 'Una pausa para liberar tensiones y volver a ti.',
    imagen: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    categoria: 'masajes',
    nombre: 'Masaje descontracturante',
    precio: 35,
    minutos: 60,
    descripcion: 'Atención enfocada en aliviar la tensión muscular cotidiana.',
    imagen:
      'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    categoria: 'faciales',
    nombre: 'Tratamiento facial revitalizante',
    precio: 40,
    minutos: 75,
    descripcion: 'Un ritual para devolver luminosidad y frescura a tu piel.',
    imagen:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 6,
    categoria: 'corporales',
    nombre: 'Exfoliación corporal',
    precio: 30,
    minutos: 60,
    descripcion: 'Renueva la sensación de suavidad de tu piel.',
    imagen:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85',
  },
];

function precioUSD(valor) {
  return '$' + valor.toLocaleString('es-EC', { minimumFractionDigits: Number.isInteger(valor) ? 0 : 2 });
}
