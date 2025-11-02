// Incluye tonos de piel y combinaciones verificadas

export const SKIN_TONES = {
  "🏻": "Light",
  "🏼": "Light Medium",
  "🏽": "Medium",
  "🏾": "Medium Dark",
  "🏿": "Dark",
}

// Lista de modificadores (orden preservado)
export const SKIN_TONE_MODIFIERS = Object.keys(SKIN_TONES)

// Quitar cualquier modificador de tono de piel de una cadena (segmento de emoji)
export const removeSkinToneFromSegment = (segment: string) => {
  let s = segment
  for (const mod of SKIN_TONE_MODIFIERS) {
    s = s.split(mod).join("")
  }
  return s
}

// Remove variation selectors (VS16/VS15) from a segment
const removeVariationSelectors = (s: string) => {
  return s.replace(/\uFE0F|\uFE0E/g, "")
}

// Detecta si un segmento (una parte entre ZWJ) es aplicable a tono de piel.
// Evitamos aplicar tonos a banderas (regional indicators) y a objetos.
const REGIONAL_INDICATOR_RE = /[\u{1F1E6}-\u{1F1FF}]/u
// Rango aproximado de emojis de persona/mano/profesiones que suelen aceptar tonos
const SKIN_APPLICABLE_RE = /[\u{1F466}-\u{1F487}\u{1F9D1}-\u{1F9FF}\u{270A}-\u{270D}]/u

const isSkinToneApplicable = (segment: string) => {
  if (!segment) return false
  // Si contiene regional indicators (banderas), no aplicar
  if (REGIONAL_INDICATOR_RE.test(segment)) return false

  try {
    if (SKIN_APPLICABLE_RE.test(segment)) return true
  } catch (e) {
    // Fallback simple: si el segmento es corto y contiene alguna letra emoji probable
    if (segment.length <= 3) return true
  }

  return false
}

// Aplica un modificador de tono a un emoji. Si el emoji es una secuencia con ZWJ,
// aplicamos el modificador al primer segmento que parezca una persona/mano.
// Si no se encuentra un segmento aplicable, devolvemos el emoji sin cambios.
export const applySkinTone = (emoji: string, toneModifier: string) => {
  if (!toneModifier) return emoji

  const ZWJ = "\u200D"
  const parts = emoji.split(ZWJ)

  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i]
    // remover tonos y variation selectors para obtener la forma base
    let base = removeSkinToneFromSegment(raw)
    const hadVS = /\uFE0F|\uFE0E/.test(base)
    base = removeVariationSelectors(base)
    if (!base) continue

    if (!isSkinToneApplicable(base)) continue

    // Aplicar el modificador justo después de la base (sin variation selectors)
    parts[i] = base + toneModifier
    // si el segmento original contenía VS16/VS15 al final, añadimos VS16 después del modificador
    if (hadVS) {
      parts[i] = parts[i] + "\uFE0F"
    }
    return parts.join(ZWJ)
  }

  // Nada aplicable
  return emoji
}

export type EmojiCategory =
  | "all"
  | "banderas"
  | "familias"
  | "profesiones"
  | "deportes"
  | "cabello"
  | "pareja"
  | "animales"
  | "fantasía"
  | "accesibilidad"

export interface EmojiCombination {
  result: string
  components: string[]
  category: EmojiCategory
  nameEs: string
  nameEn: string
}

