# HandBattle - Rock Paper Scissors Game

HandBattle is a premium, modern implementation of the classic Rock, Paper, Scissors game built with ReactJS. It features a sleek glassmorphism UI, engaging animations, and manages state using React Class Components.

## Features

- **Class Components:** Game logic and state are built using React Class Components.
- **Animations:** Engaging hand-shaking animations delay the outcome for suspense!
- **State Management:** Tracks player vs computer scores, game status, and current selections.
- **Modern UI:** Vibrant, dark-themed styling with gradients, blurs, and premium typography.

## Tech Stack

- React (Class Components)
- Vite
- Vanilla CSS (Glassmorphism + Keyframes)

## How to Play

1. Clone the repository or download the source code.
2. Ensure you have Node.js installed.
3. Install dependencies by running:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the provided local URL (usually `http://localhost:5173`).
6. Click on Rock ✊, Paper ✋, or Scissors ✌️ to play against the computer. First to get a high score wins (in your heart)!

## Game Logic (React JSX)

The application resolves choices using standard Rock, Paper, Scissors logic:
- ✊ beats ✌️
- ✌️ beats ✋
- ✋ beats ✊

Result updates and scoring are rendered efficiently via JSX condition evaluation based on component state.
