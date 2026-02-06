 🎮 Simon Says Game

A classic memory sequence game built using Vanilla JavaScript.  
This project demonstrates DOM manipulation, event handling, and game state logic without relying on external frameworks.


 🚀 Features
Dual Input System: Play using Mouse Clicks OR Arrow Keys.
     ⬅️ Left Arrow (Red)
     ⬆️ Up Arrow (Green)
     ⬇️ Down Arrow (Blue)
     ➡️ Right Arrow (Yellow)
Visual Feedback:Button flash animations and dynamic level tracking.
Game Over Handling: visual red-flash cue and automatic score reset.
Responsive Design: Centered UI with flexbox layout.

---

 🛠️ Tech Stack
    HTML5 - Semantic structure.
    CSS3 - Flexbox for layout and animations.
    JavaScript (ES6- Core game logic.

---

🧠 How the Code Works
I built this project to practice state management and asynchronous logic. Here is the breakdown of the core functions:

### 1. State Management
I used two arrays to track the game state:
* `gameSeq`: Stores the randomly generated pattern.
* `userSeq`: Stores the player's current inputs.

2. The Logic Flow
  levelUp(): 
    * Generates a random color using `Math.floor(Math.random() * 4)`.
    * Pushes it to `gameSeq`.
    * Flashes the button to show the user the new step.
  handleColorPress(color): 
    * A centralized function that handles inputs from both **Clicks** and **Keyboard Events**.
    * This ensures the game logic is DRY (Don't Repeat Yourself).
  checkAns(idx): 
    * Compares the latest user input `userSeq[idx]` with the game sequence `gameSeq[idx]`.
    * If correct and the sequence is finished, it triggers the next level after a 1-second delay.
    * If wrong, it triggers the Game Over state and resets the arrays.

---
