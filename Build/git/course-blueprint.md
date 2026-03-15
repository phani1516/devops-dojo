# DevOps Dojo — Git Learning Path Master File

> Note: This version includes inline citations for review in chat. Remove citation brackets before saving the final product file. The product direction here keeps Git terminal-first, uses a DevOps monorepo capstone, and adds a GitHub-inspired neutral terminal treatment for familiarity and realism. [cite:96][cite:95][web:102][web:104][web:105][web:117][web:116]

## Goal

Design the **Git** learning path for DevOps Dojo using the same guided-learning philosophy, audio narration model, hint system, lesson progression, quiz style, badges, XP, and responsive shell already established for the Linux, Terraform, and Docker paths. [cite:43]  
The Git path must feel beginner-friendly, textbook-like, and operationally real, teaching not just commands but the mental models and repetitive collaboration habits that DevOps engineers use every day. [cite:43][cite:95]  
This course should feel like a guided instructor sitting beside the learner in a realistic Git workspace, explaining what the concept is, why it matters, and how it appears in actual engineering workflows. [cite:43]

## Product Direction

Make Git a **terminal-first** learning experience because that preserves continuity with the Linux path and keeps learners focused on the real command-line workflow rather than abstracting Git into a purely visual toy interface. [cite:96][cite:43]  
Add a compact visual commit graph directly **under** the terminal so learners can see branches, merges, rebases, and HEAD movement without losing the command-line-first learning experience. [cite:96]  
Center the entire course around a realistic DevOps team workflow using a **single monorepo** that contains services, infrastructure, deployment manifests, and pipeline files, because that creates the strongest bridge between Git fundamentals and later DevOps tools like Terraform, Docker, CI/CD, and Kubernetes. [cite:95][web:102][web:104][web:105]

## Experience Model

The Git experience should feel like the Linux shell evolved into a collaborative engineering workspace. [cite:43]  
The center of the screen remains the terminal simulator, while the right panel behaves like a narrated learning guide and the left side remains the curriculum rail, just like the Linux learning shell. [cite:43]  
Unlike Terraform and Docker, Git should not feel editor-first; it should feel **history-first and workflow-first**, with command feedback, repository state, branch awareness, and commit graph visibility as the dominant learning signals. [cite:96]

## Visual System

Keep the main DevOps Dojo identity:

- Background primary: `#0B1020`
- Background secondary: `#111827`
- Surface: `#162033`
- Surface elevated: `#1B2940`
- Primary neon: `#22E67A`
- Hover glow: `#3CFF95`
- Secondary cyan: `#29C7FF`
- Text primary: `#EAF2FF`
- Text secondary: `#9FB3C8`
- Warning: `#F5B942`
- Error: `#FF6B6B`

For the Git simulator specifically, introduce a subtle **GitHub-inspired gray-neutral layer** inside the terminal and commit-graph region so the workspace feels closer to the environment learners often associate with Git-based development. [web:117][web:116]  
Use neutral grays for terminal chrome, graph lines, dividers, branch chips, muted output, and status surfaces, while reserving neon green for current branch emphasis, success states, active progress, and important actions. [web:117][web:127]

Suggested Git workspace tones:

- Git terminal background: `#0D1117`
- Git terminal surface: `#161B22`
- Git terminal border: `#30363D`
- Git terminal muted text: `#8B949E`
- Git terminal secondary gray: `#6E7681`
- Git terminal bright text: `#C9D1D9`
- Active success green: `#22E67A`

The effect should feel like:
- DevOps Dojo outside the terminal. [cite:43]
- GitHub-inspired neutrality inside the Git simulator. [web:117][web:116]
- Premium, technical, clean, and less visually noisy than Linux while still clearly part of the same product family. [cite:43]

## Responsive Rules

The Git path must be fully responsive across desktop, tablet, and mobile. [cite:43]  
On desktop, use the familiar three-zone shell:

