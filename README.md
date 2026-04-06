# Hand Betting Game

A web-based **Hand Betting Game using Mahjong tiles**, built as part of a technical assessment. The game focuses on dynamic state management, scalable architecture, and a polished user experience.

---

##  Features

### Landing Page

* Start a **New Game**
* View **Top 5 Leaderboard Scores**

---

###  Game Mechanics

#### Tile System

* **Number Tiles** → Value = Face value
* **Dragons & Winds** → Base value = 5

#### Dynamic Scaling

* Winning hand → Tile value **+1**
* Losing hand → Tile value **-1**
* Changes are **tile-specific and persistent**

---

### Deck Management

* Shows:

  * Draw Pile count
  * Discard Pile count
* When draw pile is empty:

  * New deck is added
  * Combined with discard pile
  * Shuffled into new draw pile

---

###  Game Over Conditions

* Any tile reaches value **0 or 10**
* Draw pile resets **3 times**

---

### Gameplay

* Bet options:

  * **Bet Higher**
  * **Bet Lower**
* Displays:

  * Current hand value
  * Mahjong tiles (visual UI)
* Includes:

  * **History view** (previous hands)
  * **Exit button**

---

### End Game

* Final score screen displayed after game ends

---

## Tech Stack

* React (with TypeScript)
* Tailwind CSS
* State Management (Context / Hooks / Reducers)
* Modular Architecture

---

## Installation & Setup

```bash
# Clone repo
git clone https://github.com/azhar-khan3/hand-betting-game.git

# Go to project folder
cd hand-betting-game

# Install dependencies
npm install

# Run project
npm run dev
```

---

##  Project Structure (Example)

```
src/
 ├── components/
 ├── pages/
 ├── hooks/
 ├── context/
 ├── utils/
 ├── types/
 └── App.tsx
```

---

## Scalability Approach

This project is designed to be **feature-ready**:

* Separation of concerns (UI, logic, state)
* Reusable components
* Centralized game logic
* Easy to extend:

  * Add new tile types
  * Add multiplayer
  * Add AI betting system

---

## UI & UX Focus

* Clean and modern UI
* Smooth transitions
* Interactive gameplay experience
* Responsive design

---

##  Submission Notes

* Built within the given timeline
* Focus on scalability and clean code
* Ready for extension during interview

---

## Author

Azhar Khan
GitHub: https://github.com/azhar-khan3
