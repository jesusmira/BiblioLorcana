export const LORCAST_NORMALIZATIONS = {
  vaianaToMoana: (text: string): string => text.replace(/Vaiana/gi, "Moana"),
} as const;

export const SEARCH_STRATEGIES = {
  byNumberAndSet: (number: string, set: string): string =>
    `number:${number} set:${set}`,
  byNameAndRarity: (name: string, rarity: string): string =>
    `${name} rarity:${rarity}`,
  byName: (name: string): string => name,
} as const;

export const OCR_PROMPTS = {
  lorcanaCard: `Esta es una foto de una carta de Disney Lorcana. Extrae sus datos para buscarla en una base de datos de cartas en inglés.

- name: el nombre grande del personaje, objeto, acción o localización, tal como aparece impreso. Si la carta está en español o francés y el personaje es "Vaiana", escribe "Moana".
- version: la línea pequeña bajo el nombre (por ejemplo "Champion of Sherwood"). Cadena vacía si no tiene.
- collectorNumber: el número de coleccionista, abajo a la izquierda, antes de la barra. En "221/204 · EN · 3" es "221"; en "12/P2 · EN" es "12". Cadena vacía si no se lee.
- setCode: el código del set. En las cartas normales es el número al final del pie, después del idioma: en "221/204 · EN · 3" es "3". En las promos va tras la barra: en "12/P2" es "P2". Cadena vacía si no se lee. No uses nunca el número tras la barra de una carta normal (el 204 es el total de cartas del set, no el set).
- isSpecial: true si es una versión encantada (arte que ocupa toda la carta, efecto holográfico, número mayor que el total del set), promo u otra versión especial; false si es una carta normal.`,
} as const;