- left curriculum rail
- center terminal-first Git simulator
- right teaching panel

On tablet and mobile:
- collapse the curriculum into a drawer
- keep the lesson bar sticky
- stack the terminal above the teaching panel
- keep the commit graph visible in compact mode under the terminal
- preserve audio, hints, progress, and next-step actions. [cite:43]

## Teaching Style

The teaching style must be **textbook-like with narration**, not cheat-sheet-like. [cite:43]  
Every lesson should answer three questions clearly:
- **What is this?**
- **Why does it matter?**
- **How is it used in real collaboration or DevOps work?**

The right teaching panel should feel like a guided explainer video beside the terminal, but in slide form with narration, transcript, analogies, examples, warnings, and checkpoints. [cite:43]  
Always teach the **mental model before syntax**. [cite:43]  
Example analogy style: “A branch is like a movable bookmark to a line of work, the staging area is like a review tray before filing, and a commit is the sealed record of what you chose to save at that moment.” [cite:43]

## Repeating Operational Rhythm

The Git course must intentionally repeat the workflow that real engineers use until it becomes instinctive:

1. inspect repository state  
2. understand current branch context  
3. make or review file changes  
4. stage intentionally  
5. commit clearly  
6. inspect history  
7. synchronize with remote carefully  
8. integrate changes safely  
9. recover when mistakes happen. [cite:43][cite:95]

This repetition matters because Git skill is not about remembering isolated commands; it is about developing reliable habits under changing repository conditions. [cite:43]

## Lesson Anatomy

Every Git lesson must follow the same structure used in Linux, Terraform, and Docker:

1. Intro concept card. [cite:43]
2. Mental model. [cite:43]
3. Syntax and repository-structure explanation. [cite:43]
4. Guided demo. [cite:43]
5. Hands-on command task. [cite:43]
6. Hint layer. [cite:43]
7. Multiple-choice hint reveal. [cite:43]
8. Check answer. [cite:43]
9. Why it matters. [cite:43]
10. Mini challenge. [cite:43]
11. Recap. [cite:43]
12. 5-question quiz. [cite:43]
13. XP reward. [cite:43]
14. Badge unlock. [cite:43]
15. Next module transition. [cite:43]

## Audio Rules

Every lesson must include audio narration with:
- play
- pause
- playback speed
- transcript toggle
- resume state [cite:43]

The audio must explain:
- the concept in plain English [cite:43]
- one analogy [cite:43]
- one terminal-oriented explanation [cite:96]
- one repository-state explanation [cite:43]
- one real-world DevOps use case [cite:95]
- one common mistake or warning [cite:43]
- one recap that builds confidence. [cite:43]

## Git Mental Model Curriculum

Teach Git around the mental models that reduce beginner confusion:

- repository as a tracked history system, not just a folder. [cite:43]
- working tree as current editable files. [cite:43]
- staging area as a deliberate selection layer before commit. [cite:43]
- commit history as a chain of snapshots. [cite:43]
- branches as movable pointers to commit history. [cite:43]
- remotes as relationships between repositories, not magic cloud storage. [cite:43]
- merge and rebase as different integration strategies. [cite:43]
- reflog and recovery tools as confidence builders after mistakes. [cite:43]

## Repository and File Structure Curriculum

Teach repository structure as a major concept, not a side note.  
Learners should understand both core Git-related files and the types of project files that appear in realistic DevOps repositories. [cite:95]

### Git-specific files and directories to teach

- `.git/` — the hidden repository database and metadata store; teach conceptually, not as a folder beginners casually edit by hand. [cite:43]
- `.gitignore` — the file that tells Git which untracked files should be ignored so local noise does not pollute the repo. [cite:43]
- `README.md` — the human-oriented entry point that explains the repository purpose and workflow. [cite:43]

### Capstone repository structure to teach

The Git capstone should use a **DevOps monorepo** with this structure because it best connects code, infrastructure, deployments, and pipelines in one understandable history. [cite:95][web:102][web:104][web:105]

