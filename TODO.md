---

# ✅ **CUBE BLASTERS — Full Implementation TODO Checklist**

---

## **Phase 1: Project Setup & Core Framework (Easy)**

### **1. Set up project environment**

* [x] Initialize project with **TypeScript**, **Phaser 3**, and **Matter.js** using **Vite** or **Webpack**.
* [x] Create base folder structure (`/src/scenes`, `/src/entities`, `/src/ui`, `/src/net`, `/assets`).
* [x] Configure HTML page with black background and responsive canvas.
* [x] Set up Phaser configuration (zero gravity, 1.33:1 playfield ratio).

**Acceptance Criteria:**

* Running the dev server opens a black window titled *Cube Blasters*.
* No console errors.
* Canvas scales correctly to fit window while maintaining 1.33:1 ratio.

---

### **2. Implement Title Scene**

* [x] Display "CUBE BLASTERS" in vector-style text, centered on screen.
* [x] Show menu options:

  * PRESS 'H' FOR HIGH SCORES
  * PRESS 'I' FOR GAME INSTRUCTIONS
  * PRESS SPACE BAR TO PLAY
* [x] Handle keypresses for H, I, and Space.

**Acceptance Criteria:**

* Title and menu text display correctly.
* Space begins gameplay; H and I switch to correct screens.
* All text matches vector-scan aesthetic.

---

### **3. Implement Instruction Scene**

* [x] Display key bindings and gameplay instructions.
* [x] Pressing Space returns to the Home Screen.

**Acceptance Criteria:**

* Controls visible and legible.
* Pressing Space returns to Title Scene cleanly.

---

### **4. Implement HUD Layout**

* [x] Display text placeholders:

  * SCORE: 0
  * LEVEL: 1
  * SHIELD: 100%
* [x] Position top-left (score), top-center (level), top-right (shield).

**Acceptance Criteria:**

* HUD displays above play area and resizes correctly.
* Text updates dynamically with gameplay variables.

---

### **5. Implement Basic Player Ship Rendering**

* [x] Draw ship (triangle + trapezoid) using vector lines with blue tint.
* [x] Ensure geometric proportions match spec (triangle base = ½ side length).

**Acceptance Criteria:**

* Ship appears centered, correctly shaped, and scaled.
* Vector lines antialiased and consistent color.

---

### **6. Implement Ship Rotation and Movement**

* [x] Left/Right rotate ship at 1 rotation per 2 seconds (π rad/s).
* [x] Down = forward thrust, Up = reverse thrust.
* [x] Ship continues moving after thrust release.
* [x] Implement velocity-based motion (no friction).

**Acceptance Criteria:**

* Ship rotates and accelerates smoothly.
* Continues drifting after thrust stops.
* Motion consistent regardless of frame rate.

---

### **7. Implement Wall Collisions**

* [x] Add rectangular playfield boundaries.
* [x] Implement elastic bounce (angle of incidence = angle of reflection).
* [x] Prevent ship from exiting play area.

**Acceptance Criteria:**

* Ship bounces cleanly off edges.
* No clipping or energy loss on impact.

---

### **8. Add Ship Thrust Animation**

* [x] Draw small blinking lines below (forward) or above (reverse) ship corners.
* [x] Animation triggers only when thrust is active.

**Acceptance Criteria:**

* Thrust animation visible and blinks smoothly.
* Appears in correct position relative to ship.

---

### **9. Implement Bullet Firing System**

* [x] Fire bullet with **Shift** key.
* [x] Limit to 5 active bullets.
* [x] Bullets move straight, disappear on wall hit or when leaving playfield.

**Acceptance Criteria:**

* Ship fires in facing direction.
* Max 5 bullets enforced.
* Bullets vanish properly after collisions or leaving area.

---

## **Phase 2: Pause and Quit Mechanics (Early-Intermediate)**

### **10. Implement Pause Functionality**

