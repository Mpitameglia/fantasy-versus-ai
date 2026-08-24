<script setup lang="ts">
import { ref } from 'vue'
import CharacterGenerator from './components/CharacterGenerator.vue'
import BattleSimulator from './components/BattleSimulator.vue'
import type { Character } from './types/character'

const playerOne = ref<Character | null>(null)
const playerTwo = ref<Character | null>(null)

function setPlayerOne(character: Character) {
  playerOne.value = character
}

function setPlayerTwo(character: Character) {
  playerTwo.value = character
}
</script>

<template>
  <main class="app">
    <!-- Header -->
    <header class="hero">
      <span class="eyebrow">AI FANTASY BATTLES</span>

      <h1>
        Fantasy
        <span>Versus</span>
      </h1>

      <p>
        Create legendary characters.
        <br />
        Let AI decide their fate.
      </p>
    </header>

    <!-- Fighters -->
    <section class="fighters">
      <div class="fighter-panel">
        <div class="fighter-title">
          <span>01</span>
          <h2>Fighter One</h2>
        </div>

        <CharacterGenerator @character-created="setPlayerOne" />
      </div>

      <div class="vs">
        <span>VS</span>
      </div>

      <div class="fighter-panel">
        <div class="fighter-title">
          <span>02</span>
          <h2>Fighter Two</h2>
        </div>

        <CharacterGenerator @character-created="setPlayerTwo" />
      </div>
    </section>

    <!-- Battle -->
    <BattleSimulator
      v-if="playerOne && playerTwo"
      :player-one="playerOne"
      :player-two="playerTwo"
    />
  </main>
</template>

<style>
/* Reset básico */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;

  background: radial-gradient(circle at top, #25203a 0%, #100e18 45%, #09080d 100%);

  color: #eeeaf5;

  font-family:
    Inter,
    system-ui,
    -apple-system,
    sans-serif;
}

/* Layout principal */
.app {
  min-height: 100vh;
  padding: 70px 30px 100px;
}

/* Hero */
.hero {
  text-align: center;
  margin-bottom: 70px;
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 4px;
  opacity: 0.6;
}

.hero h1 {
  margin: 15px 0;
  font-family: Georgia, serif;
  font-size: clamp(55px, 8vw, 100px);
  line-height: 0.9;
}

.hero h1 span {
  display: block;
  font-style: italic;
}

.hero p {
  color: #aaa4b8;
  font-size: 18px;
  line-height: 1.6;
}

/* Fighters */
.fighters {
  position: relative;

  display: grid;
  grid-template-columns: 1fr 1fr;

  gap: 30px;

  width: min(1200px, 100%);
  margin: auto;
}

.fighter-panel {
  padding: 30px;

  background: rgba(255, 255, 255, 0.035);

  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;

  backdrop-filter: blur(10px);
}

.fighter-title {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-bottom: 25px;
}

.fighter-title span {
  font-size: 12px;
  opacity: 0.4;
}

.fighter-title h2 {
  margin: 0;

  font-family: Georgia, serif;
  font-size: 24px;
}

/* VS */
.vs {
  position: absolute;

  left: 50%;
  top: 50%;

  transform: translate(-50%, -50%);

  width: 70px;
  height: 70px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;

  background: #0d0b12;

  border: 1px solid rgba(255, 255, 255, 0.2);

  z-index: 2;
}

.vs span {
  font-family: Georgia, serif;
  font-weight: bold;
  font-size: 18px;
}

/* Mobile */
@media (max-width: 800px) {
  .app {
    padding: 40px 15px;
  }

  .hero {
    margin-bottom: 40px;
  }

  .fighters {
    grid-template-columns: 1fr;
  }

  .vs {
    position: relative;

    left: auto;
    top: auto;

    transform: none;

    margin: -10px auto;
  }
}
</style>
