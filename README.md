Fantasy Versus ⚔️

Fantasy Versus is a Vue-based fantasy battle game powered by Google Gemini AI.

Users can enter any character name, such as Aragorn, Jon Snow, or an original character. Gemini analyzes the character and generates structured RPG data including stats, abilities, race, class, and combat bonuses.

Two generated characters can then face each other in an AI-simulated battle. Gemini considers their stats, abilities, combat style, and lore to determine the winner and generate the battle rounds.

Main concepts
Vue 3 + TypeScript
Composition API
Google Gemini AI
Structured JSON responses
AI-generated characters and abilities
AI-powered battle simulation
TypeScript validation of AI responses
Component-based architecture
Architecture
User Input
↓
Gemini AI
↓
Character JSON
↓
Validation
↓
Character
↓
Character A ── VS ── Character B
↓
Gemini AI
↓
Battle Result
↓
Vue UI

The main goal of the project is to explore how to integrate LLMs into a real application, using AI for interpretation and simulation while keeping application rules and validation under our control.
