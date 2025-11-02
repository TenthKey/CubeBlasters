---

# 🎮 **CUBE BLASTERS**

*A Classic Arcade-Style Zero-Gravity Shooter*

---

## **1.) INTRODUCTION**

**Cube Blasters** is a 2D space-shooting video game inspired by the Atari arcade classic *Asteroids*.
In this game, the player pilots a ship within an enclosed rectangular playfield and must shoot cubes of varying sizes to clear each level.
As levels progress, the number of cubes increases, and difficulty rises until the player’s ship runs out of shields.

The game is designed for web browsers and runs using HTML5 Canvas technology, maintaining a retro vector-graphics arcade feel.

---

## **2.) GRAPHICS STYLE**

* The game visuals emulate **vector-scan graphics** of classic arcade titles (*Space Wars*, *Asteroids*, *Battlezone*, *Tempest*).
* All lines have a **slight blue tint** on a **solid black background**.
* All letters and numbers are composed of **straight lines**—blocky and angular—evoking early 1980s vector displays.
* Vector lines are antialiased for a clean modern look while retaining retro styling.

---

## **3.) PLAYING AREA**

* The playing area is a **horizontally aligned rectangle** with a **1.33:1 aspect ratio**.
* All active game elements (ship, cubes, bullets, etc.) remain inside this rectangle for the duration of play.
* Objects bounce elastically off the walls at reflection angles equal to their angle of incidence.

---

## **4.) PLAYER’S SHIP**

The player’s ship consists of two connected geometric shapes:

1. An **isosceles triangle**, where the base is half the length of the two equal sides.
2. A **thin trapezoid**, whose long side matches the triangle's side length.
   The triangle's base rests centered along the trapezoid's top long edge.
   The overall shape points upward by default when the game begins.

---

## **5.) SHIP MOVEMENT**

* The ship rotates left or right at a **constant rate of one full rotation every two seconds**.
* **Forward thrust** (Down Arrow) accelerates the ship in the facing direction.
* **Reverse thrust** (Up Arrow) decelerates or propels the ship backward.
* When thrust is released, the ship continues at its current speed until a collision.
* Collisions with walls and objects are **perfectly elastic**, preserving velocity magnitude.
* The environment simulates **zero gravity**—no friction or drag.

---

## **6.) SHIP FIRING**

* The player fires bullets from the tip of the ship’s triangle using the **Shift** key.
* A maximum of **five bullets** may be active at once.
* Bullets travel straight ahead and disappear when:

  * They hit any object, or
  * They reach the edge of the playfield.

---

## **7.) PLAYER CONTROLS**

| Key         | Function                        |
| ----------- | ------------------------------- |
| Left Arrow  | Rotate counterclockwise         |
| Right Arrow | Rotate clockwise                |
| Down Arrow  | Forward thrust                  |
| Up Arrow    | Reverse thrust                  |
| Shift       | Fire bullet                     |
| **P**       | Pause / Resume game             |
| **Q**       | Quit (with confirmation prompt) |

---

## **8.) SHIP ANIMATION**

* When thrusting forward, **two small blinking lines** appear below the wide corners of the trapezoid.
* When reversing, the lines appear above the same corners.
* These lines blink intermittently while thrust is active.
* Aside from this, the ship remains a static geometric outline.

---

## **9.) ENEMY OBJECTS**

### **CUBES**

Cubes are the primary enemy objects in the game.

**Types:**

* **Large Cubes:** 4× the size of the ship; move slowly.
* **Medium Cubes:** Half the size of large cubes; move 30% faster.
* **Small Cubes:** Half the size of medium cubes; move 30% faster again.

**Behavior:**

* Cubes float freely, bouncing elastically off walls and objects.
* When struck by a bullet:

  * **Large Cube →** splits into **two Medium Cubes**, veering off at ±90° from bullet angle.
  * **Medium Cube →** splits into **two Small Cubes**, veering off at ±90° from bullet angle.
  * **Small Cube →** destroyed and removed from the playfield.
* Cubes rotate visually on an axis between opposite corners (purely cosmetic).

---

### **ELECTROBALLS**

* Circular enemies with small lightning bolts orbiting around them.
* Move horizontally through the play area at **medium cube speed**.
* Fire bullets in random directions every **2 seconds**.
* Electroball bullets behave identically to player bullets, affecting both cubes and the ship.
* When hit by a player bullet, the Electroball disappears.