- `services/frontend`
- `services/orders`
- `services/payments`
- `infra/terraform`
- `deploy/k8s`
- `pipelines/`
- `docs/`

### Structure lessons to reinforce

- different teams often change different folders in the same repository, which creates realistic branch and merge scenarios. [cite:95]
- infrastructure, deployment, and application code often move together in modern DevOps workflows. [cite:95][web:102][web:104]
- learners should read commit intent partly through **which folders changed**, not only through commit messages. [cite:43]
- `.gitignore` should be treated as repository hygiene, not an afterthought. [cite:43]

## Commands to Teach

Build the course around the Git command spine from the user’s CSV, plus modern beginner-friendly usage where appropriate. [file:27]

Required commands:

- `git init`
- `git clone`
- `git config`
- `git status`
- `git add`
- `git commit`
- `git log`
- `git diff`
- `git show`
- `git branch`
- `git checkout`
- `git switch`
- `git restore`
- `git clean`
- `git remote`
- `git fetch`
- `git pull`
- `git push`
- `git merge`
- `git merge-base`
- `git rebase`
- `git reset`
- `git revert`
- `git stash`
- `git stash pop`
- `git worktree`
- `git blame`
- `git cherry-pick`
- `git bisect`
- `git reflog`
- `git rerere`
- `git submodule`
- `git filter-branch`
- `git rev-parse`
- `git cat-file`
- `git hash-object`

Teach `git switch` and `git restore` as clearer modern commands for beginners, while still teaching `git checkout` because learners will encounter it in real repositories and documentation. [cite:43]  
Teach `git filter-branch` carefully as an advanced history-rewrite concept rather than a casual everyday command. [file:27]

---

# Module-by-Module Curriculum

## Module 1 — Version Control Foundations

### Purpose

Teach what version control is, why Git exists, and why teams need a history-aware system instead of shared folders or manual backup copies. [cite:43]

### Key teaching points

- Git tracks history, not just current files. [cite:43]
- a repository is more than a directory; it is a directory plus tracking data and history. [cite:43]
- history enables recovery, collaboration, and review. [cite:43]

### Guided task

Have the learner inspect a plain folder and a Git repository and explain the difference conceptually. [cite:43]

### Mini challenge

Ask which problem Git solves best: file editing, versioned history, or terminal access. [cite:43]

---

## Module 2 — Repository Creation and Setup

### Purpose

Teach how repositories begin and how identity is configured correctly before real work starts. [file:27]

### Key teaching points

- `git init` creates a local repository. [file:27]
- `git clone` copies an existing repository and its history. [file:27]
- `git config` sets identity and environment behavior. [file:27]

### Guided task

Initialize a new repository, configure username and email, and clone a training repository successfully. [file:27]

### Mini challenge

Ask when a learner should use `init` versus `clone`. [file:27]

---

## Module 3 — Working Tree, Staging, and Commits

### Purpose

Teach the beginner-critical Git mental model: working tree, staging area, and commit history. [cite:43][file:27]

### Key teaching points

- modified files are not automatically committed. [cite:43]
- staging is a deliberate selection step. [cite:43]
- commits should represent meaningful snapshots. [cite:43]

### Guided task

Modify multiple files, stage only the correct one, and commit with an intentional message. [cite:43][file:27]

### Mini challenge

Ask why “save all changes immediately” is weaker than reviewing and staging intentionally. [cite:43]

---

## Module 4 — Inspecting History and Change

### Purpose

Teach learners how to inspect what happened, what changed, and when. [file:27]

### Key teaching points

- `git log` reveals history. [file:27]
- `git diff` shows change comparison. [file:27]
- `git show` combines commit identity with detail. [file:27]

### Guided task

Identify which commit introduced a configuration change and explain the difference between viewing history and viewing a patch. [file:27]

### Mini challenge

Ask which command is most useful when the learner wants to inspect the exact content of one commit. [file:27]

