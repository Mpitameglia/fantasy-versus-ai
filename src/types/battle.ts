import type { Character } from './character'

export interface BattleRound {
  round: number
  attacker: string
  action: string
  damage: number
}

export interface BattleResult {
  winner: string
  loser: string
  winnerReason: string
  rounds: BattleRound[]
  finalDescription: string
}
