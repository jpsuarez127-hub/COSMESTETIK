// Catálogo proporcionado por Cosmestétik. Margen interno expresado en minutos.
const categorias = {
  facial: 'Bienestar facial',
  facial_plus: 'Bienestar facial plus',
  silueta: 'Silueta perfecta',
  silueta_plus: 'Silueta perfecta plus',
  depilacion: 'Depilación con luz destructora de vello',
  postquirurgicos: 'Postquirúrgicos',
  masajes: 'Masaje y armonía',
  otros: 'Otros tratamientos',
};
const datosTratamientos = [
  ['facial','Control de Piel Luminosa',60,30],
  ['facial','Control de Piel Grasa',60,30],
  ['facial','Control de Piel Sensible',60,30],
  ['facial','Antimanchas C',60,30],
  ['facial','Rejuvenece',60,30],
  ['facial','Tonificación',60,30],
  ['facial','Servicios de Remodelación Corporal',60,30],
  ['facial_plus','Renovación Celular Profunda + Microdermoabrasión',60,35],
  ['facial_plus','Piel Luminosa + Ácido Hialurónico + Oxigenoterapia',80,35],
  ['facial_plus','Control de Piel Sensible + IPL',60,40],
  ['facial_plus','Antimanchas + Cromoterapia',80,35],
  ['facial_plus','Rejuvenece + Radiofrecuencia',80,45],
  ['facial_plus','Tonificación + HIFU',120,60],
  ['silueta','Adiós Grasa Localizada – Abdomen',90,35],
  ['silueta','Adiós Grasa Localizada – Papada',30,30],
  ['silueta','Adiós Grasa Localizada – Celulitis',90,35],
  ['silueta','Adiós Grasa Localizada – Brazos',30,25],
  ['silueta_plus','Adiós Grasa Localizada – Papada + Quemador de Grasa',30,30],
  ['silueta_plus','Adiós Grasa Localizada – Brazos + Quemador de Grasa',30,30],
  ['silueta_plus','Adiós Grasa Localizada – Celulitis + Quemador de Grasa',90,40],
  ['silueta_plus','Adiós Grasa Localizada – Abdomen + Quemador de Grasa',90,40],
  ['depilacion','Depilación Definitiva – Axilas',15,20],
  ['depilacion','Depilación Definitiva – Pierna Completa',45,35],
  ['depilacion','Depilación Definitiva – Media Pierna',30,25],
  ['depilacion','Depilación Definitiva – Vello Labial',10,15],
  ['postquirurgicos','Drenaje Linfático Manual Facial',30,15],
  ['postquirurgicos','Drenaje Linfático Manual Corporal',75,25],
  ['masajes','Masaje Exprés',25,20,'Espalda, hombros y cuero cabelludo'],
  ['masajes','Masaje Relajante Desinflamante',60,40,'Cuerpo completo + piedras calientes'],
  ['masajes','Masaje Relajante Sueco',60,30,'Cuerpo completo'],
  ['otros','Renovación Celular Profunda',60,30],
  ['otros','Procedimiento de Eliminación de Verrugas y Lunares',60,40],
];
const tratamientos = datosTratamientos.map(([categoria, nombre, minutos, precio, descripcion = ''], i) => ({
  id: i + 1, categoria, nombre, minutos, precio, descripcion,
  margenMinutos: i < 7 || i === 30 ? 30 : 0,
}));
function precioUSD(valor) {
  return '$' + valor.toLocaleString('es-EC', { minimumFractionDigits: Number.isInteger(valor) ? 0 : 2 });
}