---

## Module 5 — Branching and Context Switching

### Purpose

Teach branches as movable pointers and explain why branches let teams work safely in parallel. [cite:43][file:27]

### Key teaching points

- a branch is not a copy of the whole repository in the beginner sense; it is a pointer to a line of commits. [cite:43]
- branch awareness prevents mistakes. [cite:43]
- `git switch` is clearer for branch movement, while `git checkout` remains important in the real world. [file:27][cite:43]

### Guided task

Create a feature branch, switch between branches, and confirm the correct branch before editing. [file:27]

### Mini challenge

Ask why editing on the wrong branch is a process problem, not just a command mistake. [cite:43]

---

## Module 6 — Restoring and Cleaning Local Work

### Purpose

Teach the difference between restoring tracked changes and removing untracked clutter. [file:27]

### Key teaching points

- `git restore` helps recover tracked file state. [file:27]
- `git clean` removes untracked content and can be dangerous when used casually. [file:27]
- tracked and untracked files are not the same kind of Git problem. [cite:43]

### Guided task

Restore the correct version of a file and clean only the intended untracked clutter. [file:27]

### Mini challenge

Ask which is riskier in practice: restoring a tracked file or cleaning untracked files without checking carefully. [file:27][cite:43]

---

## Module 7 — Remotes and Synchronization

### Purpose

Teach remotes as relationships between repositories and show how local and remote history stay in sync. [file:27][cite:43]

### Key teaching points

- `git remote` defines repository relationships. [file:27]
- `git fetch` brings remote knowledge locally without merging. [file:27]
- `git pull` combines synchronization steps and therefore deserves care. [file:27]
- `git push` publishes local commits to a remote repository. [file:27]

### Guided task

Inspect remote configuration, fetch updates, review remote state, and push a completed branch correctly. [file:27]

### Mini challenge

Ask why `fetch` is often safer for understanding incoming change before integrating it. [file:27][cite:43]

---

## Module 8 — Merging Histories

### Purpose

Teach how Git combines divergent histories and why common ancestors matter. [file:27]

### Key teaching points

- `git merge` can produce fast-forward or merge-commit results. [file:27]
- `git merge-base` helps explain the shared ancestor behind integration behavior. [file:27]
- merging is about combining lines of work, not just “bringing code over.” [cite:43]

### Guided task

Merge a completed feature branch into main and interpret the resulting history graph. [file:27]

### Mini challenge

Ask which visual history shape suggests a merge commit was created. [cite:43]

---

## Module 9 — Rebasing with Care

### Purpose

Teach rebase as replaying commits onto a new base and explain both its clarity benefits and its risks. [file:27]

### Key teaching points

- `git rebase` rewrites how a line of commits sits on history. [file:27]
- rebasing can produce a cleaner linear history. [cite:43]
- rebasing shared history carelessly can cause confusion for teams. [cite:43]

### Guided task

Rebase a feature branch onto an updated base branch, resolve a small conflict, and continue correctly. [file:27]

### Mini challenge

Ask when linear history is helpful and when history rewriting becomes risky. [cite:43]

---

## Module 10 — Undoing Safely

### Purpose

Teach safe and unsafe undo paths clearly so learners can choose the correct strategy based on context. [file:27]

### Key teaching points

- `git reset` changes branch pointers and can rewrite local history. [file:27]
- `git revert` creates a new commit that undoes a previous commit while preserving history. [file:27]
- shared-history decisions should favor safer, history-preserving approaches. [cite:43]

### Guided task

Choose the correct undo strategy for a local-only mistake versus an already-pushed mistake. [file:27][cite:43]

### Mini challenge

Ask why “undo” is not one single Git operation. [cite:43]

---

## Module 11 — Stash and Parallel Workspaces

### Purpose

Teach interruption handling and workspace flexibility for real engineering contexts. [file:27]

### Key teaching points

