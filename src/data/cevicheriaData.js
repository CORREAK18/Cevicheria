const env = import.meta.env

export const informacionGeneral = {
  nombre: "Mas Q' Sabores",
  telefono: env.VITE_PHONE_NUMBER || '',
  email: env.VITE_EMAIL || '',
  direccion: env.VITE_ADDRESS || '',
  horarios: 'Lun-Dom 11:00-22:30',
  slogan: 'Sabor del mar en cada plato',
  descripcion:
    'Ceviches frescos, mariscos y platos criollos preparados al momento con insumos del dia.',
}

export const beneficios = [
  {
    titulo: 'Pesca del dia',
    detalle: 'Seleccion diaria de pescado y mariscos con proveedores locales.',
  },
  {
    titulo: 'Recetas de autor',
    detalle: 'Ceviches y tiraditos con ajis y leches de tigre propias.',
  },
  {
    titulo: 'Atencion rapida',
    detalle: 'Servicio agil para mesa, recojo y delivery.',
  },
]

export const serviciosProductos = [
  {
    id: 1,
    nombre: 'Ceviche Pacifico',
    descripcion: 'Pescado del dia, leche de tigre citrica y camote glaseado.',
    precio: 'S/ 28',
    categoria: 'Ceviches',
  },
  {
    id: 2,
    nombre: 'Tiradito ají amarillo',
    descripcion: 'Laminas de pescado con crema de aji amarillo y aceite verde.',
    precio: 'S/ 30',
    categoria: 'Tiraditos',
  },
  {
    id: 3,
    nombre: 'Leche de tigre concentrada',
    descripcion: 'Mariscos, rocoto y toque de culantro fresco.',
    precio: 'S/ 20',
    categoria: 'Especiales',
  },
  {
    id: 4,
    nombre: 'Causa marina',
    descripcion: 'Papa amarilla prensada con pulpo y salsa acevichada.',
    precio: 'S/ 24',
    categoria: 'Entradas',
  },
  {
    id: 5,
    nombre: 'Arroz norteño con mariscos',
    descripcion: 'Arroz meloso con conchas, calamar y chicha de jora.',
    precio: 'S/ 36',
    categoria: 'Platos de fondo',
  },
  {
    id: 6,
    nombre: 'Jalea mixta',
    descripcion: 'Langostinos, calamar y pescado con salsa criolla.',
    precio: 'S/ 38',
    categoria: 'Fritos',
  },
  {
    id: 7,
    nombre: 'Chicha morada artesanal',
    descripcion: 'Bebida fria con piña, canela y clavo.',
    precio: 'S/ 9',
    categoria: 'Bebidas',
  },
]

export const sorteo = {
  titulo: 'Sorteo cevichero',
  descripcion:
    'Muy pronto lanzamos un sorteo para combos y degustaciones. Mantente atento.',
  estado: 'proximo',
  mensajeCTA: 'Pronto abrimos registros',
}

export const configuracion = {
  whatsappMensaje: env.VITE_WHATSAPP_MESSAGE || '',
  redesSociales: {
    facebook: env.VITE_FACEBOOK_URL || '',
    instagram: env.VITE_INSTAGRAM_URL || '',
  },
}