export const ZWJ_COMBINATIONS: EmojiCombination[] = [
  // BANDERAS
  { result: "🏳️‍🌈", components: ["🏳️", "🌈"], category: "banderas", nameEs: "Bandera Arcoíris", nameEn: "Rainbow Flag" },
  { result: "🏳️‍⚧️", components: ["🏳️", "⚧️"], category: "banderas", nameEs: "Bandera Trans", nameEn: "Trans Flag" },
  { result: "🏴‍☠️", components: ["🏴", "☠️"], category: "banderas", nameEs: "Bandera Pirata", nameEn: "Pirate Flag" },

  // FAMILIAS
  {
    result: "👨‍👩‍👧",
    components: ["👨", "👩", "👧"],
    category: "familias",
    nameEs: "Familia: Hombre, Mujer, Niña",
    nameEn: "Family: Man, Woman, Girl",
  },
  {
    result: "👨‍👩‍👦",
    components: ["👨", "👩", "👦"],
    category: "familias",
    nameEs: "Familia: Hombre, Mujer, Niño",
    nameEn: "Family: Man, Woman, Boy",
  },
  {
    result: "👨‍👩‍👧‍👦",
    components: ["👨", "👩", "👧", "👦"],
    category: "familias",
    nameEs: "Familia Mixta",
    nameEn: "Mixed Family",
  },
  {
    result: "👨‍👨‍👧",
    components: ["👨", "👨", "👧"],
    category: "familias",
    nameEs: "Familia: Hombre, Hombre, Niña",
    nameEn: "Family: Man, Man, Girl",
  },
  {
    result: "👨‍👨‍👦",
    components: ["👨", "👨", "👦"],
    category: "familias",
    nameEs: "Familia: Hombre, Hombre, Niño",
    nameEn: "Family: Man, Man, Boy",
  },
  {
    result: "👨‍👨‍👧‍👦",
    components: ["👨", "👨", "👧", "👦"],
    category: "familias",
    nameEs: "Familia: Dos Hombres, Niña, Niño",
    nameEn: "Family: Two Men, Girl, Boy",
  },
  {
    result: "👩‍👩‍👧",
    components: ["👩", "👩", "👧"],
    category: "familias",
    nameEs: "Familia: Mujer, Mujer, Niña",
    nameEn: "Family: Woman, Woman, Girl",
  },
  {
    result: "👩‍👩‍👦",
    components: ["👩", "👩", "👦"],
    category: "familias",
    nameEs: "Familia: Mujer, Mujer, Niño",
    nameEn: "Family: Woman, Woman, Boy",
  },
  {
    result: "👩‍👩‍👧‍👦",
    components: ["👩", "👩", "👧", "👦"],
    category: "familias",
    nameEs: "Familia: Dos Mujeres, Niña, Niño",
    nameEn: "Family: Two Women, Girl, Boy",
  },
  {
    result: "👨‍👧",
    components: ["👨", "👧"],
    category: "familias",
    nameEs: "Padre e Hija",
    nameEn: "Father and Daughter",
  },
  { result: "👨‍👦", components: ["👨", "👦"], category: "familias", nameEs: "Padre e Hijo", nameEn: "Father and Son" },
  {
    result: "👩‍👧",
    components: ["👩", "👧"],
    category: "familias",
    nameEs: "Madre e Hija",
    nameEn: "Mother and Daughter",
  },
  { result: "👩‍👦", components: ["👩", "👦"], category: "familias", nameEs: "Madre e Hijo", nameEn: "Mother and Son" },
  {
    result: "👨‍👧‍👦",
    components: ["👨", "👧", "👦"],
    category: "familias",
    nameEs: "Padre, Hija e Hijo",
    nameEn: "Father, Daughter and Son",
  },
  {
    result: "👩‍👧‍👦",
    components: ["👩", "👧", "👦"],
    category: "familias",
    nameEs: "Madre, Hija e Hijo",
    nameEn: "Mother, Daughter and Son",
  },

  // PROFESIONES - MUJERES
  {
    result: "👩‍💻",
    components: ["👩", "💻"],
    category: "profesiones",
    nameEs: "Mujer Programadora",
    nameEn: "Woman Technologist",
  },
  { result: "👩‍🍳", components: ["👩", "🍳"], category: "profesiones", nameEs: "Mujer Chef", nameEn: "Woman Cook" },
  {
    result: "👩‍⚕️",
    components: ["👩", "⚕️"],
    category: "profesiones",
    nameEs: "Mujer Médica",
    nameEn: "Woman Health Worker",
  },
  {
    result: "👩‍🎓",
    components: ["👩", "🎓"],
    category: "profesiones",
    nameEs: "Mujer Estudiante",
    nameEn: "Woman Student",
  },
  {
    result: "👩‍🔬",
    components: ["👩", "🔬"],
    category: "profesiones",
    nameEs: "Mujer Científica",
    nameEn: "Woman Scientist",
  },
  { result: "👩‍⚖️", components: ["👩", "⚖️"], category: "profesiones", nameEs: "Mujer Jueza", nameEn: "Woman Judge" },
  {
    result: "👩‍🎨",
    components: ["👩", "🎨"],
    category: "profesiones",
    nameEs: "Mujer Artista",
    nameEn: "Woman Artist",
  },
  {
    result: "👩‍🏫",
    components: ["👩", "🏫"],
    category: "profesiones",
    nameEs: "Mujer Maestra",
    nameEn: "Woman Teacher",
  },
  {
    result: "👩‍🌾",
    components: ["👩", "🌾"],
    category: "profesiones",
    nameEs: "Mujer Agricultora",
    nameEn: "Woman Farmer",
  },
  {
    result: "👩‍🚒",
    components: ["👩", "🚒"],
    category: "profesiones",
    nameEs: "Mujer Bombera",
    nameEn: "Woman Firefighter",
  },
  { result: "👩‍✈️", components: ["👩", "✈️"], category: "profesiones", nameEs: "Mujer Pilota", nameEn: "Woman Pilot" },
  {
    result: "👩‍🚀",
    components: ["👩", "🚀"],
    category: "profesiones",
    nameEs: "Mujer Astronauta",
    nameEn: "Woman Astronaut",
  },
  {
    result: "👩‍💼",
    components: ["👩", "💼"],
    category: "profesiones",
    nameEs: "Mujer Empresaria",
    nameEn: "Woman Office Worker",
  },
  {
    result: "👩‍🔧",
    components: ["👩", "🔧"],
    category: "profesiones",
    nameEs: "Mujer Mecánica",
    nameEn: "Woman Mechanic",
  },
  {
    result: "👩‍🎤",
    components: ["👩", "🎤"],
    category: "profesiones",
    nameEs: "Mujer Cantante",
    nameEn: "Woman Singer",
  },
  {
    result: "👩‍🏭",
    components: ["👩", "🏭"],
    category: "profesiones",
    nameEs: "Mujer Trabajadora Industrial",
    nameEn: "Woman Factory Worker",
  },
  {
    result: "👷‍♀️",
    components: ["👩", "🏗️"],
    category: "profesiones",
    nameEs: "Mujer Constructora",
    nameEn: "Woman Construction Worker",
  },
  {
    result: "👮‍♀️",
    components: ["👩", "🚔"],
    category: "profesiones",
    nameEs: "Mujer Policial",
    nameEn: "Woman Police Officer",
  },

  // PROFESIONES - HOMBRES
  {
    result: "👨‍💻",
    components: ["👨", "💻"],
    category: "profesiones",
    nameEs: "Hombre Programador",
    nameEn: "Man Technologist",
  },
  { result: "👨‍🍳", components: ["👨", "🍳"], category: "profesiones", nameEs: "Hombre Chef", nameEn: "Man Cook" },
  {
    result: "👨‍⚕️",
    components: ["👨", "⚕️"],
    category: "profesiones",
    nameEs: "Hombre Médico",
    nameEn: "Man Health Worker",
  },
  {
    result: "👨‍🎓",
    components: ["👨", "🎓"],
    category: "profesiones",
    nameEs: "Hombre Estudiante",
    nameEn: "Man Student",
  },
  {
    result: "👨‍🔬",
    components: ["👨", "🔬"],
    category: "profesiones",
    nameEs: "Hombre Científico",
    nameEn: "Man Scientist",
  },
  { result: "👨‍⚖️", components: ["👨", "⚖️"], category: "profesiones", nameEs: "Hombre Juez", nameEn: "Man Judge" },
  { result: "👨‍🎨", components: ["👨", "🎨"], category: "profesiones", nameEs: "Hombre Artista", nameEn: "Man Artist" },
  {
    result: "👨‍🏫",
    components: ["👨", "🏫"],
    category: "profesiones",
    nameEs: "Hombre Maestro",
    nameEn: "Man Teacher",
  },
  {
    result: "👨‍🌾",
    components: ["👨", "🌾"],
    category: "profesiones",
    nameEs: "Hombre Agricultor",
    nameEn: "Man Farmer",
  },
  {
    result: "👨‍🚒",
    components: ["👨", "🚒"],
    category: "profesiones",
    nameEs: "Hombre Bombero",
    nameEn: "Man Firefighter",
  },
  { result: "👨‍✈️", components: ["👨", "✈️"], category: "profesiones", nameEs: "Hombre Piloto", nameEn: "Man Pilot" },
  {
    result: "👨‍🚀",
    components: ["👨", "🚀"],
    category: "profesiones",
    nameEs: "Hombre Astronauta",
    nameEn: "Man Astronaut",
  },
  {
    result: "👨‍💼",
    components: ["👨", "💼"],
    category: "profesiones",
    nameEs: "Hombre Empresario",
    nameEn: "Man Office Worker",
  },
  {
    result: "👨‍🔧",
    components: ["👨", "🔧"],
    category: "profesiones",
    nameEs: "Hombre Mecánico",
    nameEn: "Man Mechanic",
  },
  {
    result: "👨‍🎤",
    components: ["👨", "🎤"],
    category: "profesiones",
    nameEs: "Hombre Cantante",
    nameEn: "Man Singer",
  },
  {
    result: "👨‍🏭",
    components: ["👨", "🏭"],
    category: "profesiones",
    nameEs: "Hombre Trabajador Industrial",
    nameEn: "Man Factory Worker",
  },
  {
    result: "👷‍♂️",
    components: ["👨", "🏗️"],
    category: "profesiones",
    nameEs: "Hombre Constructor",
    nameEn: "Man Construction Worker",
  },
  {
    result: "👮‍♂️",
    components: ["👨", "🚔"],
    category: "profesiones",
    nameEs: "Hombre Policial",
    nameEn: "Man Police Officer",
  },

  // PROFESIONES - NEUTRAL
  {
    result: "🧑‍💻",
    components: ["🧑", "💻"],
    category: "profesiones",
    nameEs: "Persona Programadora",
    nameEn: "Technologist",
  },
  { result: "🧑‍🍳", components: ["🧑", "🍳"], category: "profesiones", nameEs: "Persona Chef", nameEn: "Cook" },
  {
    result: "🧑‍⚕️",
    components: ["🧑", "⚕️"],
    category: "profesiones",
    nameEs: "Persona Médica",
    nameEn: "Health Worker",
  },
  {
    result: "🧑‍🎓",
    components: ["🧑", "🎓"],
    category: "profesiones",
    nameEs: "Persona Estudiante",
    nameEn: "Student",
  },
  {
    result: "🧑‍🔬",
    components: ["🧑", "🔬"],
    category: "profesiones",
    nameEs: "Persona Científica",
    nameEn: "Scientist",
  },
  { result: "🧑‍⚖️", components: ["🧑", "⚖️"], category: "profesiones", nameEs: "Persona Jueza", nameEn: "Judge" },
  { result: "🧑‍🎨", components: ["🧑", "🎨"], category: "profesiones", nameEs: "Persona Artista", nameEn: "Artist" },
  { result: "🧑‍🏫", components: ["🧑", "🏫"], category: "profesiones", nameEs: "Persona Maestra", nameEn: "Teacher" },
  {
    result: "🧑‍🌾",
    components: ["🧑", "🌾"],
    category: "profesiones",
    nameEs: "Persona Agricultora",
    nameEn: "Farmer",
  },
  {
    result: "🧑‍🚒",
    components: ["🧑", "🚒"],
    category: "profesiones",
    nameEs: "Persona Bombera",
    nameEn: "Firefighter",
  },
  { result: "🧑‍✈️", components: ["🧑", "✈️"], category: "profesiones", nameEs: "Persona Pilota", nameEn: "Pilot" },
  {
    result: "🧑‍🚀",
    components: ["🧑", "🚀"],
    category: "profesiones",
    nameEs: "Persona Astronauta",
    nameEn: "Astronaut",
  },
  {
    result: "🧑‍💼",
    components: ["🧑", "💼"],
    category: "profesiones",
    nameEs: "Persona Empresaria",
    nameEn: "Office Worker",
  },
  { result: "🧑‍🔧", components: ["🧑", "🔧"], category: "profesiones", nameEs: "Persona Mecánica", nameEn: "Mechanic" },
  { result: "🧑‍🎤", components: ["🧑", "🎤"], category: "profesiones", nameEs: "Persona Cantante", nameEn: "Singer" },
  {
    result: "🧑‍🏭",
    components: ["🧑", "🏭"],
    category: "profesiones",
    nameEs: "Persona Trabajadora Industrial",
    nameEn: "Factory Worker",
  },
  {
    result: "👷",
    components: ["🧑", "🏗️"],
    category: "profesiones",
    nameEs: "Persona Constructora",
    nameEn: "Construction Worker",
  },
  {
    result: "👮‍♂️",
    components: ["🧑", "🚔"],
    category: "profesiones",
    nameEs: "Persona Policial",
    nameEn: "Police Officer",
  },

  // DEPORTES - MUJER (CON VARIANTES DIRECCIONALES)
  { result: "🏃‍♀️", components: ["🏃", "♀️"], category: "deportes", nameEs: "Mujer Corriendo", nameEn: "Woman Running" },
  { result: "🚴‍♀️", components: ["🚴", "♀️"], category: "deportes", nameEs: "Mujer en Bici", nameEn: "Woman Biking" },
  { result: "🏊‍♀️", components: ["🏊", "♀️"], category: "deportes", nameEs: "Mujer Nadando", nameEn: "Woman Swimming" },
  {
    result: "🏋️‍♀️",
    components: ["🏋️", "♀️"],
    category: "deportes",
    nameEs: "Mujer Levantando Pesas",
    nameEn: "Woman Lifting Weights",
  },
  {
    result: "🤸‍♀️",
    components: ["🤸", "♀️"],
    category: "deportes",
    nameEs: "Mujer Haciendo Voltereta",
    nameEn: "Woman Cartwheeling",
  },
  {
    result: "⛹️‍♀️",
    components: ["⛹️", "♀️"],
    category: "deportes",
    nameEs: "Mujer Jugando Basquetbol",
    nameEn: "Woman Playing Basketball",
  },
  { result: "🏌️‍♀️", components: ["🏌️", "♀️"], category: "deportes", nameEs: "Mujer Jugando Golf", nameEn: "Woman Golfing" },
  { result: "🏄‍♀️", components: ["🏄", "♀️"], category: "deportes", nameEs: "Mujer Surfeando", nameEn: "Woman Surfing" },
  { result: "🚣‍♀️", components: ["🚣", "♀️"], category: "deportes", nameEs: "Mujer Remando", nameEn: "Woman Rowing" },
  {
    result: "🧘‍♀️",
    components: ["🧘", "♀️"],
    category: "deportes",
    nameEs: "Mujer Meditando",
    nameEn: "Woman in Lotus Position",
  },
  {
    result: "🤾‍♀️",
    components: ["🤾", "♀️"],
    category: "deportes",
    nameEs: "Mujer Lanzando Pelota",
    nameEn: "Woman Playing Handball",
  },

  // DEPORTES - HOMBRE (CON VARIANTES DIRECCIONALES)
  { result: "🏃‍♂️", components: ["🏃", "♂️"], category: "deportes", nameEs: "Hombre Corriendo", nameEn: "Man Running" },
  { result: "🚴‍♂️", components: ["🚴", "♂️"], category: "deportes", nameEs: "Hombre en Bici", nameEn: "Man Biking" },
  { result: "🏊‍♂️", components: ["🏊", "♂️"], category: "deportes", nameEs: "Hombre Nadando", nameEn: "Man Swimming" },
  {
    result: "🏋️‍♂️",
    components: ["🏋️", "♂️"],
    category: "deportes",
    nameEs: "Hombre Levantando Pesas",
    nameEn: "Man Lifting Weights",
  },
  {
    result: "🤸‍♂️",
    components: ["🤸", "♂️"],
    category: "deportes",
    nameEs: "Hombre Haciendo Voltereta",
    nameEn: "Man Cartwheeling",
  },
  {
    result: "⛹️‍♂️",
    components: ["⛹️", "♂️"],
    category: "deportes",
    nameEs: "Hombre Jugando Basquetbol",
    nameEn: "Man Playing Basketball",
  },
  { result: "🏌️‍♂️", components: ["🏌️", "♂️"], category: "deportes", nameEs: "Hombre Jugando Golf", nameEn: "Man Golfing" },
  { result: "🏄‍♂️", components: ["🏄", "♂️"], category: "deportes", nameEs: "Hombre Surfeando", nameEn: "Man Surfing" },
  { result: "🚣‍♂️", components: ["🚣", "♂️"], category: "deportes", nameEs: "Hombre Remando", nameEn: "Man Rowing" },
  {
    result: "🧘‍♂️",
    components: ["🧘", "♂️"],
    category: "deportes",
    nameEs: "Hombre Meditando",
    nameEn: "Man in Lotus Position",
  },
  {
    result: "🤾‍♂️",
    components: ["🤾", "♂️"],
    category: "deportes",
    nameEs: "Hombre Lanzando Pelota",
    nameEn: "Man Playing Handball",
  },

  // CABELLO
  {
    result: "👩‍🦰",
    components: ["👩", "🦰"],
    category: "cabello",
    nameEs: "Mujer Pelirroja",
    nameEn: "Woman with Red Hair",
  },
  {
    result: "👨‍🦰",
    components: ["👨", "🦰"],
    category: "cabello",
    nameEs: "Hombre Pelirrojo",
    nameEn: "Man with Red Hair",
  },
  {
    result: "🧑‍🦰",
    components: ["🧑", "🦰"],
    category: "cabello",
    nameEs: "Persona Pelirroja",
    nameEn: "Person with Red Hair",
  },
  {
    result: "👩‍🦱",
    components: ["👩", "🦱"],
    category: "cabello",
    nameEs: "Mujer Rubia",
    nameEn: "Woman with Curly Hair",
  },
  {
    result: "👨‍🦱",
    components: ["👨", "🦱"],
    category: "cabello",
    nameEs: "Hombre Rubio",
    nameEn: "Man with Curly Hair",
  },
  {
    result: "🧑‍🦱",
    components: ["🧑", "🦱"],
    category: "cabello",
    nameEs: "Persona Rubia",
    nameEn: "Person with Curly Hair",
  },
  {
    result: "👩‍🦲",
    components: ["👩", "🦲"],
    category: "cabello",
    nameEs: "Mujer Calva",
    nameEn: "Woman with Bald Head",
  },
  {
    result: "👨‍🦲",
    components: ["👨", "🦲"],
    category: "cabello",
    nameEs: "Hombre Calvo",
    nameEn: "Man with Bald Head",
  },
  {
    result: "🧑‍🦲",
    components: ["🧑", "🦲"],
    category: "cabello",
    nameEs: "Persona Calva",
    nameEn: "Person with Bald Head",
  },
  {
    result: "👩‍🦳",
    components: ["👩", "🦳"],
    category: "cabello",
    nameEs: "Mujer Canosa",
    nameEn: "Woman with White Hair",
  },
  {
    result: "👨‍🦳",
    components: ["👨", "🦳"],
    category: "cabello",
    nameEs: "Hombre Canoso",
    nameEn: "Man with White Hair",
  },
  {
    result: "🧑‍🦳",
    components: ["🧑", "🦳"],
    category: "cabello",
    nameEs: "Persona Canosa",
    nameEn: "Person with White Hair",
  },

  // PAREJAS / AMOR
  {
    result: "👩‍❤️‍👨",
    components: ["👩", "❤️", "👨"],
    category: "pareja",
    nameEs: "Mujer Ama a Hombre",
    nameEn: "Woman Loves Man",
  },
  {
    result: "👩‍❤️‍👩",
    components: ["👩", "❤️", "👩"],
    category: "pareja",
    nameEs: "Mujer Ama a Mujer",
    nameEn: "Woman Loves Woman",
  },
  {
    result: "👨‍❤️‍👨",
    components: ["👨", "❤️", "👨"],
    category: "pareja",
    nameEs: "Hombre Ama a Hombre",
    nameEn: "Man Loves Man",
  },
  {
    result: "👩‍❤️‍💋‍👨",
    components: ["👩", "❤️", "💋", "👨"],
    category: "pareja",
    nameEs: "Beso: Mujer, Hombre",
    nameEn: "Kiss: Woman, Man",
  },
  {
    result: "👩‍❤️‍💋‍👩",
    components: ["👩", "❤️", "💋", "👩"],
    category: "pareja",
    nameEs: "Beso: Mujer, Mujer",
    nameEn: "Kiss: Woman, Woman",
  },
  {
    result: "👨‍❤️‍💋‍👨",
    components: ["👨", "❤️", "💋", "👨"],
    category: "pareja",
    nameEs: "Beso: Hombre, Hombre",
    nameEn: "Kiss: Man, Man",
  },

  // ANIMALES
  { result: "🐈‍⬛", components: ["🐈", "⬛"], category: "animales", nameEs: "Gato Negro", nameEn: "Black Cat" },
  {
    result: "🐕‍🦺",
    components: ["🐕", "🦺"],
    category: "animales",
    nameEs: "Perro de Servicio",
    nameEn: "Service Dog",
  },
  { result: "🐻‍❄️", components: ["🐻", "❄️"], category: "animales", nameEs: "Oso Polar", nameEn: "Polar Bear" },

  // FANTASÍA
  { result: "🧛‍♀️", components: ["🧛", "♀️"], category: "fantasía", nameEs: "Mujer Vampiro", nameEn: "Woman Vampire" },
  { result: "🧛‍♂️", components: ["🧛", "♂️"], category: "fantasía", nameEs: "Hombre Vampiro", nameEn: "Man Vampire" },
  { result: "🧜‍♀️", components: ["🧜", "♀️"], category: "fantasía", nameEs: "Mujer Sirena", nameEn: "Woman Merperson" },
  { result: "🧜‍♂️", components: ["🧜", "♂️"], category: "fantasía", nameEs: "Hombre Sireno", nameEn: "Man Merperson" },
  { result: "🧝‍♀️", components: ["🧝", "♀️"], category: "fantasía", nameEs: "Mujer Elfa", nameEn: "Woman Elf" },
  { result: "🧝‍♂️", components: ["🧝", "♂️"], category: "fantasía", nameEs: "Hombre Elfo", nameEn: "Man Elf" },
  { result: "🧞‍♀️", components: ["🧞", "♀️"], category: "fantasía", nameEs: "Mujer Genio", nameEn: "Woman Genie" },
  { result: "🧞‍♂️", components: ["🧞", "♂️"], category: "fantasía", nameEs: "Hombre Genio", nameEn: "Man Genie" },
  { result: "🧟‍♀️", components: ["🧟", "♀️"], category: "fantasía", nameEs: "Mujer Zombie", nameEn: "Woman Zombie" },
  { result: "🧟‍♂️", components: ["🧟", "♂️"], category: "fantasía", nameEs: "Hombre Zombie", nameEn: "Man Zombie" },

  // ACCESIBILIDAD
  {
    result: "🧑‍🦯",
    components: ["🧑", "🦯"],
    category: "accesibilidad",
    nameEs: "Persona Ciega",
    nameEn: "Person with White Cane",
  },
  {
    result: "🧑‍🦯‍➡️",
    components: ["🧑", "🦯", "➡️"],
    category: "accesibilidad",
    nameEs: "Persona Ciega (Derecha)",
    nameEn: "Person with White Cane (Right)",
  },
  {
    result: "👨‍🦯",
    components: ["👨", "🦯"],
    category: "accesibilidad",
    nameEs: "Hombre Ciego",
    nameEn: "Man with White Cane",
  },
  {
    result: "👩‍🦯",
    components: ["👩", "🦯"],
    category: "accesibilidad",
    nameEs: "Mujer Ciega",
    nameEn: "Woman with White Cane",
  },
  {
    result: "🧑‍🦼",
    components: ["🧑", "🦼"],
    category: "accesibilidad",
    nameEs: "Persona en Silla de Ruedas Motorizada",
    nameEn: "Person in Motorized Wheelchair",
  },
  {
    result: "🧑‍🦼‍➡️",
    components: ["🧑", "🦼", "➡️"],
    category: "accesibilidad",
    nameEs: "Persona en Silla de Ruedas Motorizada (Derecha)",
    nameEn: "Person in Motorized Wheelchair (Right)",
  },
  {
    result: "👨‍🦼",
    components: ["👨", "🦼"],
    category: "accesibilidad",
    nameEs: "Hombre en Silla de Ruedas Motorizada",
    nameEn: "Man in Motorized Wheelchair",
  },
  {
    result: "👩‍🦼",
    components: ["👩", "🦼"],
    category: "accesibilidad",
    nameEs: "Mujer en Silla de Ruedas Motorizada",
    nameEn: "Woman in Motorized Wheelchair",
  },
  {
    result: "🧑‍🦽",
    components: ["🧑", "🦽"],
    category: "accesibilidad",
    nameEs: "Persona en Silla de Ruedas Manual",
    nameEn: "Person in Manual Wheelchair",
  },
  {
    result: "🧑‍🦽‍➡️",
    components: ["🧑", "🦽", "➡️"],
    category: "accesibilidad",
    nameEs: "Persona en Silla de Ruedas Manual (Derecha)",
    nameEn: "Person in Manual Wheelchair (Right)",
  },
  {
    result: "👨‍🦽",
    components: ["👨", "🦽"],
    category: "accesibilidad",
    nameEs: "Hombre en Silla de Ruedas Manual",
    nameEn: "Man in Manual Wheelchair",
  },
  {
    result: "👩‍🦽",
    components: ["👩", "🦽"],
    category: "accesibilidad",
    nameEs: "Mujer en Silla de Ruedas Manual",
    nameEn: "Woman in Manual Wheelchair",
  },
  {
    result: "🧑‍🤝‍🧑",
    components: ["🧑", "🤝", "🧑"],
    category: "accesibilidad",
    nameEs: "Personas Tomadas de Manos",
    nameEn: "People Holding Hands",
  },
]

