# Entre Nos — Juego de cartas de preguntas

> Nombre de trabajo. Mobile-first PWA, español (México). Se juega en persona con **un solo teléfono** que pasa entre jugadores o se deja al centro de la mesa.

## Misión

Hacer que amigos y parejas se conozcan mejor a través de conversaciones reales. No es trivia ni chistes: cada carta es una pregunta concreta que evoca una historia o un recuerdo y que **no** se puede responder con sí/no ni con una frase hecha. La profundidad se **gana**: se sube de nivel conforme el grupo entra en confianza.

La app debe sentirse como un objeto físico bonito —un mazo de cartas de verdad— no como una plantilla web genérica.

## Qué es (y qué no)

- **Es:** un mazo digital que se baraja y se reparte. Sin cuentas, sin backend, sin anuncios. Funciona offline (PWA instalable).
- **No es:** red social, chat, ni juego por turnos en red. Un dispositivo, cara a cara.

## Los 6 decks (confirmados)

| id         | Nombre           | Identidad         | Para quién                      | Intensidad                            |
| ---------- | ---------------- | ----------------- | ------------------------------- | ------------------------------------- |
| `amigos`   | **Entre Amigos** | ámbar cálido      | amistades, reuniones            | ligero → profundo (sin picante)       |
| `pareja`   | **Nosotros**     | granate           | parejas establecidas            | medio → muy profundo                  |
| `citas`    | **Primera Cita** | coral/rosa        | apenas se conocen               | ligero → medio (curioso, no invasivo) |
| `familia`  | **En Familia**   | verde olivo       | sobremesa, varias generaciones  | ligero → profundo (sin picante)       |
| `profundo` | **Honesto**      | índigo noche      | quien busca vulnerabilidad real | medio → muy profundo                  |
| `picante`  | **Sin Filtro**   | magenta eléctrico | grupo atrevido, 18+             | medio → fuerte (dos sub-niveles)      |

**Sin Filtro** tiene dos sub-niveles: la mayoría _atrevido-con-clase_ (sugerente, íntimo, no explícito) y unas cuantas cartas _explícitas 18+_ marcadas aparte.

## Principios de contenido (de la investigación)

Basado en Arthur Aron (36 preguntas, 3 sets de intimidad creciente), We're Not Really Strangers (niveles con identidad), Gottman Love Maps / Open-Ended (preguntas que "tienen historias por respuesta"), Esther Perel {THE AND} / Where Should We Begin (storytelling, el "no sabía eso de ti") y Hella Awkward (categorías + carta para pasar).

1. **3 niveles por deck con identidad propia** (ligero / medio / profundo). Mínimo 40 cartas por deck.
2. **Anclaje concreto**: cada carta pide un momento, escena o recuerdo específico — no una opinión abstracta.
3. **Prohibido lo genérico**: nada de "¿cuál es tu color favorito?", "¿dónde te ves en 5 años?", favoritos, o frases hechas. Si se responde en una palabra, se reescribe.
4. **Auto-revelación recíproca y creciente**: la profundidad sube con el nivel; el grupo debe entrar en confianza antes de las cartas duras.
5. **Cartas especiales** para romper el ritmo: retos breves, "pregunta a quien tú elijas", "todos responden".
6. **Siempre se puede pasar** (skip) sin penalización.
7. **Originalidad**: preguntas escritas de cero. Prohibido copiar texto de juegos comerciales.

## Stack técnico

- **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**.
- **Mobile first**: diseñar a 390px primero.
- **PWA** instalable, funciona **offline** (manifest + service worker).
- **Sin cuentas ni backend.** Estado en `localStorage`: cartas vistas (por deck), favoritas, preferencia de retos y tema (claro/oscuro).
- **Barajado sin repetir** cartas dentro de una sesión.
- Deploy listo para **Vercel**.

## Diseño y experiencia (objetivos)

- Cartas que parezcan **físicas**: proporción ~2.5:3.5, esquinas redondeadas, grosor sutil, sombra realista, textura de papel, tipografía editorial con carácter, patrón/ilustración único por deck.
- Pantalla de decks: mazos **apilados** con ligera rotación y profundidad; al tocar uno se abre y se **baraja** con animación.
- Al jugar: se roba la carta del tope, **volteo 3D** (frente/reverso), **swipe** para siguiente, animaciones fluidas a 60fps.
- **Vibración háptica** al voltear (Android vía `navigator.vibrate`; en Safari iOS 17.4+ se intenta con el truco del `<input switch>`, si no, degrada sin romper).
- Sistema de **color distinto por deck**. **Tema claro por defecto, con toggle a oscuro** (persistido) para jugar de noche; las cartas de color no cambian, solo el fondo y el texto de la interfaz.
- **Accesible**: contraste AA, texto legible, soporte `prefers-reduced-motion`.
- **Animación de carta con peso** (spring con masa/inercia ~450–700 ms), cartas apiladas debajo y salida en diagonal según el gesto; solo `transform`/`opacity`, sin layout shift.

## Datos

- Un **JSON por deck** en `content/` (o `src/data/`), fácil de editar a mano.
- Esquema por carta: `id`, `nivel` (`ligero`|`medio`|`profundo`), `tipo` (`pregunta`|`reto`|`eliges`|`todos`), `texto`, y para Sin Filtro `explicito: boolean`.

## Estructura (prevista)

```
entre-nos/
  CLAUDE.md
  content/            # JSON por deck + guía editorial
    amigos.json
    pareja.json
    citas.json
    familia.json
    profundo.json
    picante.json
    VOZ.md            # biblia de voz: leer antes de escribir cartas
  src/app/            # Next.js App Router (home, /deck/[id], /favoritas, /mazos, SEO)
  src/components/      # Carta3D, GameScreen, DeckChooser, ThemeToggle, etc.
  src/lib/            # shuffle, storage, haptics, compartir, tipos
  public/             # manifest, iconos PWA
```

## Forma de trabajar (acordada con el usuario)

1. ✅ Investigación + resumen con fuentes.
2. ⏳ **Dirección visual** (paleta, tipografías, referencias) → **esperar aprobación antes de codear**.
3. Construir **un deck completo y pulido** primero; luego replicar el sistema en los demás.
4. Revisar cada deck con ojo crítico: eliminar cualquier pregunta que suene genérica.

## Estado / contexto operativo

- Repo público en GitHub (`whatevaaar/entre-nos`) con el git user `whatevaaar` (no la identidad de trabajo). Deploy en Vercel. **Commit/push solo cuando el usuario lo pida.**
- Convención de commits: Conventional Commits (lo valida `commit-msg`). `pre-commit` corre typecheck; `pre-push` corre los tests.
- Idioma de la UI y del contenido: **español de México**.
