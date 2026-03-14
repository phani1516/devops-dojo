# DevOps Dojo - Module: Linux CLI
## Lesson 1: The File System & Navigation

### System Setup (Developer Notes)
- **Left Pane Component:** Terminal Emulator (e.g., Xterm.js)
- **Starting Directory:** `/home/student/dojo-workspace`
- **Initial File State:** Empty directory.

---

### Right Pane: The Lesson (Slide Content)

**Title:** Finding Your Footing in the Dojo
**Audio Playback Text:** "Welcome to the DevOps Dojo. Before we build servers or deploy containers, you need to know how to walk the halls. In Linux, your mouse is useless. You navigate using text."

**Textbook Concept:**
The Linux filesystem is a tree. You are always located somewhere inside that tree, known as your "working directory." 

Here are your first three fundamental commands:
1. `pwd` (Print Working Directory): Tells you exactly where you currently are.
2. `ls` (List): Shows you the files and folders inside your current location.
3. `cd` (Change Directory): Moves you to a new folder.

**The Challenge:**
Let's see where we are starting. Type the command to print your current working directory into the terminal on the left, and press Enter.

---

### Hint System (If User Clicks 'Need a Hint?')

**Prompt:** Which command prints the absolute path of your current location?
- [ ] A) `location`
- [ ] B) `dir --current`
- [ ] C) `pwd` *(Correct)*
- [ ] D) `ls -path`

---

### Left Pane: Terminal Validation Logic

**Expected User Input:** `pwd`
**Terminal Output (Simulated):** `/home/student/dojo-workspace`

**Validation Triggers:**
- **On Success:** - Play `success-chime.mp3`.
    - Change right pane slide status from "Pending" to "Passed" (Neon Green accent).
    - Auto-advance to Lesson 1.2 (or reveal a "Next Lesson" button).
- **On Failure (e.g., user types `ls`):** - Terminal outputs standard Linux response (e.g., returning blank if directory is empty).
    - Slide UI briefly flashes amber. 
    - Tooltip appears: "Not quite. Check the lesson for the command that *prints* the directory."
