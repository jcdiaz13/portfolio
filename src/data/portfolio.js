// Todo el contenido del portfolio vive aquí.
// Escríbelo como hablas: frases cortas, cosas concretas, nada de "apasionado por la tecnología".
// Lo marcado con CAMBIAR son huecos que solo tú puedes rellenar.

import foto from '../assets/foto.jpg'

export const perfil = {
  foto, // tu foto: sustituye src/assets/foto.jpg por otra si quieres
  nombre: 'Juan Carlos Díaz Solano',
  nombreCorto: 'Juan Carlos',
  // Una o dos frases, en primera persona. Es lo primero que se lee.
  intro:
    'Estudio Desarrollo de Aplicaciones Multiplataforma. Antes hice un bootcamp de desarrollo web, donde montamos un videojuego entre varios compañeros. El dominio caducó y el juego desapareció, así que lo he sacado del purgatorio.',
  ubicacion: 'Barcelona',
  buscando: 'Busco mi primer trabajo como desarrollador o unas prácticas.',
}

export const enlaces = {
  email: 'juank133@hotmail.es',
  // telefono: '+34 ...', // opcional: descomenta si quieres mostrarlo
  github: 'https://github.com/jcdiaz13',
  linkedin: 'https://www.linkedin.com/in/tu-perfil', // CAMBIAR
  cv: '#', // CAMBIAR: pon tu PDF en /public/cv.pdf y escribe './cv.pdf'
}

// "Ahora mismo": lo que estás haciendo estos meses. Actualízalo de vez en cuando:
// es lo que hace que la web parezca viva y tuya.
export const ahora = {
  actualizado: 'diciembre de 2026',
  items: [
    'Cursando el CFGS de DAM.',
    'Terminando de pulir Purgatio, que vuelve a estar online en Firebase Hosting.',
    'Buscando empresa para prácticas o un primer puesto junior.',
    // CAMBIAR: añade algo tuyo fuera del código, p. ej. 'Leyendo…', 'Jugando a…', 'Entrenando para…'
  ],
}

// La historia de Purgatio: es el proyecto que te diferencia, por eso tiene sección propia.
export const purgatio = {
  titulo: 'Purgatio',
  subtitulo: 'Un videojuego web que hicimos en equipo y que tuve que resucitar.',
  demo: '#', // CAMBIAR por la URL de Firebase Hosting
  codigo: 'https://github.com/jcdiaz13', // CAMBIAR por la URL exacta del repo
  stack: 'JavaScript · HTML · CSS · Firebase',
  capitulos: [
    {
      cuando: 'Bootcamp',
      texto: 'Lo creamos entre varios compañeros como proyecto del bootcamp de desarrollo web. Un compañero se centró en el backend; yo trabajé sobre el juego.', // CAMBIAR: di qué parte hiciste tú
    },
    {
      cuando: 'Después',
      texto: 'Al acabar, el dominio caducó y el juego dejó de estar accesible. Quedó el código repartido entre nuestros repositorios.',
    },
    {
      cuando: '2026',
      texto: 'Lo he rehecho reutilizando el código original y lo he conectado a Firebase para que no dependa de un backend propio. Así puede seguir online sin servidor y sin coste.',
    },
    {
      cuando: 'Diciembre 2026',
      texto: 'Desplegado en Firebase Hosting. Vuelve a funcionar.',
    },
  ],
}

// Otros proyectos. Solo proyectos reales: mejor dos de verdad que cinco de relleno.
export const proyectos = [
  {
    titulo: 'Este portfolio',
    año: '2026',
    descripcion:
      'Lo he hecho con React y Vite, sin plantillas ni librerías de componentes. Todo el texto sale de un único archivo de datos, así que actualizarlo me lleva un minuto.',
    stack: 'React · Vite · CSS',
    codigo: 'https://github.com/jcdiaz13', // CAMBIAR por la URL del repo
  },
  // Plantilla para cuando subas tus proyectos del ciclo:
  // {
  //   titulo: 'Nombre del proyecto',
  //   año: '2026',
  //   descripcion: 'Qué hace, para qué lo hiciste y qué fue lo difícil.',
  //   stack: 'Kotlin · Android · SQLite',
  //   demo: 'https://...',
  //   codigo: 'https://github.com/jcdiaz13/...',
  // },
]

// Escrito como lo contarías en una entrevista, no como una lista de logos.
export const habilidades = [
  { area: 'Web', texto: 'HTML, CSS y JavaScript del bootcamp; React para este portfolio.' },
  { area: 'Backend', texto: 'Java y Spring Boot para APIs. Firebase en Purgatio y SQL en el ciclo.' },
  { area: 'Multiplataforma', texto: 'Aplicaciones de escritorio y móvil en el ciclo de DAM.' }, // CAMBIAR si usáis Kotlin, C#…
  { area: 'Trabajo en equipo', texto: 'Git y GitHub con ramas y repositorios compartidos, aprendido haciendo Purgatio con otros.' },
]

export const formacion = [
  {
    titulo: 'CFGS Desarrollo de Aplicaciones Multiplataforma',
    centro: 'Nombre del centro', // CAMBIAR
    fechas: 'En curso', // CAMBIAR p. ej. '2025 – 2027'
  },
  {
    titulo: 'Bootcamp de Desarrollo Web',
    centro: 'Nombre del bootcamp', // CAMBIAR
    fechas: 'Año', // CAMBIAR
  },
]
