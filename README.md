# Entre Nos

Juego de cartas de preguntas para que amigos y parejas se conozcan mejor. **Mobile-first**, en español (México). Se juega en persona con **un solo teléfono** que pasa entre jugadores o se deja al centro de la mesa.

PWA instalable, funciona offline, sin cuentas ni backend.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
```

Para probar la PWA/offline y las animaciones en condiciones reales:

```bash
npm run build
npm run start
```

Diseñado primero a **390px** (abre las DevTools en modo móvil).

## Los 5 mazos

| id | Mazo | Para quién |
|----|------|------------|
| `amigos` | Entre Amigos | amistades, reuniones |
| `pareja` | Nosotros | parejas establecidas |
| `citas` | Primera Cita | apenas se conocen |
| `profundo` | Honesto | vulnerabilidad real |
| `picante` | Sin Filtro | grupo atrevido, 18+ |

Cada mazo tiene 40+ cartas en 3 niveles de intimidad creciente (`ligero → medio → profundo`) más cartas especiales (`reto`, `eliges`, `todos`).

## Editar el contenido

Todas las cartas viven en JSON, un archivo por mazo, en [`content/`](content/). Formato:

```json
{
  "id": "amigos-l01",
  "nivel": "ligero",          // ligero | medio | profundo
  "tipo": "pregunta",          // pregunta | reto | eliges | todos
  "texto": "¿Cuál fue la última vez que lloraste de risa?",
  "explicito": true            // opcional, solo Sin Filtro (18+)
}
```

Agrega o edita cartas directamente en esos archivos; la app los toma al recompilar. La identidad visual de cada mazo (colores, monograma) está en [`src/data/decks.ts`](src/data/decks.ts).

## Cómo funciona por dentro

- **Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.**
- Estado en `localStorage`: cartas vistas (para priorizar las no vistas) y favoritas.
- Barajado Fisher–Yates **sin repetir** dentro de una sesión, respetando el orden de niveles.
- Volteo 3D real, swipe para avanzar, vibración háptica, modo oscuro por defecto.
- Accesible: contraste AA, foco visible, soporte de `prefers-reduced-motion`.

## Deploy

Listo para **Vercel**: importa el repo y despliega (sin variables de entorno). El build genera estático las 6 rutas de mazo.

## Licencia

Software libre bajo **[GNU AGPL-3.0](LICENSE)** (o posterior) — una licencia *copyleft*: eres libre de usar, estudiar, modificar y compartir este proyecto, pero cualquier versión modificada que distribuyas **o que hospedes como servicio web** debe liberar también su código fuente bajo la misma licencia.

© Los contribuidores de Entre Nos.
