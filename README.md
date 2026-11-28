# Alexa Sanchez Medina — Concept Artist Portfolio

Portafolio responsive construido con HTML5, CSS3 y JavaScript Vanilla (ES Modules). No utiliza frameworks.

## Requisitos
- Navegador moderno.
- Servidor HTTP local para que `fetch()` pueda leer los archivos JSON.

## Ejecutar localmente
Desde la carpeta raíz del proyecto:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

También puedes usar la extensión Live Server de VS Code.

## Estructura
- `index.html`, `index.css`, `index.js`: landing page y orquestación.
- `pages/project-detail/`: vista individual de proyecto.
- `components/`: header, galería, tarjetas, footer y fondo ambiental.
- `services/`: capa de acceso a datos y puntos de integración API.
- `data/`: dummy data JSON.
- `assets/`: recursos visuales SVG de placeholder.
- `shared/`: variables, estilos globales y utilidades.

## Datos y API
Los proyectos se obtienen desde `services/projects.service.js` y el logo desde `services/logo.service.js`. Actualmente ambos servicios consumen JSON local. Para conectar una API, cambia `USE_API` a `true` y configura los endpoints en cada servicio. Adapta el mapeo si el backend devuelve un contrato diferente.

`services/api.service.js` incluye un helper genérico para peticiones HTTP.

## Personalización
- Reemplaza los SVG de `assets/images/` con las ilustraciones finales.
- Actualiza `data/projects.json` con los proyectos reales.
- Actualiza `data/profile.json` y `data/logo.json`.
- Sustituye los enlaces sociales y el correo de contacto.
- Coloca la tipografía licenciada en `assets/fonts/` si se dispone de ella y define `@font-face` en `shared/css/variables.css`.

## Notas
- Los SVG incluidos son placeholders originales para visualizar composición y color; no son obras de portafolio finales.
- La tipografía propuesta es Barlow Condensed para display y DM Sans para texto, cargadas desde Google Fonts. Se pueden sustituir por la fuente original si se proporciona.
- El formulario de suscripción es una demostración frontend; requiere endpoint/API y validación backend para captar suscripciones reales.
- La galería y las tarjetas cargan los datos de `projects.json`; las páginas de detalle usan el parámetro `?id=`.
- Se respeta `prefers-reduced-motion` para reducir animaciones.
