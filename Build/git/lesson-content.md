# DevOps Dojo — Git Lesson Content Master File

> Note: This is **Part 3** of the Git curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Git master blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The Git course is intentionally **terminal-first**, with the commit graph kept visually secondary below the terminal, because the learner should build real CLI confidence while still seeing branch and history movement clearly. [cite:96][cite:43]  
The course should use a realistic **DevOps monorepo** containing services, infra, deployment, and pipeline files so learners practice Git in the same kind of repository they will meet in real DevOps work. [cite:95]

## Global Teaching Rules

Every module should begin with the **mental model before the command syntax**. [cite:43]  
The right-side teaching panel should behave like a narrated explainer in slide form, while the center remains a Linux-style terminal workspace with realistic Git output and a compact graph below it. [cite:96][cite:43]  
The learner should repeatedly inspect repository state, make a deliberate change, stage intentionally, commit clearly, inspect history, sync carefully, and recover calmly from mistakes. [cite:43][file:27]

## Constant Training Repository

Use one consistent DevOps monorepo structure across the course so history interpretation feels real rather than toy-like. [cite:95]

- `services/frontend` [cite:95]
- `services/orders` [cite:95]
- `services/payments` [cite:95]
- `infra/terraform` [cite:95]
- `deploy/k8s` [cite:95]
- `pipelines/` [cite:95]
- `docs/` [cite:95]

---

# Module 1 — Version Control Foundations

## Module goal

Help the learner understand what Git solves before they learn any commands. [cite:43]

### Slide 1 — Why Git exists
**Slide title:** Files change, teams forget. [cite:43]  
**Slide copy:** Git exists to track history, support collaboration, and make changes inspectable and recoverable over time. [cite:43]  
**Narration:** “Git is not just storage. It is a memory system for work.” [cite:43]

### Slide 2 — Repository mental model
**Slide title:** A repository is more than a folder. [cite:43]  
**Slide copy:** A Git repository is a project plus tracking data and history, not just a normal directory of files. [cite:43]  
**Narration:** “That extra history layer is what makes Git powerful.” [cite:43]

### Guided task
Ask the learner to compare a normal folder and a repository and identify which one can track history and collaboration. [cite:43]

### Quiz
1. What problem does Git solve? Versioned history and collaboration. [cite:43]  
2. Is Git only for coding? No, it is for tracked files and history in general. [cite:43]  
3. What is a repository? A tracked project with history. [cite:43]  
4. Why does history matter? It supports recovery, review, and teamwork. [cite:43]  
5. What is the key mental model? Git remembers meaningful change over time. [cite:43]

---

# Module 2 — Init, Clone, and Config

## Module goal

Teach the learner how repositories begin and how identity is configured correctly. [file:27]

### Slide 1 — Starting a repo
**Slide title:** `git init` versus `git clone`. [file:27]  
**Slide copy:** `git init` creates a new repository, while `git clone` copies an existing repository and its history. [file:27]  
**Narration:** “One starts a repo from scratch. The other joins an existing world.” [file:27]

### Slide 2 — Identity
**Slide title:** Git needs to know who you are. [file:27]  
**Slide copy:** `git config` is used to set identity and other Git behavior, including user name and email. [file:27]  
**Narration:** “Commits are records, so authorship matters.” [file:27]

### Guided task
Initialize a small practice repo, then clone the DevOps monorepo, then configure user identity. [file:27][cite:95]

### Quiz
1. What does `git init` do? Creates a new repository. [file:27]  
2. What does `git clone` do? Copies an existing repository and history. [file:27]  
3. Why use `git config` early? To set identity and environment behavior. [file:27]  
4. Which command is right when joining an existing team repo? `git clone`. [file:27]  
5. Which command is right for a brand-new local repo? `git init`. [file:27]

---

# Module 3 — Working Tree, Staging, and Commits

## Module goal

Teach the critical beginner mental model of working tree, staging area, and commits. [cite:43][file:27]

### Slide 1 — Change is not commit
**Slide title:** Editing is only the first step. [cite:43]  
**Slide copy:** Modified files are not committed automatically, because Git separates editing from staging and staging from committing. [cite:43]  
**Narration:** “Git encourages review before recording history.” [cite:43]

### Slide 2 — Staging
**Slide title:** `git add` is a selection step. [file:27]  
**Slide copy:** `git add` stages changes, which means the learner chooses what enters the next commit. [file:27]  
**Narration:** “Staging is a tray, not the permanent archive.” [cite:43]

### Slide 3 — Commit
**Slide title:** `git commit` creates the record. [file:27]  
**Slide copy:** `git commit` stores a new snapshot in history. [file:27]  
**Narration:** “A commit should represent a meaningful unit of work, not random noise.” [cite:43]

### Guided task
Modify two files, stage only one with `git add`, then commit it with a clear message. [file:27]

