import type { BattleResult, BattleRound } from '../types/battle'

// Valida una ronda
function isValidRound(round: unknown): round is BattleRound {
  if (!round || typeof round !== 'object') {
    return false
  }

  const item = round as BattleRound

  return (
    Number.isInteger(item.round) &&
    item.round > 0 &&
    typeof item.attacker === 'string' &&
    typeof item.action === 'string' &&
    Number.isInteger(item.damage) &&
    item.damage >= 1 &&
    item.damage <= 20
  )
}

// Valida el resultado completo
export function validateBattleResult(result: unknown): result is BattleResult {
  if (!result || typeof result !== 'object') {
    return false
  }

  const battle = result as BattleResult

  return (
    typeof battle.winner === 'string' &&
    typeof battle.loser === 'string' &&
    typeof battle.winnerReason === 'string' &&
    typeof battle.finalDescription === 'string' &&
    Array.isArray(battle.rounds) &&
    battle.rounds.length >= 3 &&
    battle.rounds.length <= 6 &&
    battle.rounds.every(isValidRound)
  )
}
