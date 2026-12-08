<div align="center">

# Entre Nos

**Preguntas para conocerse de verdad.** Un mazo digital de cartas para que amigos, parejas y familia tengan conversaciones reales — no trivia, no sí/no: cada carta pide una historia.

Mobile-first · español (México) · PWA instalable · funciona offline · sin cuentas ni backend.

### ▶︎ [Jugar ahora](https://entre-nos-pearl.vercel.app/) · [Ver los mazos](https://entre-nos-pearl.vercel.app/mazos)

[![Licencia: AGPL-3.0](https://img.shields.io/badge/licencia-AGPL--3.0-6E2410)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-14-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![PWA](https://img.shields.io/badge/PWA-offline-7E9A33)

<img src="docs/img/home.png" width="30%" alt="Pantalla de mazos" />
<img src="docs/img/carta.png" width="30%" alt="Una carta" />
<img src="docs/img/reverso.png" width="30%" alt="Reverso de la carta" />

</div>

## Qué es (y qué no)

- **Es:** un mazo que se baraja y se reparte. Se juega **en persona**, con **un solo teléfono** que pasa entre jugadores o se deja al centro de la mesa. Sin registro, sin anuncios, offline.
- **No es:** red social, chat, ni juego por turnos en red. Un dispositivo, cara a cara.

La profundidad se **gana**: cada mazo sube de nivel conforme el grupo entra en confianza, y siempre se puede pasar una carta sin pena.

## Los 6 mazos

| id | Mazo | Para quién | Ícono |
|----|------|------------|-------|
| `amigos` | **Entre Amigos** | la banda, reuniones | 🍺 |
| `pareja` | **Nosotros** | parejas establecidas | ❤️ |
| `citas` | **Primera Cita** | apenas se conocen | ✦ |
| `familia` | **En Familia** | la sobremesa, varias generaciones | 🏠 |
| `profundo` | **Honesto** | vulnerabilidad real | 🌙 |
| `picante` | **Sin Filtro** | grupo atrevido, +18 | 🔥 |

Cada mazo trae 40+ cartas en 3 niveles de intimidad creciente (`ligero → medio → profundo`), más cartas especiales (`reto`, `eliges`, `todos`). *Sin Filtro* incluye cartas explícitas +18 marcadas aparte y ocultas por defecto.

## Cómo funciona por dentro

- **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.**
- Estado en `localStorage`: cartas vistas (para priorizar las no vistas) y favoritas. **Sin backend.**
- Barajado Fisher–Yates **sin repetir** dentro de una sesión, respetando el orden de niveles.
- Volteo 3D real, swipe para avanzar, vibración háptica, **tema claro** retro mid-century con un color e ícono propio por mazo.
- **Compartir carta como imagen** (Web Share API / descarga) generada en canvas.
- **PWA** instalable que funciona offline (manifest + service worker).
- Páginas SEO estáticas por mazo (`/mazos/[id]`) con `sitemap.xml`, `robots.txt` y Open Graph.
- Accesible: contraste AA, foco visible, soporte de `prefers-reduced-motion`.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
```

Para probar la PWA/offline y las animaciones en condiciones reales:

```bash
npm run build && npm run start
```

Diseñado primero a **390px** (abre las DevTools en modo móvil).

## Editar el contenido

Todas las cartas viven en JSON, un archivo por mazo, en [`content/`](content/). Formato:

```json
{
  "id": "amigos-l01",
  "nivel": "ligero",          // ligero | medio | profundo
  "tipo": "pregunta",          // pregunta | reto | eliges | todos
  "texto": "¿Cuál fue la última vez que lloraste de risa?",
  "explicito": true            // opcional, solo Sin Filtro (+18)
}
```

Antes de escribir o editar cartas, lee la biblia editorial en [`content/VOZ.md`](content/VOZ.md): define la voz del mazo y los vicios a evitar. La identidad visual de cada mazo (colores, ícono) está en [`src/data/decks.ts`](src/data/decks.ts).

## Estructura

```
content/            # un JSON por mazo + VOZ.md (guía editorial)
src/app/            # rutas (home, /deck/[id] juego, /mazos SEO, sitemap, robots)
src/components/     # Carta3D, DeckChooser, Frente, Reverso, Motivo, GameScreen…
src/lib/            # shuffle, storage, compartir (canvas), seo, tipos
public/             # manifest, íconos, service worker
```

## Deploy

Listo para **Vercel**: importa el repo y despliega (sin variables de entorno). Next.js se autodetecta y el build prerenderiza las rutas estáticas. Opcional: activa Vercel Analytics en el dashboard.

## Contribuir

Issues y PRs son bienvenidos. Para cartas nuevas: respeta [`content/VOZ.md`](content/VOZ.md) y evita lo genérico (nada que se responda en una palabra). Para código: mantén el estilo existente y que `npm run build` pase limpio.

## Licencia

Software libre bajo **[GNU AGPL-3.0](LICENSE)** (o posterior) — una licencia *copyleft*: eres libre de usar, estudiar, modificar y compartir este proyecto, pero cualquier versión modificada que distribuyas **o que hospedes como servicio web** debe liberar también su código fuente bajo la misma licencia.

© Los contribuidores de Entre Nos.
