<script setup lang="ts">
import { ref } from 'vue'
import { GoogleGenAI } from '@google/genai'
import type { Character } from '../types/character'
import type { BattleResult } from '../types/battle'
import { calculatePower } from '../utils/combat'
import { validateBattleResult } from '../utils/battleValidation'

const props = defineProps<{
  playerOne: Character
  playerTwo: Character
}>()

const battle = ref<BattleResult | null>(null)
const loading = ref(false)
const error = ref('')

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
})

async function simulateBattle() {
  loading.value = true
  error.value = ''
  battle.value = null

  const powerOne = calculatePower(props.playerOne)
  const powerTwo = calculatePower(props.playerTwo)

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',

      contents: `
You are the battle simulation engine for Fantasy Versus.

Simulate a fantasy battle between these two characters.

CHARACTER A:

${JSON.stringify(props.playerOne, null, 2)}

Calculated combat power: ${powerOne}


CHARACTER B:

${JSON.stringify(props.playerTwo, null, 2)}

Calculated combat power: ${powerTwo}


RULES:

1. Consider stats, abilities, combat style and lore.
2. Abilities are important and must influence the battle.
3. Higher combat power does NOT automatically guarantee victory.
4. Do not change the character's stats.
5. Do not give characters new abilities.
6. The battle should contain between 3 and 6 rounds.
7. Determine one clear winner.
8. Damage should be between 1 and 20.
9. Keep each action description short.
10. The final result should explain why the winner won.

Return ONLY JSON matching the requested structure.
`,

      config: {
        responseMimeType: 'application/json',

        responseSchema: {
          type: 'object',

          properties: {
            winner: {
              type: 'string',
            },

            loser: {
              type: 'string',
            },

            winnerReason: {
              type: 'string',
            },

            rounds: {
              type: 'array',

              items: {
                type: 'object',

                properties: {
                  round: {
                    type: 'integer',
                  },

                  attacker: {
                    type: 'string',
                  },

                  action: {
                    type: 'string',
                  },

                  damage: {
                    type: 'integer',
                  },
                },

                required: ['round', 'attacker', 'action', 'damage'],
              },
            },

            finalDescription: {
              type: 'string',
            },
          },

          required: ['winner', 'loser', 'winnerReason', 'rounds', 'finalDescription'],
        },
      },
    })

    const generatedBattle = JSON.parse(response.text ?? '')

    if (!validateBattleResult(generatedBattle)) {
      throw new Error('Invalid battle result from Gemini')
    }

    battle.value = generatedBattle
  } catch (err) {
    console.error(err)
    error.value = 'Could not simulate battle.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="battle">
    <h2>⚔️ Battle</h2>

    <div class="fighters">
      <div>
        <h3>{{ playerOne.name }}</h3>
        <p>
          Power:
          {{ calculatePower(playerOne) }}
        </p>
      </div>

      <strong>VS</strong>

      <div>
        <h3>{{ playerTwo.name }}</h3>
        <p>
          Power:
          {{ calculatePower(playerTwo) }}
        </p>
      </div>
    </div>

    <button @click="simulateBattle" :disabled="loading">
      {{ loading ? 'Simulating...' : '⚔️ Fight!' }}
    </button>

    <p v-if="error" class="error">
      {{ error }}
    </p>

    <!-- Resultado -->
    <article v-if="battle" class="result">
      <h2>🏆 {{ battle.winner }} wins!</h2>

      <p>
        {{ battle.winnerReason }}
      </p>

      <h3>Battle</h3>

      <div v-for="round in battle.rounds" :key="round.round" class="round">
        <strong> Round {{ round.round }} </strong>

        <p>
          <b>{{ round.attacker }}</b>
          {{ round.action }}
        </p>

        <span> Damage: {{ round.damage }} </span>
      </div>

      <h3>Final Result</h3>

      <p>
        {{ battle.finalDescription }}
      </p>
    </article>
  </section>
</template>

<style scoped>
.battle {
  width: min(900px, 95%);
  margin: 50px auto;
  text-align: center;
}

.fighters {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px;
  margin: 30px 0;
}

button {
  padding: 14px 30px;
  font-size: 16px;
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

.result {
  margin-top: 40px;
  text-align: left;
}

.round {
  padding: 15px;
  margin: 10px 0;
  border: 1px solid #444;
  border-radius: 8px;
}

.round span {
  font-size: 14px;
  opacity: 0.7;
}

.error {
  color: red;
}
</style>
