// Stats principales del personaje
export interface CharacterStats {
  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
}

// Habilidad especial
export interface CharacterAbility {
  name: string
  description: string
  combatBonus: number
}

// Personaje completo
export interface Character {
  name: string
  source: string
  race: string
  class: string
  description: string
  abilities: CharacterAbility[]
  stats: CharacterStats
}