- `git stash` temporarily shelves work. [file:27]
- `git stash pop` restores shelved work. [file:27]
- `git worktree` enables parallel branch checkouts in separate directories. [file:27]

### Guided task

Stash unfinished work, switch context for a hotfix, and resume the original work correctly. [file:27]

### Mini challenge

Ask when a separate worktree is cleaner than repeatedly switching branches in one directory. [file:27]

---

## Module 12 — Ownership and Line-Level History

### Purpose

Teach Git history at the line level and make blame a debugging tool rather than a personal accusation tool. [file:27]

### Key teaching points

- `git blame` shows who changed a line and in which commit. [file:27]
- line-level history is useful for debugging configuration and deployment issues. [cite:95]
- “blame” should be framed as traceability, not blame culture. [cite:43]

### Guided task

Identify who changed a broken pipeline or deployment line and connect that line to commit history. [file:27][cite:95]

### Mini challenge

Ask what extra step should follow blame before judging the change: read the commit, inspect context, or revert immediately. [cite:43]

---

## Module 13 — Moving Changes and Finding Regressions

### Purpose

Teach targeted change movement and systematic debugging. [file:27]

### Key teaching points

- `git cherry-pick` applies a specific commit onto another branch. [file:27]
- `git bisect` helps isolate the commit that introduced a bug through binary search. [file:27]
- these commands are powerful because they reduce the need for guesswork. [cite:43]

### Guided task

Cherry-pick a specific fix and use bisect to find the bad commit in a regression scenario. [file:27]

### Mini challenge

Ask why cherry-picking one fix may be better than merging a whole branch in some situations. [file:27]

---

## Module 14 — Recovery and Repeated Conflict Resolution

### Purpose

Teach learners that mistakes are survivable and that Git contains recovery tools for common disasters. [file:27]

### Key teaching points

- `git reflog` tracks HEAD movements and can help recover “lost” work. [file:27]
- `git rerere` helps reuse previous conflict resolutions. [file:27]
- recovery knowledge increases learner confidence dramatically. [cite:43]

### Guided task

Recover from a bad reset or rebase using reflog and observe rerere helping with repeated conflict cases. [file:27]

### Mini challenge

Ask which tool is more directly useful after accidentally moving HEAD away from valuable work. [file:27]

---

## Module 15 — Submodules, Internals, and Advanced History Concepts

### Purpose

Teach advanced concepts carefully without overwhelming beginners, showing that Git has both human-facing commands and internal object plumbing. [file:27]

### Key teaching points

- `git submodule` tracks another repository inside a parent repository. [file:27]
- `git rev-parse`, `git cat-file`, and `git hash-object` expose internal Git object concepts. [file:27]
- `git filter-branch` introduces advanced history rewrite ideas and should be treated with care. [file:27]

### Guided task

Inspect a commit hash, inspect an object, understand what a submodule records, and discuss the consequences of history rewriting. [file:27]

### Mini challenge

Ask why internal Git knowledge matters even if a learner rarely uses plumbing commands directly. [cite:43]

---

## Module 16 — Capstone DevOps Monorepo Workflow

### Purpose

Bring together repository structure, branching, history inspection, synchronization, conflict handling, and recovery in one realistic DevOps project. [cite:95][web:102][web:104][web:105]  
This capstone should feel like the repeated work of a junior DevOps engineer contributing to a shared platform repository, not a toy coding exercise. [cite:95]

### Capstone strategy

Use a **single DevOps monorepo** containing application services, infrastructure code, deployment manifests, pipeline files, and documentation because that gives learners one coherent Git history while still exposing real-world cross-folder change patterns. [cite:95][web:102][web:104][web:105]

### Recommended capstone repository structure

- `services/frontend`
- `services/orders`
- `services/payments`
- `infra/terraform`
- `deploy/k8s`
- `pipelines/`
- `docs/`

### Capstone learning goals

