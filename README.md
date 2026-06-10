# Checkpoint

Proyecto HTML/CSS/JS puro para una invitación interactiva privada.

## Estructura

- `index.html`: estructura de pantallas.
- `styles.css`: estética synthwave/neón, responsive y animaciones.
- `script.js`: cuenta atrás, desbloqueo, progreso, inventario y sonidos.
- `assets/sounds/`: audios ya incluidos y conectados con estos nombres:
  - `start.mp3`
  - `unlock.mp3`
  - `error.mp3`
  - `final.mp3`
  - `ambient.mp3`
  - `bonus.mp3`
- `assets/img/`: carpeta preparada para imágenes futuras.

## Fecha de desbloqueo

En `script.js`, cambia esta línea si necesitas ajustar la apertura:

```js
unlockDate: "2026-06-13T00:00:00+02:00"
```

## Publicación rápida en Netlify

1. Entra en Netlify.
2. Arrastra la carpeta completa `conversacion-pendiente` al panel de deploy.
3. Copia el enlace generado.
4. Crea el QR con ese enlace.

## Sonidos recomendados

Busca sonidos gratuitos en Pixabay, Mixkit, Freesound o ZapSplat con términos como:

- arcade start
- 8 bit unlock
- retro game error
- level complete
- synthwave loop
- pixel button

Revisa siempre la licencia antes de usar sonidos de Freesound o ZapSplat.


## Audios cargados

- `start.mp3`: sonido de inicio.
- `unlock.mp3`: desbloqueo / pasar nivel.
- `error.mp3`: intento bloqueado o error.
- `final.mp3`: misión final completada.
- `ambient.mp3`: loop synthwave de fondo.
- `bonus.mp3`: sonido específico para Bonus Stage.
