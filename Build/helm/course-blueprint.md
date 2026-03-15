# DevOps Dojo — Helm Learning Path Master File

> Note: This version includes inline citations for review in chat. Remove citation brackets before saving the final product file.

## Goal

Design the **Helm** learning path for DevOps Dojo as a separate follow-on course after Kubernetes, using the same guided-learning philosophy, audio narration model, hint system, quiz structure, badges, XP, and responsive lesson shell used across the platform. [cite:43][cite:202]  
This path should be separate because Helm adds another abstraction layer on top of Kubernetes, and keeping it independent reduces course bloat and keeps the core Kubernetes path easier to understand. [cite:202][page:3]  
The Helm course should feel like a guided instructor teaching how Kubernetes applications are packaged, configured, and upgraded through charts and release workflows rather than through raw manifest repetition alone. [page:3]

## Product Direction

Teach Helm only **after** learners understand core Kubernetes concepts, YAML, pods, deployments, services, and `kubectl` inspection. [cite:202]  
Helm describes itself as the **package manager for Kubernetes**, so the learner should arrive already knowing what Kubernetes resources are before learning how Helm packages and manages them. [page:3]  
This course should therefore feel like a packaging-and-release layer on top of the Kubernetes path, not a replacement for understanding Kubernetes itself. [cite:202][page:3]

## Best UI

Use a **VS Code-inspired chart workspace**:
- Left: curriculum rail plus chart file explorer
- Center top: editor for chart files, values, and templates
- Center bottom: integrated terminal for Helm and `kubectl`
- Right: narrated teaching panel explaining release logic, chart structure, values, and upgrade behavior. [web:128][page:3][file:27]

Keep Helm more editor-first than Git and more packaging-focused than Kubernetes.  
The user should feel like they are managing an installable deployment bundle, not just one manifest at a time. [page:3]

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

For Helm specifically, use a **package-and-release** visual personality:
- editor background: `#101726`
- chart panel: `#182233`
- values/config panel tone: `#1D2A3D`
- healthy release state: `#22E67A`
- release/update signal: `#29C7FF`
- warning / failed release: `#FF6B6B`

The effect should feel like:
- DevOps Dojo outside the workspace
- a clean chart-authoring and release-management lab inside it.

## Responsive Rules

The Helm path must remain fully responsive across desktop, tablet, and mobile. [cite:43]  
On desktop:
- left curriculum rail
- center chart editor plus terminal
- right teaching panel

On tablet and mobile:
- collapse curriculum into a drawer
- keep lesson bar sticky
- stack editor above teaching panel
- keep the terminal collapsible but easy to reopen
- preserve audio, hints, progress, and next-step actions. [cite:43]

## Teaching Style

The teaching style must be **textbook-like with narration**, not shorthand. [cite:43]  
Every lesson should answer:
- **What problem does Helm solve?**
- **How is Helm different from raw manifests?**
- **What is a chart?**
- **What happens during install, upgrade, and rollback?**

The right teaching panel should feel like a guided explainer video beside the editor. [cite:43]  
Example analogy style: “If Kubernetes manifests are raw ingredients and individual recipe steps, Helm is the boxed meal kit that packages them together with instructions and adjustable settings.” [cite:43]

## Repeating Operational Rhythm

The Helm path should repeatedly teach this workflow:

1. inspect the chart structure  
2. understand configurable values  
3. review what the chart is meant to deploy  
4. install a release  
5. inspect release status  
6. update values or chart logic  
7. upgrade safely  
8. inspect the result  
9. rollback if needed. [file:27][page:3]

This matters because Helm skill is not only “knowing a command”; it is understanding release lifecycle and reusable packaging. [page:3]

## Lesson Anatomy

Every Helm lesson must follow the same DevOps Dojo structure:

1. Intro concept card. [cite:43]
2. Mental model. [cite:43]
3. Chart or command explanation. [page:3][file:27]
4. Guided demo. [cite:43]
5. Hands-on task. [cite:43]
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
- one packaging-oriented explanation [page:3]
- one terminal-oriented explanation [file:27]
- one real-world DevOps release use case [cite:43]
- one upgrade or rollback warning [file:27]
- one recap that builds confidence. [cite:43]

## Helm Concepts to Teach

Teach these concepts explicitly:
- Helm as the package manager for Kubernetes. [page:3]
- charts as reusable deployment packages. [page:3]
- values as the main learner-facing way to adjust chart behavior.
- templates as the layer that turns chart inputs into Kubernetes resources.
- releases as installed chart instances.
- upgrade and rollback as controlled lifecycle operations. [file:27]

## Commands to Teach

