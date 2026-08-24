import type { Character } from '../types/character'

// Convierte un stat D&D en modificador
export function getModifier(stat: number): number {
  return Math.floor((stat - 10) / 2)
}

// Calcula el poder físico
export function getPhysicalPower(character: Character): number {
  return character.stats.strength + character.stats.dexterity + character.stats.constitution
}

// Calcula el poder mental
export function getMentalPower(character: Character): number {
  return character.stats.intelligence + character.stats.wisdom + character.stats.charisma
}

// Poder general del personaje
export function getPowerScore(character: Character): number {
  const physical = getPhysicalPower(character)
  const mental = getMentalPower(character)

  // Por ahora las habilidades aportan un pequeño bonus
  const abilityBonus = character.abilities.length * 2

  return physical + mental + abilityBonus
}
