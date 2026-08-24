import type { CharacterStats } from '../types/character' // Genera un stat entre 8 y 18 function
randomStat() { return Math.floor(Math.random() * 11) + 8 } // Calcula el modificador D&D export
function getModifier(stat: number) { return Math.floor((stat - 10) / 2) } // Genera todos los stats
del personaje export function generateStats(): CharacterStats { const strength = randomStat() const
dexterity = randomStat() const constitution = randomStat() const intelligence = randomStat() const
wisdom = randomStat() const charisma = randomStat() return { strength, dexterity, constitution,
intelligence, wisdom, charisma, // HP base + Constitución hp: 20 + getModifier(constitution) * 2, //
AC base + Destreza armorClass: 10 + getModifier(dexterity), // Ataque basado en Fuerza attackBonus:
getModifier(strength), } }