Base the Helm path on the user’s CSV command spine:

- `helm install` [file:27]
- `helm upgrade` [file:27]
- `helm rollback` [file:27]
- `helm repo` [file:27]
- `helm list` [file:27]
- `helm status` [file:27]

Use `kubectl` for inspection alongside Helm when appropriate, but keep Helm as the star of this path. [file:27][cite:202]

## File Structure Curriculum

Teach Helm file structure as a major concept.  
Use a beginner-friendly chart layout and explain what each part contributes.

### Core chart files to teach

Use a chart structure such as:
- chart metadata file
- values file
- template directory
- README
- optional supporting chart assets

The goal is not to overwhelm the learner with every advanced feature at once, but to make the chart feel readable and configurable.

### Structure lessons to reinforce

- chart structure should communicate intent clearly
- values should be understandable to operators, not only chart authors
- reuse matters more than one-off cleverness
- packaging should reduce repetition without hiding core Kubernetes meaning.

---

# Module-by-Module Curriculum

## Module 1 — Why Helm Exists

### Purpose

Teach why teams use Helm after they already know raw Kubernetes manifests. [page:3][cite:202]

### Key teaching points

- Helm is the package manager for Kubernetes. [page:3]
- Helm helps package, organize, and manage Kubernetes application deployments. [page:3]
- Helm should be taught after core Kubernetes, not before. [cite:202]

### Guided task

Show a raw multi-file Kubernetes app deployment and ask what becomes repetitive or hard to manage over time.

### Mini challenge

Ask why Helm is a packaging layer rather than a replacement for understanding Kubernetes.

---

## Module 2 — Chart Mental Model

### Purpose

Teach what a chart is and how to think about it as a reusable deployment package. [page:3]

### Key teaching points

- a chart represents a packaged Kubernetes application definition. [page:3]
- charts help standardize repeatable installs.
- a release is an installed instance of a chart.

### Guided task

Open a simple chart structure and explain which parts feel like metadata, configuration, and generated resource logic.

### Mini challenge

Ask why copying raw manifests between folders is weaker than using a reusable package model.

---

## Module 3 — Reading Chart Structure

### Purpose

Teach learners how to read a chart without getting lost.

### Key teaching points

- chart structure should be explainable at a glance
- values exist to adjust behavior
- templates exist to generate Kubernetes resources from chart logic.

### Guided task

Browse a simple chart in the editor and connect each major part to its purpose.

### Mini challenge

Ask which part the operator is most likely to adjust first in a safe beginner workflow.

---

## Module 4 — Repositories and Finding Charts

### Purpose

Teach chart sources and discovery using repository workflows. [file:27]

### Key teaching points

- `helm repo` is part of how Helm works with chart sources. [file:27]
- operators should understand where packages come from.
- chart source awareness matters for trust and maintainability.

### Guided task

Inspect a repository workflow conceptually and explain the difference between “where charts come from” and “what a release does.”

### Mini challenge

Ask why chart provenance and source awareness matter operationally.

---

## Module 5 — First Install

### Purpose

Teach `helm install` as the first real packaging action. [file:27]

### Key teaching points

- install creates a release from a chart. [file:27]
- installing is more than copying files; it is creating a managed release state.
- inspection after install matters.

### Guided task

Install a simple chart into the learning cluster and inspect the resulting release. [file:27]

### Mini challenge

Ask why install should be followed by inspection rather than blind trust.

---

## Module 6 — Listing and Status

### Purpose

Teach release visibility and awareness. [file:27]

### Key teaching points

- `helm list` shows releases. [file:27]
- `helm status` gives details about a release. [file:27]
- good operators track what is installed before making changes. [cite:43]

### Guided task

List releases and inspect the status of one Python app release.

### Mini challenge

Ask which command is better when the learner wants to know whether a particular release is present versus how it is currently behaving.

---

## Module 7 — Values and Safe Configuration

### Purpose

Teach that Helm packaging is useful because behavior can be adjusted cleanly through values.

### Key teaching points

- values are the main configuration surface for many operator workflows.
- safe configuration depends on readable chart inputs.
- values should not feel like mystery knobs.

### Guided task

Change a simple configuration value for a Python app release and explain what operational behavior it influences.

### Mini challenge

Ask why a chart with confusing values is harder to operate safely.

---

## Module 8 — Upgrades

### Purpose

Teach `helm upgrade` as a controlled change mechanism. [file:27]

### Key teaching points

- `helm upgrade` changes an existing release. [file:27]
- upgrades should be deliberate and observed.
- operators should understand what changed before assuming success.

### Guided task

Upgrade a Python app release with a safe change and inspect the result.

### Mini challenge

