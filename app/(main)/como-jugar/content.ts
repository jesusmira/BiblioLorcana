export const CONTENT = {
  header: {
    title: "Manual del Iluminador",
    subtitle:
      "Un tutorial completo para empezar a jugar a Disney Lorcana: qué necesitas, cómo preparar la partida, qué hacer en cada turno y todas las palabras clave explicadas con ejemplos.",
  },
  toc: [
    { id: "objetivo", label: "Objetivo" },
    { id: "que-necesitas", label: "Qué necesitas" },
    { id: "anatomia", label: "Anatomía" },
    { id: "tipos-carta", label: "Tipos de carta" },
    { id: "preparacion", label: "Preparación" },
    { id: "turno", label: "El turno" },
    { id: "acciones", label: "Acciones" },
    { id: "desafio", label: "Desafío" },
    { id: "palabras-clave", label: "Palabras clave" },
    { id: "partida-ejemplo", label: "Partida de ejemplo" },
    { id: "consejos", label: "Consejos" },
    { id: "construir-mazo", label: "Construir mazo" },
    { id: "estrategias", label: "Estrategias" },
    { id: "glosario", label: "Glosario" },
  ],
  sections: {
    objetivo: {
      badge: "Victoria",
      title: "El Objetivo",
      content:
        "**Victoria: alcanza los 20 de Lore**\n\nLorcana no es un juego de combate a muerte, sino una carrera por reunir Lore. El primer jugador en llegar a **20 puntos de Lore** gana la partida. Consigues Lore enviando a tus personajes de *misión* y con tus localizaciones.\n\nTambién puedes perder de otra forma: si tienes que robar una carta y tu mazo está vacío, **pierdes la partida**.",
      loreTarget: 20,
    },
    necesitas: {
      title: "Qué necesitas para jugar",
      subtitle: "Antes de la primera partida, asegúrate de tener esto.",
      items: [
        {
          title: "Un mazo de 60 cartas o más",
          desc: "Es el mínimo. No hay máximo, pero cuantas más cartas metas, menos probable es robar tus mejores jugadas.",
        },
        {
          title: "Una o dos tintas",
          desc: "Cada carta pertenece a una de las 6 tintas: **Ámbar, Amatista, Esmeralda, Rubí, Zafiro y Acero**. Tu mazo puede usar como máximo dos.",
        },
        {
          title: "Máximo 4 copias de cada carta",
          desc: "Cuenta el **nombre completo** (nombre + versión). *Mickey Mouse – Wayward Sorcerer* y *Mickey Mouse – Brave Little Tailor* son cartas distintas, así que puedes llevar 4 de cada una.",
        },
        {
          title: "Contadores de daño",
          desc: "Fichas, dados o cualquier marcador para apuntar el daño que tiene cada personaje o localización.",
        },
        {
          title: "Un contador de Lore",
          desc: "Un dado de 20 caras, un marcador de papel o una app. Empezáis los dos con 0.",
        },
        {
          title: "Un tapete (opcional)",
          desc: "Ayuda a ordenar las zonas: mazo, descarte, tintero y zona de juego.",
        },
      ],
      tip: "**¿Es tu primera vez?** Empieza con un **mazo de inicio** (starter deck): vienen listos para jugar. Puedes verlos en las [Guías de mazos](/guias-mazos).",
    },
    anatomia: {
      title: "Anatomía de la Carta",
      subtitle: "Conoce cada símbolo y su significado estratégico.",
      cardImage:
        "https://cards.lorcast.io/card/digital/large/crd_fa380ef9482e4e808e11365588c7178e.avif",
      cardAlt: "Mickey Mouse - Wayward Sorcerer",
      points: [
        {
          title: "Coste de tinta",
          desc: "El número del hexágono, arriba a la izquierda. Es la tinta que tienes que pagar para jugar la carta.",
        },
        {
          title: "Símbolo de tintero",
          desc: "Si el hexágono del coste tiene un **borde dorado decorado**, la carta es *entintable*: puedes ponerla en tu tintero. Si no lo tiene, solo puedes jugarla.",
        },
        {
          title: "Nombre y versión",
          desc: "El nombre del personaje y, debajo, su versión (por ejemplo, *Wayward Sorcerer*). Juntos forman el nombre completo de la carta.",
        },
        {
          title: "Clasificaciones",
          desc: "La franja bajo el nombre: **Storyborn** (personajes tal como aparecen en sus películas), **Dreamborn** (versiones alternativas), **Floodborn** (versiones nuevas creadas con tinta) y otras como Hero, Villain, Princess o Sorcerer. Algunas cartas solo afectan a ciertas clasificaciones.",
        },
        {
          title: "Fuerza (espada)",
          desc: "El daño que hace el personaje cuando desafía o es desafiado.",
        },
        {
          title: "Voluntad (escudo)",
          desc: "El daño que aguanta. Si su daño llega a su voluntad, queda desterrado.",
        },
        {
          title: "Valor de Lore (diamantes)",
          desc: "Los puntos de Lore que ganas cada vez que el personaje va de misión.",
        },
        {
          title: "Habilidades y texto",
          desc: "Palabras clave (como *Evasivo*) y habilidades con nombre propio en mayúsculas. **Si una carta contradice las reglas, gana la carta.**",
        },
      ],
      labels: {
        coste: "COSTE (ARRIBA IZQ)",
        lore: "LORE (DIAMANTES)",
        stats: "FUERZA / VOLUNTAD",
      },
    },
    tiposCarta: {
      title: "Tipos de carta",
      subtitle:
        "Hay cinco tipos. El tipo aparece en la franja de clasificaciones o justo encima del texto.",
      items: [
        {
          title: "Personaje",
          subtitle: "Character",
          image:
            "https://cards.lorcast.io/card/digital/large/crd_fa380ef9482e4e808e11365588c7178e.avif",
          imageAlt: "Mickey Mouse - Wayward Sorcerer",
          desc: "Los protagonistas de tu mazo. Se quedan en juego, van de **misión** para ganar Lore y **desafían** a los personajes rivales. Tienen fuerza, voluntad y Lore.",
        },
        {
          title: "Acción",
          subtitle: "Action",
          image:
            "https://cards.lorcast.io/card/digital/large/crd_5056d5a4da8e4d9bb329620e1e77329b.avif?1755541421",
          imageAlt: "Fire the Cannons!",
          desc: "Pagas su coste, aplicas su efecto y va directa al descarte. Solo se juegan **en tu turno**, durante la fase principal.",
        },
        {
          title: "Canción",
          subtitle: "Action – Song",
          image:
            "https://cards.lorcast.io/card/digital/large/crd_a7c6d3aa2de6462f8d205d70a8fcc54f.avif?1709690747",
          imageAlt: "Be Prepared",
          desc: "Es una acción especial. Puedes pagarla con tinta **o cantarla gratis**: agota a uno de tus personajes cuyo coste sea igual o mayor que el de la canción.",
        },
        {
          title: "Objeto",
          subtitle: "Item",
          image:
            "https://cards.lorcast.io/card/digital/large/crd_4ab0c55e07324d30903f51b7bbd41c8d.avif?1709690747",
          imageAlt: "Dinglehopper",
          desc: "Se queda en juego y da efectos permanentes o habilidades que puedes activar. **Puedes usarlo el mismo turno en que lo juegas.** No tiene fuerza ni voluntad, así que no se puede desafiar.",
        },
        {
          title: "Localización",
          subtitle: "Location",
          image:
            "https://cards.lorcast.io/card/digital/large/crd_210e4fd42fff4273b7ed916683431def.avif?1723917209",
          imageAlt: "Pride Lands - Jungle Oasis",
          desc: "Un lugar al que mueves a tus personajes pagando su **coste de movimiento**. Al inicio de tu turno te da su Lore. Tiene voluntad y el rival puede desafiarla **aunque no esté agotada**.",
        },
      ],
    },
    preparacion: {
      title: "Preparar la partida",
      subtitle: "Cinco pasos y estáis listos para jugar.",
      steps: [
        {
          title: "Baraja tu mazo",
          desc: "Barajad cada uno vuestro mazo y dejadlo boca abajo. Poned los contadores de Lore a 0.",
        },
        {
          title: "Decidid quién empieza",
          desc: "Al azar: moneda, dado o piedra, papel o tijera. En las siguientes partidas de un mismo enfrentamiento, suele empezar quien perdió la anterior.",
        },
        {
          title: "Robad 7 cartas",
          desc: "Esa es tu mano inicial.",
        },
        {
          title: "Mulligan (cambiar cartas)",
          desc: "Empezando por el primer jugador, cada uno puede elegir **cualquier número de cartas** de su mano, ponerlas debajo del mazo y robar las mismas. Después **baraja el mazo**. Solo se puede hacer **una vez**.",
        },
        {
          title: "¡A jugar!",
          desc: "Empieza el primer jugador. **En su primer turno no roba carta**, para compensar la ventaja de empezar.",
        },
      ],
      tip: "**¿Qué cambiar en el mulligan?** Busca tener cartas baratas (coste 1 a 3) y al menos 2 o 3 cartas entintables. Cambia las cartas caras que no podrás jugar en los primeros turnos.",
    },
    turno: {
      title: "¿Qué haces en tu turno?",
      phases: [
        {
          title: "1. Fase de inicio",
          accent: true,
          steps: [
            {
              title: "Preparar (Ready)",
              desc: "Endereza todas tus cartas agotadas: personajes, objetos, localizaciones y tinta.",
            },
            {
              title: "Fijar (Set)",
              desc: "Ganas el Lore de tus localizaciones y se resuelven los efectos que dicen *«al inicio de tu turno»*.",
            },
            {
              title: "Robar (Draw)",
              desc: "Roba una carta. El primer jugador no roba en su primer turno.",
            },
          ],
        },
        {
          title: "2. Fase principal",
          accent: false,
          steps: [
            {
              title: "Haz lo que quieras, en el orden que quieras",
              desc: "Entintar una carta (solo una por turno), jugar cartas, ir de misión, desafiar, cantar, mover personajes a localizaciones y usar habilidades. **Nada es obligatorio**, salvo lo que diga alguna carta.",
            },
          ],
        },
        {
          title: "3. Fin del turno",
          accent: false,
          steps: [
            {
              title: "Cierra tu turno",
              desc: "Se resuelven los efectos de *«al final de tu turno»* y terminan los efectos que duraban *«este turno»*. **El daño no se cura**: se queda en las cartas.",
            },
          ],
        },
      ],
    },
    acciones: {
      title: "Qué puedes hacer en la fase principal",
      subtitle:
        "Para hacer casi todo hay que agotar cartas: girarlas en horizontal. Una carta agotada no se puede volver a usar hasta que se prepare en tu siguiente turno.",
      items: [
        {
          title: "Entintar",
          action: "Una vez por turno",
          result:
            "Elige una carta entintable de tu mano, enséñala y ponla boca abajo en tu tintero. Cada carta del tintero da 1 de tinta, sea del color que sea.",
          icon: "🖋️",
        },
        {
          title: "Jugar una carta",
          action: "Agota tinta igual a su coste",
          result:
            "Personajes, objetos y localizaciones se quedan en juego. Las acciones y canciones se resuelven y van al descarte.",
          icon: "🃏",
        },
        {
          title: "Ir de misión (Quest)",
          action: "Agota un personaje seco",
          result:
            "Ganas tanto Lore como diamantes tenga. Pero queda agotado y el rival podrá desafiarlo en su turno.",
          icon: "💎",
        },
        {
          title: "Desafiar (Challenge)",
          action: "Agota un personaje seco",
          result:
            "Ataca a un personaje rival agotado o a una localización rival. Abajo lo tienes explicado en detalle.",
          icon: "⚔️",
        },
        {
          title: "Cantar (Sing)",
          action: "Agota un personaje seco",
          result:
            "Juega gratis una canción cuyo coste sea igual o menor que el coste del personaje.",
          icon: "🎵",
        },
        {
          title: "Mover a una localización",
          action: "Paga su coste de movimiento",
          result:
            "El personaje se queda en esa localización. Moverse no lo agota, así que puede ir de misión después y sumar también el Lore de la localización.",
          icon: "🗺️",
        },
        {
          title: "Usar habilidades",
          action: "Paga su coste",
          result:
            "Algunas cartas tienen habilidades activadas. Si su coste incluye el símbolo de agotar (⟳), hay que agotar la carta.",
          icon: "✨",
        },
      ],
      secado: {
        title: "Regla del secado",
        content:
          "Un personaje recién jugado tiene la **tinta fresca**: hasta tu siguiente turno **no puede ir de misión, desafiar, cantar ni usar habilidades que requieran agotarlo**. Sí puede defenderse si lo desafían, moverse a una localización y aplicar sus habilidades pasivas.\n\nLos **objetos** no tienen esta restricción, y la palabra clave **Veloz (Rush)** permite desafiar el mismo turno.",
      },
    },
    desafio: {
      title: "El desafío en detalle",
      subtitle: "Así se resuelve un combate entre personajes.",
      steps: [
        {
          title: "Elige a tu atacante",
          desc: "Un personaje tuyo **preparado y seco** (no jugado este turno, salvo que tenga Veloz). Agótalo.",
        },
        {
          title: "Elige al defensor",
          desc: "Un personaje rival **agotado**. Los personajes preparados no se pueden desafiar. Ojo con *Guardaespaldas* y *Evasivo*.",
        },
        {
          title: "Daño simultáneo",
          desc: "Cada uno hace a la vez tanto daño como su **fuerza**. Pon los contadores de daño.",
        },
        {
          title: "Comprueba quién cae",
          desc: "Si el daño de un personaje es **igual o mayor que su voluntad**, queda **desterrado** y va al descarte. Pueden caer los dos.",
        },
      ],
      notes: [
        "El daño **se queda** en el personaje hasta que lo curen o lo destierren. Un personaje herido es más fácil de derribar el turno siguiente.",
        "**Localizaciones:** puedes desafiarlas aunque no estén agotadas. La localización recibe daño, pero no devuelve ninguno.",
        "Desafiar no da Lore por sí mismo: sirve para quitarle al rival los personajes que le dan puntos.",
      ],
      simulator: {
        title: "Simulador de desafío",
        subtitle: "Prueba combinaciones y mira quién sobrevive.",
        attacker: "Atacante",
        defender: "Defensor",
        strength: "Fuerza",
        willpower: "Voluntad",
        damage: "Daño previo",
        challenger: "Retador +",
        resist: "Resistir +",
        survives: "Sobrevive",
        banished: "Desterrado",
        damageTaken: "Daño total",
      },
    },
    palabrasClave: {
      title: "Palabras clave",
      subtitle:
        "Son habilidades que se repiten en muchas cartas. Las cartas en inglés las muestran con su nombre original, que indicamos debajo.",
      items: [
        {
          name: "Evasivo",
          english: "Evasive",
          desc: "Solo los personajes con Evasivo pueden desafiar a este personaje.",
        },
        {
          name: "Guardaespaldas",
          english: "Bodyguard",
          desc: "Puede entrar en juego agotado. Si el rival desafía a uno de tus personajes, debe elegir a uno con Guardaespaldas si puede.",
        },
        {
          name: "Retador +X",
          english: "Challenger +X",
          desc: "Mientras desafía, este personaje tiene +X de fuerza. No se aplica cuando es él quien recibe el desafío.",
        },
        {
          name: "Resistir +X",
          english: "Resist +X",
          desc: "Todo el daño que recibe este personaje se reduce en X, venga de un desafío o de otra carta.",
        },
        {
          name: "Veloz",
          english: "Rush",
          desc: "Puede desafiar el mismo turno en que se juega. Sigue sin poder ir de misión ese turno.",
        },
        {
          name: "Temerario",
          english: "Reckless",
          desc: "No puede ir de misión y debe desafiar en cada uno de tus turnos si puede.",
        },
        {
          name: "Cambio X",
          english: "Shift X",
          desc: "Puedes pagar X de tinta para jugarlo encima de uno de tus personajes con el mismo nombre. Hereda su estado: si el de abajo ya estaba seco, el nuevo puede actuar en el acto, y conserva su daño.",
        },
        {
          name: "Cantante X",
          english: "Singer X",
          desc: "Para cantar canciones, este personaje cuenta como si su coste fuera X.",
        },
        {
          name: "Cantar juntos X",
          english: "Sing Together X",
          desc: "Aparece en canciones. Puedes agotar varios personajes cuyos costes sumen X o más para cantarla gratis.",
        },
        {
          name: "Apoyo",
          english: "Support",
          desc: "Cuando este personaje va de misión, puedes sumar su fuerza a la de otro personaje elegido durante este turno.",
        },
        {
          name: "Guarda",
          english: "Ward",
          desc: "Los rivales no pueden elegirlo como objetivo de sus cartas y habilidades, salvo para desafiarlo.",
        },
        {
          name: "Desvanecer",
          english: "Vanish",
          desc: "Si un rival elige a este personaje como objetivo de una acción, el personaje queda desterrado.",
        },
      ],
    },
    partidaEjemplo: {
      title: "Tu primera partida, turno a turno",
      subtitle:
        "Ana (Ámbar-Acero) contra Luis (Rubí-Amatista). Así podrían ir los primeros turnos.",
      turns: [
        {
          title: "Turno 1 · Ana",
          desc: "Empieza ella, así que **no roba**. Entinta una carta (1 de tinta) y juega un personaje de coste 1. Como tiene la tinta fresca, no puede ir de misión. Lore: Ana 0 · Luis 0.",
        },
        {
          title: "Turno 1 · Luis",
          desc: "Roba, entinta (1 de tinta) y juega su propio personaje de coste 1. Lore: Ana 0 · Luis 0.",
        },
        {
          title: "Turno 2 · Ana",
          desc: "Prepara, roba y entinta (2 de tinta). Su personaje ya está seco: lo **envía de misión** y gana 1 de Lore. Juega otro personaje de coste 2. Lore: Ana 1 · Luis 0.",
        },
        {
          title: "Turno 2 · Luis",
          desc: "El personaje de Ana está **agotado**. Luis lo **desafía**: su fuerza 2 contra la voluntad 2 del de Ana, que queda desterrado. Luis recibe 1 de daño y sobrevive. Luego entinta y juega un personaje de coste 2. Lore: Ana 1 · Luis 0.",
        },
        {
          title: "Turno 3 · Ana",
          desc: "Con 3 de tinta, Ana juega un personaje con **Guardaespaldas** y lo mete agotado a propósito: así, si Luis quiere desafiar, tendrá que hacerlo contra él. Después envía de misión al personaje que jugó el turno anterior (+2). Lore: Ana 3 · Luis 0.",
        },
      ],
      moral:
        "**La clave de Lorcana:** cada vez que envías a alguien de misión, lo dejas expuesto. Decide en cada turno si te compensa más ganar Lore o mantener tus personajes a salvo.",
    },
    consejos: {
      title: "Consejos y errores típicos",
      items: [
        {
          title: "Entinta casi todos los turnos al principio",
          desc: "Quedarse corto de tinta es la forma más común de perder. Hasta el turno 5 o 6, entinta siempre que puedas.",
        },
        {
          title: "No metas demasiadas cartas no entintables",
          desc: "Como orientación, no más de 12 a 15 en un mazo de 60. Si no, tendrás manos que no puedes aprovechar.",
        },
        {
          title: "Antes de ir de misión, mira el tablero rival",
          desc: "¿Tiene algún personaje preparado con fuerza suficiente para desterrar al tuyo? A veces es mejor no ir de misión.",
        },
        {
          title: "Recuerda la regla del secado",
          desc: "El error de principiante más típico: intentar ir de misión o desafiar con un personaje que acabas de jugar.",
        },
        {
          title: "Lee las cartas del rival",
          desc: "Muchas habilidades se activan al ser desafiado o desterrado. Si dudas, pide ver la carta: las cartas en juego son información pública.",
        },
        {
          title: "Cuenta el Lore de los dos",
          desc: "A partir de 12 o 13 de Lore, cada misión puede decidir la partida. Calcula si el rival puede ganar en su próximo turno.",
        },
      ],
    },
    proporcion: {
      title: "La Proporción Áurea",
      subtitle: "Guía básica para construir un mazo de 60 cartas equilibrado.",
      items: [
        {
          label: "Personajes",
          value: "40 - 45",
          color: "text-amber-500",
          desc: "Son el motor de tu Lore y tu defensa.",
        },
        {
          label: "Acciones / Canciones",
          value: "10 - 15",
          color: "text-purple-500",
          desc: "Control del tablero y ventajas tácticas.",
        },
        {
          label: "Objetos",
          value: "5",
          color: "text-blue-500",
          desc: "Efectos permanentes de apoyo.",
        },
      ],
      tip: "**Consejo de Oro:** Asegúrate de llevar entre **44 y 48 cartas con borde de Tintero**. Sin tinta, ¡no podrás jugar nada!",
    },
    estrategias: {
      title: "Estrategias Fundamentales",
      items: [
        {
          title: "Aggro (Agresivo)",
          desc: "Velocidad pura. Juega personajes baratos y gana Lore rápidamente. Tu objetivo es ganar antes de que el rival pueda reaccionar.",
          borderColor: "border-amber-500/40",
          bgColor: "bg-amber-500/10",
          textColor: "text-amber-600 dark:text-amber-400",
        },
        {
          title: "Control",
          desc: "Dominio total. Elimina los personajes del rival y agota sus recursos. Gana el juego largo cuando el oponente no tenga nada.",
          borderColor: "border-purple-500/40",
          bgColor: "bg-purple-500/10",
          textColor: "text-purple-600 dark:text-purple-400",
        },
        {
          title: "Midrange",
          desc: "Equilibrio táctico. Cartas de alto valor que sirven tanto para atacar como para defender, adaptándose al ritmo de la partida.",
          borderColor: "border-blue-500/40",
          bgColor: "bg-blue-500/10",
          textColor: "text-blue-600 dark:text-blue-400",
        },
      ],
    },
    maestria: {
      title: "Maestría en Estrategias",
      items: [
        {
          title: "Combo",
          desc: "Sinergias explosivas. Cartas que solas son buenas, pero juntas son imparables (ej. Bella + Muchos Objetos).",
          color: "border-amber-500/30 bg-amber-500/5",
          iconId: "beaker",
        },
        {
          title: "Tempo",
          desc: "Eficiencia máxima. Consiste en 'rebotar' cartas del rival a su mano para que pierda sus turnos volviendo a jugarlas.",
          color: "border-emerald-500/30 bg-emerald-500/5",
          iconId: "forward",
        },
        {
          title: "Evasive (Evasivos)",
          desc: "Victoria segura. Personajes que no pueden ser desafiados excepto por otros evasivos. Ganan lore sin riesgo.",
          color: "border-blue-500/30 bg-blue-500/5",
          iconId: "shield",
        },
        {
          title: "Tribal / Sinergias",
          desc: "Poder en equipo. Mazos temáticos (Escobas, Enanitos, Villanos) que se potencian entre sí al estar juntos.",
          color: "border-purple-500/30 bg-purple-500/5",
          iconId: "users",
        },
      ],
    },
    glosario: {
      title: "Glosario",
      subtitle: "Los términos que vas a oír en cualquier mesa de Lorcana.",
      items: [
        { term: "Agotar", english: "Exert", desc: "Girar una carta en horizontal para usarla. Una carta agotada no se puede volver a usar hasta que se prepare." },
        { term: "Preparar", english: "Ready", desc: "Volver a poner una carta en vertical. Ocurre al inicio de tu turno." },
        { term: "Desterrar", english: "Banish", desc: "Enviar una carta en juego al descarte, por daño o por un efecto." },
        { term: "Tintero", english: "Inkwell", desc: "Tu reserva de tinta: cartas boca abajo que agotas para pagar costes." },
        { term: "Entintable", english: "Inkable", desc: "Carta con el borde dorado en el coste, que puedes poner en el tintero." },
        { term: "Seco / tinta fresca", english: "Dry / Drying", desc: "Un personaje está seco si lleva en juego desde el inicio de tu turno. Si no, tiene la tinta fresca y no puede agotarse." },
        { term: "Ir de misión", english: "Quest", desc: "Agotar un personaje para ganar su Lore." },
        { term: "Desafiar", english: "Challenge", desc: "Agotar un personaje para luchar contra un personaje rival agotado o una localización." },
        { term: "Lore", english: "Lore", desc: "Los puntos de victoria. Quien llega a 20, gana." },
        { term: "Descarte", english: "Discard", desc: "Pila boca arriba con las cartas desterradas y las acciones usadas. Cualquiera puede consultarla." },
        { term: "Mulligan", english: "Mulligan", desc: "Cambiar cartas de tu mano inicial antes de empezar. Solo una vez." },
        { term: "Vainilla", english: "Vanilla", desc: "Personaje sin habilidades, solo con sus estadísticas." },
        { term: "Coste de movimiento", english: "Move cost", desc: "La tinta que pagas para mover un personaje a una localización." },
      ],
    },
  },
  sources: {
    text: "Reglas contrastadas con el reglamento oficial de Disney Lorcana (Ravensburger). Gracias a la comunidad de lorcanianos.com por su guía en español, que nos sirvió de consulta.",
    links: [
      { label: "Reglamento oficial", href: "https://www.disneylorcana.com/es-ES/resources" },
      { label: "Guía de lorcanianos.com", href: "https://lorcanianos.com/reglas/" },
    ],
  },
  footer: {
    title: "¿Listo para buscar tus cartas?",
    cta: "Ir al Archivo del Reino",
  },
} as const;
