import type { Character } from '../types/character'

// Calcula el modificador de un stat
export function getModifier(stat: number): number {
  return Math.floor((stat - 10) / 2)
}

// Calcula el poder de combate de un personaje
export function calculatePower(character: Character): number {
  const stats = character.stats

  // Stats relevantes para combate
  const physicalPower =
    getModifier(stats.strength) + getModifier(stats.dexterity) + getModifier(stats.constitution)

  // Bonus de habilidades
  const abilityPower = character.abilities.reduce(
    (total, ability) => total + ability.combatBonus,
    0,
  )

  return physicalPower + abilityPower
}