**Spawn Rules:**

* First appears **20 seconds** into gameplay.
* New Electroballs appear every **30 seconds** after that.
* Only one Electroball may exist at a time.
* If one exists when the next is due, spawn occurs **15 seconds** after the current Electroball is destroyed.

---

### **SHIELD BOOSTERS**

* Spinning triangular power-ups that fall vertically from the top of the play area.
* Upon collision with the ship, they grant a random shield boost:

  * +10%, +20%, or +30%.
* The total shield value cannot exceed 100%.
* Spawn Rules:

  * First appears after **60 seconds** of gameplay.
  * New boosters appear every **90 seconds** afterward.
  * If the player begins a level at full shields (100%), no booster spawns that level.

---

## **10.) GAME MECHANICS**

### **a.) HOME SCREEN**

* Title: **“CUBE BLASTERS”** (centered, top half).
* Menu Options (centered, bottom half):

  * `PRESS ‘H’ FOR HIGH SCORES`
  * `PRESS ‘I’ FOR GAME INSTRUCTIONS`
  * `PRESS SPACE BAR TO PLAY`

**Key Actions:**

* **H** → Show High Score Tables
* **I** → Show Instructions
* **Space** → Begin gameplay

---

### **b.) GAME START**

* Displays **“READY…”** for 2 seconds, then **“GO!”** for 1 second.
* Player ship spawns at the center, pointing upward.
* Level 1 begins with **4 large cubes**, one in each corner, moving outward at 40° from the walls.
* SCORE, LEVEL, and SHIELD indicators appear above the playfield.

---

### **c.) COLLISION DETECTION**

* All collisions require overlapping pixels (exact contact).
* Thruster animation lines are **non-collidable**.
* Elastic physics applied to all collisions (ship, cubes, Electroballs, walls).
* Cube splitting follows ±90° rule based on bullet trajectory.
* Objects cannot pass through one another.

---

### **d.) SCORING**

| Action              | Points |
| ------------------- | ------ |
| Destroy Large Cube  | +20    |
| Destroy Medium Cube | +50    |
| Destroy Small Cube  | +100   |
| Destroy Electroball | +200   |

* No points are awarded for Electroball bullets hitting cubes.
* Bonus: Upon level completion, player earns **LEVEL × 1000** points immediately.

---

### **e.) SHIELD PENALTIES AND BONUSES**

| Event                        | Shield Change                |
| ---------------------------- | ---------------------------- |
| Ship hits Cube               | -10%                         |
| Ship hit by Bullet           | -15%                         |
| Ship hits Electroball        | -20%                         |
| Ship hits Wall               | 0%                           |
| Ship collects Shield Booster | +10%, +20%, or +30% (random) |

Shield values are clamped between **0% and 100%**.
At 0%, the game ends (Game Over).

---

### **f.) LEVEL COMPLETION**

* Level ends when all Cubes and Electroballs are removed.
* “LEVEL COMPLETE” and “BONUS: (LEVEL × 1000)” appear centered.
* After 3 seconds:

  * Level increments.
  * New cubes spawn according to next-level logic.
  * Player’s shield value carries over unchanged.

---

### **g.) NEXT LEVEL START**

* Starting cubes per level = `((LEVEL - 1) × 2 + 4)`.
* First four cubes appear in screen corners.
* Additional cubes are placed horizontally, vertically, or diagonally across from the originals per defined pattern.
* Cube speed remains constant across all levels.

---

### **h.) END OF GAME**

* When the ship’s shield reaches or drops below 0%, it explodes and the game ends.
* “GAME OVER” text appears centered for 5 seconds.
* If the player’s score qualifies for the high score list, they proceed to the name-entry screen.
* Otherwise, the High Score Table is displayed automatically.

---

## **11.) PAUSE AND QUIT**

### **PAUSE**

* Pressing **P** during gameplay immediately freezes all in-game motion, physics, and timers.
* The word **“PAUSED”** appears, center-justified, on the screen.
* Pressing **P** again removes the text and resumes gameplay from the exact frozen state.
* During pause, no input except **Q** is recognized.

---

### **QUIT**

* Pressing **Q** during gameplay freezes the game and displays the prompt:
  **“ARE YOU SURE YOU WANT TO QUIT? (Y/N)”**