The learner must:
1. clone and inspect the repository [file:27]  
2. inspect remotes [file:27]  
3. create and switch branches [file:27]  
4. stage and commit meaningful changes [file:27]  
5. inspect history and diffs [file:27]  
6. stash unfinished work when interrupted [file:27]  
7. sync with upstream safely [file:27]  
8. merge or rebase correctly based on context [file:27]  
9. recover from a mistake [file:27]  
10. inspect who changed a deployment or pipeline line [file:27][cite:95]  
11. finish with a clean branch ready for review and merge. [cite:43]

### Capstone story

Frame the capstone as a realistic task:  
“A DevOps team maintains one shared platform repository containing services, infrastructure, deployment manifests, and CI/CD definitions. Your job is to make a safe change, keep your branch clean, integrate upstream updates, inspect related history, recover from one controlled mistake, and prepare the branch for team review.” [cite:95][web:102][web:104]

### Final badge

Award a **Git Operator** badge only when the learner completes the capstone with correct repository awareness, intentional staging, safe synchronization, sound integration choices, and calm recovery from mistakes. [cite:43]

---

# Simulator Requirements

The Git simulator must include:

- terminal prompt
- realistic repository file tree
- current branch indicator
- modified, staged, and committed file states
- command history
- realistic Git output
- validation engine
- context-aware feedback
- compact visual commit graph under the terminal. [cite:96][cite:43]

The simulator should accept reasonable correct variants where appropriate and provide realistic corrective guidance for cases like:
- committing without staging
- detached HEAD confusion
- merge conflicts
- non-fast-forward push errors
- rebasing onto the wrong branch
- cleaning untracked files accidentally
- trying to switch branches with conflicting local changes. [cite:43]

# Commit Graph Requirements

The compact commit graph below the terminal must support:

- branch lines
- commit nodes
- current HEAD marker
- remote-tracking branch markers
- merge points
- rebase movement animation
- hover preview with short SHA and message
- compact mode by default
- expand mode on demand. [cite:96]

The graph must remain visually secondary to the terminal so the command line stays central to the learning experience. [cite:96]

# Teaching Panel Requirements

For every Git lesson, the right teaching panel must include:
- lesson title [cite:43]
- learning objective [cite:43]
- plain-language explanation [cite:43]
- concept summary [cite:43]
- analogy [cite:43]
- syntax or repository-structure explanation [cite:43]
- terminal-focused example [cite:96]
- expected output [cite:43]
- common mistakes [cite:43]
- safety notes where relevant [cite:43]
- DevOps context [cite:95]
- hint button [cite:43]
- multiple-choice hint reveal [cite:43]
- success explanation [cite:43]
- recap card [cite:43]
- quiz. [cite:43]

# Quiz Rules

Keep Git quizzes consistent with Linux, Terraform, and Docker:
- 5 questions per module. [cite:43]
- early modules focus on vocabulary, mental model, and basic commands. [cite:43]
- middle modules focus on history interpretation, branching, restoring, remotes, and integration. [file:27]
- later modules become scenario-based and operational. [cite:43]
- questions should test judgment and workflow decisions, not only memorized syntax. [cite:43]

Recommended late-stage question patterns:
- Which files or folders changed and what does that imply about the work. [cite:95]
- Which undo strategy is safest in this scenario. [file:27]
- Whether merge or rebase is more appropriate and why. [file:27][cite:43]
- Why fetch may be safer before pull in a review-oriented workflow. [file:27]
- How to recover after a bad reset or rebase. [file:27]
- Which branch or remote state clue should be checked before pushing. [cite:43]

# Final Standard

The Git course must feel like a flagship DevOps Dojo experience: structured, terminal-first, narrated, textbook-like, visually polished, and deeply aligned with real collaborative engineering habits. [cite:43][cite:96]  
It should help complete beginners understand both the **shape** of repository history and the **discipline** required to work safely inside a shared DevOps monorepo. [cite:95][web:102][web:104][web:105]
