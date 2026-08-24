import type { Character, CharacterAbility } from '../types/character'

// Verifica que un número esté dentro de un rango
function isValidNumber(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max
}

// Valida una habilidad
function isValidAbility(ability: unknown): ability is CharacterAbility {
  if (!ability || typeof ability !== 'object') {
    return false
  }

  const item = ability as CharacterAbility

  return (
    typeof item.name === 'string' &&
    typeof item.description === 'string' &&
    isValidNumber(item.combatBonus, 0, 5)
  )
}

// Valida un personaje generado por Gemini
export function validateCharacter(character: unknown): character is Character {
  if (!character || typeof character !== 'object') {
    return false
  }

  const item = character as Character

  // Datos básicos
  if (
    typeof item.name !== 'string' ||
    typeof item.source !== 'string' ||
    typeof item.race !== 'string' ||
    typeof item.class !== 'string' ||
    typeof item.description !== 'string'
  ) {
    return false
  }

  // Habilidades
  if (!Array.isArray(item.abilities) || item.abilities.length < 2 || item.abilities.length > 4) {
    return false
  }

  if (!item.abilities.every(isValidAbility)) {
    return false
  }

  // Stats
  if (!item.stats) {
    return false
  }

  const stats = item.stats

  return (
    isValidNumber(stats.strength, 1, 20) &&
    isValidNumber(stats.dexterity, 1, 20) &&
    isValidNumber(stats.constitution, 1, 20) &&
    isValidNumber(stats.intelligence, 1, 20) &&
    isValidNumber(stats.wisdom, 1, 20) &&
    isValidNumber(stats.charisma, 1, 20)
  )
}