### Quiz
1. Does editing a file automatically commit it? No. [cite:43]  
2. What does `git add` do? Stages selected changes. [file:27]  
3. What does `git commit` do? Records a new snapshot in history. [file:27]  
4. Why is staging useful? It allows deliberate selection. [cite:43]  
5. What is the best beginner habit? Stage intentionally, then commit clearly. [cite:43]

---

# Module 4 — Inspecting Change and History

## Module goal

Teach learners how to inspect what changed, when it changed, and what one commit contains. [file:27]

### Slide 1 — History view
**Slide title:** `git log` shows the trail. [file:27]  
**Slide copy:** `git log` reveals commit history. [file:27]  
**Narration:** “History is how Git tells the story of the repository.” [cite:43]

### Slide 2 — Change comparison
**Slide title:** `git diff` shows differences. [file:27]  
**Slide copy:** `git diff` compares changes between states. [file:27]  
**Narration:** “Diff answers: what is different here?” [file:27]

### Slide 3 — One commit in detail
**Slide title:** `git show` gives the full snapshot view. [file:27]  
**Slide copy:** `git show` combines commit identity with patch detail. [file:27]  
**Narration:** “This is useful when you need to inspect one specific change deeply.” [file:27]

### Guided task
Use `git log`, `git diff`, and `git show` to identify which commit changed a pipeline or deployment file in the training monorepo. [file:27][cite:95]

### Quiz
1. What command shows history? `git log`. [file:27]  
2. What command shows differences? `git diff`. [file:27]  
3. What command shows one commit and its patch? `git show`. [file:27]  
4. Which is best for one commit’s details? `git show`. [file:27]  
5. What operator habit is reinforced? Inspect before changing. [cite:43]

---

# Module 5 — Branches and Switching Context

## Module goal

Teach branches as movable pointers to commit history, which is the common Git mental model taught in documentation and tutorials. [web:268][web:265][cite:43]

### Slide 1 — What a branch is
**Slide title:** A branch is not a whole copied repo. [web:268][web:265]  
**Slide copy:** Git branches are lightweight references to lines of development rather than separate full repository copies. [web:268][web:265]  
**Narration:** “A branch is more like a movable bookmark than a cloned project.” [cite:43]

### Slide 2 — Switching safely
**Slide title:** Move with awareness. [file:27]  
**Slide copy:** `git branch`, `git switch`, and `git checkout` are used to create or move between branches. [file:27]  
**Narration:** “Branch awareness prevents a lot of beginner mistakes.” [cite:43]

### Guided task
Create a feature branch, switch to it, make a small monorepo change, then confirm the current branch before committing. [file:27][cite:95]

### Quiz
1. What is a branch in Git? A lightweight pointer to a line of commits. [web:268][web:265]  
2. Does branching duplicate the whole repository? Not in the beginner sense. [web:268]  
3. Which command family helps move between branches? `git switch` or `git checkout`. [file:27]  
4. Why does branch awareness matter? It prevents committing on the wrong branch. [cite:43]  
5. What is the mental model? A branch is a movable bookmark to a line of work. [cite:43]

---

# Module 6 — Restore and Clean

## Module goal

Teach the difference between restoring tracked changes and removing untracked clutter. [file:27]

### Slide 1 — Restore
**Slide title:** Bring tracked files back. [file:27]  
**Slide copy:** `git restore` helps reset tracked file content in the working tree. [file:27]  
**Narration:** “Restore is about tracked content you want to undo locally.” [file:27]

### Slide 2 — Clean
**Slide title:** Remove untracked clutter carefully. [file:27]  
**Slide copy:** `git clean` removes untracked files, which makes it more dangerous if used casually. [file:27]  
**Narration:** “Tracked and untracked are different cleanup problems.” [cite:43]

### Guided task
Restore one tracked file and safely inspect what would be removed by a clean-style workflow before deleting untracked clutter. [file:27]

### Quiz
1. What does `git restore` target? Tracked files. [file:27]  
2. What does `git clean` target? Untracked files. [file:27]  
3. Which is usually riskier if used casually? `git clean`. [file:27]  
4. Why are these not the same? One deals with tracked history-aware files and the other with untracked clutter. [cite:43]  
5. What habit matters? Read the situation before undoing. [cite:43]

---

# Module 7 — Remotes, Fetch, Pull, and Push

## Module goal

Teach learners how local and remote history relate. [file:27]

### Slide 1 — Remote relationships
**Slide title:** A remote is another repository relationship. [cite:43][file:27]  
**Slide copy:** `git remote` defines relationships between repositories rather than magical cloud sync. [file:27][cite:43]  
**Narration:** “A remote is still Git history, just somewhere else.” [cite:43]

### Slide 2 — Fetch first
**Slide title:** `git fetch` is safer for understanding. [file:27]  
**Slide copy:** `git fetch` downloads remote information without merging it into the current branch. [file:27]  
**Narration:** “Fetch gives you awareness before integration.” [cite:43]