* [x] Press **P** to freeze game state (all movement, physics, timers).
* [x] Display centered "PAUSED" text.
* [x] Press **P** again to remove text and resume.

**Acceptance Criteria:**

* Pressing P halts all motion instantly.
* "PAUSED" text appears and disappears correctly.
* Game resumes seamlessly from same positions/velocities.

---

### **11. Implement Quit Confirmation**

* [x] Press **Q** to freeze game and display **"ARE YOU SURE YOU WANT TO QUIT? (Y/N)"**.
* [x] Press **Y** → end game, proceed to High Score flow.
* [x] Press **N** → cancel prompt, resume game.
* [x] If **Q** pressed while paused, replace "PAUSED" text with quit prompt (game remains frozen).

**Acceptance Criteria:**

* Q key displays quit prompt and freezes gameplay.
* Y correctly ends game and transitions to High Score scene.
* N resumes from frozen state.
* Works correctly when activated during pause.

---

### **12. Integrate Pause & Quit into Game State**

* [x] Add global flags `isPaused`, `isConfirmingQuit`.
* [x] Update all game systems (input, movement, collisions) to respect these states.
* [x] Ensure overlays always render on top of all other elements.

**Acceptance Criteria:**

* Game ignores input when paused or quitting (except valid resume/confirm keys).
* No object updates occur during frozen states.
* Overlay rendering priority confirmed.

---

## **Phase 3: Enemy Entities and Interactions (Intermediate)**

### **13. Implement Cube Entities**

* [ ] Create Cube class with size variants (large, medium, small).
* [ ] Assign movement speeds and visual spin.
* [ ] Implement constant velocity, elastic bounces.

**Acceptance Criteria:**

* Cubes spawn correctly and move independently.
* Bouncing off walls and other cubes is perfectly elastic.
* Visual spin purely cosmetic.

---

### **14. Implement Cube Splitting Logic**

* [ ] Large cube → two Medium cubes at ±90° from impact angle.
* [ ] Medium cube → two Small cubes at ±90°.
* [ ] Small cube → removed entirely.
* [ ] Maintain speed ratios between cube sizes.

**Acceptance Criteria:**

* Splitting produces correct number, size, and trajectories.
* Spawned cubes move instantly at proper speed and angle.
* No duplicate collisions or missed removals.

---

### **15. Implement Electroball Entity**

* [ ] Moves horizontally at medium cube speed.
* [ ] Fires bullets randomly every 2 seconds.
* [ ] Only one active Electroball at a time.
* [ ] Electroball bullets damage cubes and ship.

**Acceptance Criteria:**

* Electroball spawns at correct intervals (20s first, 30s recurring).
* Fires bullets correctly and interacts with cubes/ship.
* Reappears after delay if destroyed.

---

### **16. Implement Shield Booster Entity**

* [ ] Falling triangular object from top of playfield.
* [ ] Adds random +10/20/30% shield to player when collected.
* [ ] Obeys spawn timing (60s first, 90s after).
* [ ] Does not spawn if shield = 100% at level start.

**Acceptance Criteria:**

* Shield boosters spawn visibly and rotate.
* Player collision increases shield value (capped at 100%).
* Removed upon collection or off-screen.

---

## **Phase 4: Level Progression and Scoring (Advanced)**

### **17. Implement Level Management**

* [ ] Initialize LEVEL variable and increment on completion.
* [ ] Spawn cubes per level formula: ((LEVEL - 1) * 2 + 4).
* [ ] Apply correct corner/placement pattern for cube spawning.
* [ ] Retain player shield value between levels.

**Acceptance Criteria:**

* Next level begins automatically after all cubes cleared.
* Cube count and placement follow design formula.
* “LEVEL COMPLETE” text and bonus appear before transition.

---

### **18. Implement Scoring and Shield Logic**

* [ ] Update score per hit type (20/50/100/200).
* [ ] Apply shield penalties per collision type.
* [ ] Add level bonus (LEVEL * 1000).
* [ ] Display live HUD updates.