Ask why “just run upgrade” is weaker than understanding chart and values changes first.

---

## Module 9 — Rollbacks

### Purpose

Teach `helm rollback` as a recovery tool. [file:27]

### Key teaching points

- rollback helps recover from a bad release state. [file:27]
- recovery confidence is part of good operations.
- rollback is safer when the learner understands what went wrong.

### Guided task

Trigger a controlled bad release state, then recover with rollback. [file:27]

### Mini challenge

Ask why rollback knowledge reduces fear during deployment changes.

---

## Module 10 — Python App Packaging with Helm

### Purpose

Bridge Helm directly to the Python app already used in Docker and Kubernetes. [cite:200][cite:202]

### Key teaching points

- one stable app context reduces unnecessary learner load. [cite:202]
- Helm now becomes the packaging and release layer over a familiar app.
- learners can focus on release behavior instead of relearning the application.

### Guided task

Map the Python app’s deployment needs into a simple Helm chart structure. [cite:200]

### Mini challenge

Ask what becomes easier when the same app is reused across Docker, Kubernetes, and Helm modules.

---

## Module 11 — Chart Readability and Reuse

### Purpose

Teach that reusable packaging should stay understandable.

### Key teaching points

- chart clarity matters for teams
- overcomplicated abstraction increases operational risk
- reusable packaging should still reveal the important Kubernetes intent.

### Guided task

Refactor a messy beginner chart into a cleaner, easier-to-understand layout.

### Mini challenge

Ask why “more clever” is not automatically “more maintainable.”

---

## Module 12 — Capstone: Python App Helm Release Workflow

### Purpose

Bring together chart structure, values, install, status, upgrade, and rollback in one realistic project. [file:27][cite:200][cite:202]

### Capstone strategy

Use the same **Python app** from Docker and Kubernetes so the learner focuses on Helm’s real job: packaging, installing, configuring, upgrading, and recovering releases. [cite:200][cite:202]  
Keep the capstone approachable, not massive, because the main goal is solid release lifecycle understanding rather than exhaustive chart complexity. [cite:202]

### Recommended capstone file structure

Use a clean beginner chart structure with:
- chart metadata
- values file
- template directory
- README
- optional environment notes

### Capstone learner workflow

1. inspect the chart structure  
2. explain what the values are for  
3. install the release with `helm install` [file:27]  
4. inspect releases with `helm list` and `helm status` [file:27]  
5. make one safe configuration change  
6. upgrade with `helm upgrade` [file:27]  
7. inspect the result with Helm and `kubectl`  
8. trigger one controlled failure scenario  
9. recover with `helm rollback`. [file:27]

### Capstone story

Frame the capstone like this:  
“A team already runs a Python application on Kubernetes, but managing raw manifests repeatedly is becoming harder. Your job is to package the deployment cleanly, install it as a release, adjust it through values, perform a safe upgrade, and recover cleanly from a bad change.” [cite:200][page:3][file:27]

### Final badge

Award a **Helm Operator** badge only when the learner demonstrates:
- clear understanding of Helm’s role
- readable chart and values reasoning
- safe install and upgrade behavior
- proper release inspection
- calm rollback-based recovery. [page:3][file:27][cite:43]

# Teaching Panel Requirements

For every Helm lesson, the right teaching panel must include:
- lesson title [cite:43]
- learning objective [cite:43]
- plain-language explanation [cite:43]
- concept summary [page:3]
- analogy [cite:43]
- chart or command explanation [page:3][file:27]
- editor-focused example [web:128]
- terminal-focused example [file:27]
- expected release behavior [file:27]
- common mistakes [cite:43]
- upgrade or rollback warning [file:27]
- DevOps context [cite:43]
- hint button [cite:43]
- multiple-choice hint reveal [cite:43]
- success explanation [cite:43]
- recap card [cite:43]
- quiz. [cite:43]

# Quiz Rules

Keep Helm quizzes consistent with the rest of DevOps Dojo:
- 5 questions per module. [cite:43]
- early modules focus on why Helm exists and what a chart/release means. [page:3]
- middle modules focus on install, list, status, values, and upgrades. [file:27]
- later modules become scenario-based and operational. [cite:43]
- questions should test release judgment, packaging understanding, and recovery choices, not just syntax memorization. [file:27][cite:43]

# Final Standard

The Helm course must feel like a flagship DevOps Dojo follow-on experience: structured, packaging-focused, editor-first, narrated, and operationally useful. [cite:43][page:3]  
It should help learners understand how Kubernetes applications are packaged and managed as releases without overloading the core Kubernetes course with too much abstraction at once. [cite:202][page:3]