### Slide 3 — Pull and push
**Slide title:** Sync carefully. [file:27]  
**Slide copy:** `git pull` updates from remote, while `git push` publishes local commits. [file:27]  
**Narration:** “Good operators know what changed before they combine history.” [cite:43]

### Guided task
Inspect remotes, fetch changes, review the branch situation, then push a completed feature branch. [file:27]

### Quiz
1. What does `git fetch` do? Downloads remote information without merging it. [file:27]  
2. What does `git push` do? Publishes local commits to a remote. [file:27]  
3. Why is fetch often safer before pull? It lets you inspect before integrating. [file:27][cite:43]  
4. What does a remote represent? A relationship to another repository. [cite:43][file:27]  
5. What habit matters here? Sync with awareness, not guesswork. [cite:43]

---

# Module 8 — Merge and Rebase

## Module goal

Teach the two main integration strategies and when each creates different history shapes. [file:27]

### Slide 1 — Merge
**Slide title:** Combine histories together. [file:27]  
**Slide copy:** `git merge` combines lines of work and may create a merge commit depending on history shape. [file:27]  
**Narration:** “Merge preserves the branching story more explicitly.” [cite:43]

### Slide 2 — Rebase
**Slide title:** Replay commits on a new base. [file:27]  
**Slide copy:** `git rebase` rewrites how a branch sits on top of history. [file:27]  
**Narration:** “Rebase can make history look cleaner, but it must be used with care.” [cite:43]

### Guided task
Merge one practice branch, then rebase another isolated practice branch onto updated main. [file:27]

### Quiz
1. What does merge do? Combines lines of work. [file:27]  
2. What does rebase do? Replays commits on a new base. [file:27]  
3. Why can rebase be risky? It rewrites history shape. [cite:43][file:27]  
4. When is linear history often helpful? When teams want a cleaner readable history. [cite:43]  
5. What is the main habit here? Choose the integration strategy intentionally. [cite:43]

---

# Module 9 — Reset, Revert, and Recovery

## Module goal

Teach safe and unsafe undo paths clearly. [file:27]

### Slide 1 — Reset
**Slide title:** Move history pointers carefully. [file:27]  
**Slide copy:** `git reset` changes where branch pointers reference history and can rewrite local state. [file:27]  
**Narration:** “Reset is powerful, so context matters.” [cite:43]

### Slide 2 — Revert
**Slide title:** Undo by adding a new commit. [file:27]  
**Slide copy:** `git revert` creates a new commit that reverses the effect of an earlier commit. [file:27]  
**Narration:** “Revert is often safer for shared history because it preserves the record.” [cite:43]

### Slide 3 — Reflog confidence
**Slide title:** Recovery is possible. [file:27]  
**Slide copy:** `git reflog` helps track recent HEAD movements and can support recovery after mistakes. [file:27]  
**Narration:** “Git is safer when you know where to look after a mistake.” [cite:43]

### Guided task
Choose the right undo approach for a local-only bad commit versus an already-pushed bad commit, then inspect reflog in a controlled recovery example. [file:27]

### Quiz
1. What does `git reset` affect? Branch pointers and local history state. [file:27]  
2. What does `git revert` do? Creates a new commit that undoes an earlier one. [file:27]  
3. Which is often safer for shared history? `git revert`. [cite:43][file:27]  
4. What can help recover from pointer mistakes? `git reflog`. [file:27]  
5. What is the main lesson? Undo is contextual in Git. [cite:43]

---

# Module 10 — Capstone DevOps Monorepo Workflow

## Module goal

Bring together repository awareness, branching, staging, history inspection, synchronization, and recovery in one realistic DevOps project. [cite:95][file:27]

## Capstone story

A platform team maintains one shared monorepo containing application services, infrastructure, Kubernetes deploy files, and pipeline definitions. [cite:95]  
The learner must create a safe branch, make a targeted change, inspect related history, sync with upstream, handle one controlled mistake, and prepare the branch for review. [cite:95][file:27]

## Capstone workflow

1. Clone the monorepo. [file:27][cite:95]  
2. Inspect current branch and status. [file:27]  
3. Create a feature branch. [file:27]  
4. Change one application file and one DevOps-adjacent file such as a pipeline or deploy manifest. [cite:95]  
5. Stage intentionally and commit clearly. [cite:43][file:27]  
6. Inspect history with `git log` and `git show`. [file:27]  
7. Fetch remote updates before integration. [file:27]  
8. Merge or rebase based on the lesson scenario. [file:27]  
9. Recover from one deliberate mistake using revert or reflog-based guidance. [file:27]  
10. End with a clean branch ready for team review. [cite:43]

## Final Standard

This Part 3 file should produce a Git course that feels terminal-real, collaboration-focused, and tightly connected to actual DevOps repository workflows. [cite:96][cite:95]  
The learner should leave with both command familiarity and the calmer decision-making habits that real Git work requires. [cite:43]