**Acceptance Criteria:**

* SCORE, SHIELD, and LEVEL values reflect live data.
* Shield changes consistent with collision events.
* Bonus applied immediately after level completion.

---

### **19. Implement Game Over Sequence**

* [ ] When SHIELD ≤ 0%, trigger explosion and freeze gameplay.
* [ ] Display “GAME OVER” centered for 5 seconds.
* [ ] Transition to high score flow automatically.

**Acceptance Criteria:**

* Game over triggers reliably at 0% shield.
* Animation and text visible.
* Transition to High Score Entry screen if qualified.

---

## **Phase 5: High Score System and Backend Integration (Expert)**

### **20. Implement High Score Entry Screen**

* [ ] Display congratulatory message and input prompt.
* [ ] Accept exactly 3 uppercase letters.
* [ ] Pressing Return submits to backend API.

**Acceptance Criteria:**

* Input limited to 3 letters.
* Submission stores score and returns updated list.
* Validation errors handled gracefully.

---

### **21. Implement High Score Tables Screen**

* [ ] Two columns: Weekly and All-Time, 10 entries each.
* [ ] Fetch scores via `GET /api/highscores`.
* [ ] Press Space to return to Home Screen.

**Acceptance Criteria:**

* Tables display correctly and ordered by score.
* Weekly table resets on Mondays 3:00 AM ET.
* Navigation back to Title Scene functions correctly.

---

### **22. Build Backend High Score API**

* [ ] Node.js + Express + SQLite or PostgreSQL.
* [ ] Endpoints:

  * `GET /api/highscores`
  * `POST /api/highscores`
  * `GET /api/highscores/qualify`
* [ ] Implement weekly reset cron job (Monday 3:00 AM ET).

**Acceptance Criteria:**

* API responds correctly to GET/POST.
* Weekly reset confirmed.
* Handles concurrent submissions without errors.

---

## **Phase 6: Visuals, Audio, and Optimization (Hardest)**

### **23. Implement Vector Font Renderer**

* [ ] Draw letters and numbers using straight-line vectors.
* [ ] Use for all text (HUD, menus, overlays).

**Acceptance Criteria:**

* Text appears in consistent vector style.
* Readable and scales properly on resize.

---

### **24. Add Classic Audio Effects**

* [ ] Add SFX for firing, thrust, cube split, Electroball shot, shield pickup, and explosion.
* [ ] Include mute/volume toggle on Title Screen.

**Acceptance Criteria:**

* All SFX audible and match event triggers.
* Mute toggle functional and persistent.

---

### **25. Implement Responsive Scaling**

* [ ] Maintain 1.33:1 aspect ratio across all resolutions.
* [ ] Scale all objects, HUD, and fonts proportionally.

**Acceptance Criteria:**

* Game displays consistently on multiple screen sizes.
* No distortion or overlap on resize.

---

### **26. Optimize Physics and Performance**

* [ ] Tune Matter.js for elastic collisions and stable cube speed.
* [ ] Verify velocity preservation after multiple bounces.
* [ ] Target stable 60 FPS rendering.

**Acceptance Criteria:**

* Cubes and ship maintain constant speed post-collision.
* Smooth gameplay across browsers.
* Frame rate stable on typical desktop hardware.

---

### **27. Final Testing and Deployment**

* [ ] Run full QA test of all phases.
* [ ] Bundle assets and build for production.
* [ ] Deploy frontend and backend to hosting provider.
* [ ] Verify end-to-end functionality (pause, quit, scores, gameplay).

**Acceptance Criteria:**

* All systems functional.
* No console errors.
* Game accessible from public URL.
* High scores persist correctly.

---

✅ **End of Cube Blasters Implementation Checklist**

This TODO plan provides a **clear, incremental roadmap** for development — moving from setup and movement mechanics, through Pause/Quit integration, into enemy logic, level progression, backend scoring, and polish.
