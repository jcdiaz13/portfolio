# Portfolio · React + Vite

Portfolio personal de desarrollo web y multiplataforma hecho con **React 19** y **Vite**, sin librerías de UI: solo componentes y CSS.

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera la carpeta dist/ lista para publicar
npm run preview  # sirve dist/ en local para probar el build
```

## Personalizarlo

Todo el contenido está en **`src/data/portfolio.js`**. Busca los comentarios `CAMBIAR` y rellena los huecos. Escríbelo como hablas: frases cortas y cosas concretas.

- **Ahora mismo**: actualízalo cada pocos meses. Es lo que hace que la web parezca viva.
- **Purgatio**: sus capítulos forman la línea de tiempo; el último se marca con el color de acento.
- **Otros proyectos**: hay una plantilla comentada para añadir los del ciclo.

Para el CV, copia el PDF en `public/cv.pdf` y pon `cv: './cv.pdf'`. Los colores están al principio de `src/styles/index.css` (`--acento` es el azul pálido).

## Estructura

```
src/
├── data/portfolio.js        ← tu contenido
├── components/
│   ├── Header.jsx           menú fijo + presentación
│   ├── Bloque.jsx           fila reutilizable (etiqueta | contenido)
│   ├── Ahora.jsx
│   ├── Purgatio.jsx         proyecto principal con línea de tiempo
│   ├── Proyectos.jsx
│   ├── Habilidades.jsx
│   ├── Formacion.jsx
│   ├── Contacto.jsx         correo + botón copiar
│   └── Footer.jsx
├── hooks/useActiveSection.js
└── styles/index.css
```

## Desplegar gratis

- **Firebase Hosting** (el mismo que usas para Purgatio): `npm run build`, después `firebase init hosting` con `dist` como carpeta pública y `firebase deploy`.
- **GitHub Pages**: `vite.config.js` ya usa `base: './'`, así que basta con publicar el contenido de `dist/`.
- **Netlify / Vercel**: importa el repo; comando `npm run build`, carpeta `dist`.