// Normalizar componentes a partir del 'result' para corregir entradas mal definidas.
const ZWJ = "\u200D"
const NORMALIZED_COMBINATIONS: EmojiCombination[] = ZWJ_COMBINATIONS.map((c) => {
  const parts = c.result.split(ZWJ).map((p) => p)
  return {
    ...c,
    components: parts,
  }
})

// Agrupar por categorías para acceso rápido
export const getCombinationsByCategory = (category: EmojiCategory): EmojiCombination[] => {
  if (category === "all") return NORMALIZED_COMBINATIONS
  return NORMALIZED_COMBINATIONS.filter((c) => c.category === category)
}

// Obtener todas las categorías únicas
export const getAllCategories = (): EmojiCategory[] => {
  const categories = new Set<EmojiCategory>(NORMALIZED_COMBINATIONS.map((c) => c.category))
  return Array.from(categories).sort()
}

// Encontrar combinación válida por componentes
export const findCombination = (components: string[]): EmojiCombination | undefined => {
  // Normalizar componentes al comparar (quitar tonos y variation selectors)
  const normalize = (arr: string[]) =>
    arr
      .map((c) => removeVariationSelectors(removeSkinToneFromSegment(c)))
      .sort()

  const target = normalize(components)
  return NORMALIZED_COMBINATIONS.find((combo) => JSON.stringify(normalize(combo.components)) === JSON.stringify(target))
}

// Obtener emojis base por categoría (primer emoji seleccionable)
export const getBaseEmojisForCategory = (category: EmojiCategory): string[] => {
  const combos = getCombinationsByCategory(category)
  const bases = new Set<string>()
  combos.forEach((combo) => {
    bases.add(combo.components[0])
  })
  return Array.from(bases).sort()
}

// Obtener emojis compatibles para un primer emoji seleccionado
export const getCompatibleEmojis = (firstEmoji: string, category: EmojiCategory): string[] => {
  const combos = getCombinationsByCategory(category)
  const compatible = new Set<string>()

  const firstBase = removeVariationSelectors(removeSkinToneFromSegment(firstEmoji))

  combos.forEach((combo) => {
    // normalizar componentes del combo
    const baseComponents = combo.components.map((c) => removeVariationSelectors(removeSkinToneFromSegment(c)))
    if (baseComponents.includes(firstBase)) {
      combo.components.forEach((emoji) => {
        // Añadir la forma original (no-normalizada) para preservar ZWJ y VS16
        if (removeVariationSelectors(removeSkinToneFromSegment(emoji)) !== firstBase) {
          compatible.add(emoji)
        }
      })
    }
  })

  return Array.from(compatible).sort()
}