* If the player presses **Y**:

  * The game ends immediately.
  * The High Score flow (entry screen if qualified, otherwise High Score Table) appears.
* If the player presses **N**:

  * The prompt disappears.
  * The game resumes from the frozen state.
* If **Q** is pressed while paused, the “PAUSED” text is replaced by the quit prompt.
  The game remains frozen until Y or N is pressed.

| Key | Action       | Result                     |
| --- | ------------ | -------------------------- |
| P   | Toggle pause | Freeze/resume game         |
| Q   | Prompt quit  | Display confirmation       |
| Y   | Confirm quit | End game → High Score flow |
| N   | Cancel quit  | Resume gameplay            |

---

## **12.) HIGH SCORE TABLES**

* Two tables: **Weekly** and **All-Time**.
* Each table lists top 10 scores with 3-character player initials.
* Weekly table automatically resets every **Monday at 3:00 AM Eastern Time**.
* All-Time table resets manually only.
* Scores are stored on the **web server** for persistence.

**Display Layout:**

* Left column: “WEEKLY HIGH SCORES” (10 entries).
* Right column: “ALL-TIME HIGH SCORES” (10 entries).
* Both columns ranked descending by score.
* Below the tables: “PRESS SPACE TO RETURN TO THE HOME SCREEN”.

---

### **HIGH SCORE ENTRY**

When a player qualifies for a high score:

* Display:

  ```
  GREAT JOB!
  YOU MADE THE HIGH SCORE TABLE!
  ENTER YOUR INITIALS BELOW. PRESS RETURN WHEN FINISHED:
  ```
* Accept exactly **3 alphabetic characters**.
* Pressing **Return** submits the score and initials.
* Updated High Score Tables are displayed immediately after submission.

---

## **13.) RESPONSIVE DESIGN AND PERFORMANCE**

* Game canvas dynamically resizes to fit browser window while maintaining **1.33:1** ratio.
* All elements scale proportionally with the window size.
* Supports variable frame rates via time-based delta updates.
* Target performance: **Smooth 60 FPS** on modern desktop browsers.
* Fully functional across Chrome, Firefox, Edge, and Safari.

---

## **14.) AUDIO**

* All sound effects emulate classic vector arcade tones.
* Sounds include:

  * Ship thrust hum
  * Bullet fire
  * Cube hit and split
  * Electroball shot
  * Shield pickup
  * Ship explosion
* Optional mute/volume toggle on the title screen.

---

## **15.) TECHNICAL ARCHITECTURE SUMMARY**

**Language:** TypeScript
**Framework:** Phaser 3 + Matter.js
**Rendering:** HTML5 Canvas / WebGL fallback
**Backend:** Node.js + Express + SQLite or PostgreSQL
**Persistence:** Server-stored scores
**Deployment:** Static front-end + lightweight API backend
**Hosting:** Netlify/Vercel (frontend) + Render/Heroku/AWS (backend)

---

## **16.) DATA PERSISTENCE AND SERVER API**

**Endpoints:**

* `GET /api/highscores?table=weekly|alltime` — Retrieve table
* `POST /api/highscores` — Submit new score
* `GET /api/highscores/qualify?score=<n>` — Check qualification

**Server Tasks:**

* Maintain high score tables
* Reset weekly table automatically every Monday 3:00 AM ET
* Sanitize and validate all incoming requests

---

## **17.) TESTING AND QUALITY ASSURANCE CHECKLIST**

* [ ] Ship rotates and moves accurately at variable frame rates
* [ ] Bullets capped at 5 active simultaneously
* [ ] Cube splitting follows ±90° logic precisely
* [ ] Elastic collisions conserve velocity magnitude
* [ ] Electroball and Shield Booster spawn timing correct
* [ ] Pause and Quit features function correctly in all contexts
* [ ] High Score system posts and retrieves correctly
* [ ] Weekly reset confirmed server-side
* [ ] Audio plays reliably; mute toggle works
* [ ] Gameplay remains smooth at 60 FPS

---

## **18.) END OF SPECIFICATION**

This specification defines all gameplay, UI, input, physics, scoring, and persistence behavior for **Cube Blasters**, including the integrated **Pause and Quit** system.
It serves as the authoritative design reference for the full implementation of the web-based game.

---

