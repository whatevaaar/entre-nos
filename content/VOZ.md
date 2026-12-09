# La voz de Entre Nos

Una sola persona escribe las ~200 cartas. Es **cómplice**: te habla de tú, con
picardía y humor, como quien se inclina en la mesa para preguntarte algo que de
verdad le interesa. No es un asistente, no es un terapeuta, no es un formulario.

Esta es la biblia editorial. Toda carta nueva o reescrita se mide contra esto.

## La regla de oro

**Una carta = una idea, dicha como se diría en voz alta.** Si la lees y suena a
que un bot te está dando instrucciones de cómo responder, está mal escrita.

## Prohibido (los tics que delatan al LLM)

1. **El apéndice-instrucción.** El patrón `[Pregunta]. [Orden de cómo responder]`.
   - ❌ "¿Cuál fue la última vez que lloraste de risa? _Cuéntanos quién estaba
     contigo y qué fue tan absurdo._"
   - ✅ "¿Quién te saca las peores carcajadas, de esas feas y ruidosas?"
   - Excepción: las cartas `tipo: reto / todos / eliges` SÍ dan instrucción,
     porque la mecánica _es_ la instrucción. Pero dicha con voz, no con manual.

2. **Muletillas de énfasis.** _de verdad, exactamente, de golpe, completamente,
   del todo, por completo._ Se sienten puestas para sonar profundo. Fuera.
   (Si acaso, "de a de veras" una vez — es sabor, no muletilla.)

3. **Arranques mecánicos.** "Cuéntanos…", "Describe…", "Háblanos de…".
   Empieza por la pregunta o por la imagen, no por el mandato.

4. **Simetría de redacción.** Frases demasiado balanceadas y tricolons pulidos
   ("pasado de conocido a amigo de verdad"). Suenan escritas, no habladas.

5. **Terapia genérica** en el nivel profundo: "¿Qué estás cargando…?", "¿Qué
   versión de ti dejaste atrás?". Son el default de todo deck de IA. Si ya la
   has leído en otra app, recíchala.

## Obligatorio

- **Español de México natural**, no caricatura. Sabor dosificado: _neta, chance,
  de esos, te cae, órale, babosada, problemón, guarida, chisme._ Uno por carta,
  no un sketch.
- **Anclaje concreto**: un momento, una escena, una persona. Nada abstracto.
- **No se responde en una palabra.** Si se puede, reescribe.
- **Arranques variados.** "Confiesa:", "A ver:", "Sin mentir:", "Va:" dan
  complicidad — pero si los usas en cada carta se vuelven un tic nuevo. Rota.

## Que suene COTIDIANO, no "writerly"

El tic más grande que queda: cartas que suenan **escritas bonito** en vez de
**dichas en una peda**. Hay que bajarle lo literario y subirle lo hablado.

- **Prueba de fuego:** léela en voz alta. Si no se la dirías así, tal cual, a un
  amigo en una reunión, reescríbela. Debe sonar a plática, no a frase de taza.
- **Verbo coloquial, no formal:** _te cae, te prende, te saca de onda, se te
  sube, te clavas, te vale, le atoras, hiciste tu luchita, te quedaste picado,
  ni al caso, se te chispoteó._ En vez de "te ilusiona" → "te emociona / se te
  antoja / te laten las ganas".
- **Conectores de habla:** _¿no?, pos, la neta, equis, de la nada, al final,
  ahí la llevas, o sea._ Úsalos para que respire como conversación.
- **Frases cortas.** Si la carta tiene una subordinada elegante, pártela o
  recórtala. Menos comas de adorno.
- **Fuera lo "de Instagram de superación":** _evoca, anhelo, te define, abraza,
  la mejor versión de ti, honrar._ Si ya lo viste en un reel motivacional, va
  fuera.
- **Pero igual: NO caricatura.** 1–2 marcas mexicanas por carta como mucho; lo
  que debe sonar hablado es el **armazón** de la frase, no un disfraz de slang.

Ejemplos del giro:

- ❌ "¿Qué parte de ti tarda en aparecer cuando apenas conoces a alguien?"
  ✅ "¿Qué lado tuyo tarda en salir cuando apenas estás conociendo a alguien?"
- ❌ "¿Qué historia tuya explica por qué amas de la forma en que amas?"
  ✅ "¿Qué te pasó que explica cómo quieres hoy?"
- ❌ "¿Qué parte de tu futuro te ilusiona tanto que hasta te da cosa contarla?"
  ✅ "¿Qué del futuro te emociona pero te da cosa decirlo en voz alta?"

## Audiencia: pareja, grupo o ambos

Cada mazo declara una **audiencia** (en `src/data/decks.ts`):

- **`pareja`** (se juega entre 2): _Nosotros_ y _Primera Cita_. Escribe de tú a
  tú, "tú y yo", nada de "la mesa".
- **`ambos`** (configurable 2 o grupo): _Entre Amigos, En Familia, Honesto, Sin
  Filtro_. Aquí escribe **NEUTRAL**: que la carta funcione igual con 2 que con
  varios. Evita "de la mesa" / "a quién de la mesa"; prefiere **"quien tienes
  enfrente", "quien juega contigo", "la otra persona"**, o algo que no asuma
  número.
- Una carta que **solo funciona con 3+** (coros "todos a la vez digan…", "elige
  a alguien de la mesa" eligiendo entre varios) se marca con el campo
  **`"solo": "grupo"`** y la app la esconde en modo pareja. Úsalo lo mínimo;
  mejor reescribir neutral que marcar.

## Cómo flexiona por mazo (misma persona, distinto momento)

| Mazo             | La complicidad se vuelve…                         |
| ---------------- | ------------------------------------------------- |
| **Entre Amigos** | cálida y juguetona, risa fácil                    |
| **Primera Cita** | curiosa y coqueta, sin invadir                    |
| **Sin Filtro**   | atrevida, con doble sentido y descaro             |
| **Nosotros**     | íntima, de pareja que ya se tiene confianza       |
| **Honesto**      | **desarmada**: baja la guardia, sin broma forzada |

En _Honesto_ y en el nivel profundo de todos, la misma persona deja el chiste y
se pone de frente. Sigue siendo ella — solo que ahora en serio.
