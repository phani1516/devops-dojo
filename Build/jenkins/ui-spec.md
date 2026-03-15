# DevOps Dojo — Jenkins UI Spec

> Note: This file defines the interactive product and design behavior for the Jenkins course experience. Remove citation brackets before saving the production file. [cite:202]

## Product Purpose

This file translates the Jenkins course blueprint and lesson-content plan into a build-ready UI specification for the actual DevOps Dojo learning product. [cite:202][cite:43]  
The Jenkins experience should feel like a polished, interactive mock of a real Jenkins product, combining classic Jenkins orientation with Blue Ocean-inspired Pipeline visualization for beginner clarity. [web:291][page:2][cite:43]  
The learner should feel like they are operating a CI/CD tool, not reading static slides about pipelines. [cite:43]

## Core UX Principle

The interface should always teach through **cause and effect**:
1. the learner sees a Jenkins screen, [page:2]
2. the learner understands what the pipeline or run is doing, [web:270][page:1]
3. the learner edits the `Jenkinsfile` or run configuration, [web:280]
4. the learner reruns the pipeline, [page:1]
5. the learner sees the result reflected visually in the dashboard, stage graph, and logs. [page:2][page:1]

The UI should never show raw complexity first. [cite:43]  
It should progressively reveal pipeline structure, logs, parameters, and configuration only when the lesson needs them. [cite:202][cite:43]

## Visual Direction

The Jenkins mock product should use a dark professional theme with strong status colors, soft depth, and clean spacing so the learner feels they are inside a modern DevOps tool. [cite:43][cite:202]  
The information architecture should be inspired by Blue Ocean’s documented layout, which includes a top navigation bar, a Pipelines list, and a Favorites list, while still keeping a classic Jenkins-style left navigation shell for product familiarity. [page:2][web:285][web:288]  
This should be a **learning-first interpretation** of Jenkins, not a pixel-perfect clone. [cite:43]

## Layout Architecture

The interface should use a four-zone layout:

### 1. Top app bar
The top bar should include:
- Jenkins / DevOps Dojo branding, [cite:43]
- current lesson title, [cite:202]
- learner progress, [cite:43]
- pipeline breadcrumb, [cite:202]
- notification or mission state, [cite:43]
- quick actions like Run, Save, Retry, Reset Lesson State. [cite:202]

Blue Ocean documentation describes a top navigation bar with both common and contextual sections, so the mock UI should support a persistent top bar plus context-specific controls below it. [page:2]

### 2. Left sidebar
The left sidebar should feel like a simplified Jenkins product navigation and include:
- Dashboard, [page:2]
- Pipelines, [page:2]
- Activity, [page:2]
- Build History, [web:288]
- Console Output, [page:1]
- Jenkinsfile, [web:280]
- Parameters, [web:271]
- Environment, [web:271]
- Credentials, [cite:202]
- Manage Jenkins. [web:285]

Items that are not yet part of the current lesson should appear dimmed or locked rather than removed entirely, because visibility of future capabilities helps product realism without overwhelming the learner. [cite:43][cite:202]

### 3. Main workspace
The main workspace is the primary teaching surface and should switch between modes:
- Dashboard mode, [page:2]
- Activity mode, [page:2]
- Run details mode, [page:1]
- Stage graph mode, [web:289]
- Console output mode, [page:1]
- Jenkinsfile editor mode, [web:280]
- Configuration mode for parameters, environment, triggers, and options. [web:271]

### 4. Right teaching panel
The right panel should contain:
- narrated lesson text, [cite:43]
- “what you are seeing” explanation, [cite:202]
- guided hints, [cite:43]
- why this matters, [cite:43]
- common mistakes, [cite:43]
- quiz prompts and task steps. [cite:202]

This panel should stay visible nearly all the time because your DevOps Dojo teaching style depends on guided explanation living beside the actual workspace. [cite:202][cite:43]

## Main Screens

### Dashboard screen
The default Jenkins learning home should be the Dashboard. [page:2]  
Blue Ocean documentation says the Dashboard is the default view and displays an overview of all Pipeline projects configured on a Jenkins controller. [page:2]  
The Dashboard screen should include:
- top navigation bar, [page:2]
- search pipelines input, [page:2]
- New Pipeline button, [page:2]
- Pipelines list, [page:2]
- Favorites list when one or more items are starred. [page:2]

Each pipeline card or row should show:
- pipeline name, [page:2]
- health icon, [page:2]
- run status icon, [page:2]
- branches or PR signal, [page:2]
- favorite toggle, [page:2]
- quick action menu. [cite:202]

Health should use the Blue Ocean-style weather concept as inspiration, but the product may simplify the presentation for learners with labels such as Excellent, Healthy, Warning, Weak, and Critical. [page:2][cite:43]  
Run state should clearly distinguish In Progress, Passed, Unstable, Failed, and Aborted. [page:2]

### Activity screen
The Activity screen should show the recent execution history for one selected pipeline or branch. [page:2][page:1]  
It should visually separate the pipeline definition from the individual runs so learners understand that one pipeline can have many executions over time. [page:1][cite:43]  
Each run row should show:
- run number, [cite:202]
- branch, [page:2]
- commit summary, [page:2]
- author, [cite:202]
- timestamp, [page:2]
- duration, [cite:202]
- outcome. [page:2]

### Run details screen
The run details screen should open when a learner clicks a specific run. [page:1][web:289]  
This screen should show the stage flow prominently and allow the learner to inspect stage-level output by clicking the stage node or step. [page:1][web:289]  
The run details screen should include:
- run header with branch, commit, and status, [page:2]
- stage graph, [web:289]
- selected stage summary, [web:289]
- step list, [page:1]
- console drawer or console tab, [page:1]
- rerun button, [page:1]
- compare-with-previous-run option. [cite:202]

### Jenkinsfile editor screen
The `Jenkinsfile` editor should feel safe, readable, and strongly scaffolded. [web:280][cite:202]  
Jenkins documentation centers pipeline definition on the `Jenkinsfile`, and Declarative Pipeline structure centers on `pipeline`, `agent`, `stages`, `stage`, and `steps`, so the editor should visually teach those blocks rather than acting like a generic text area. [web:280][web:271]  
The editor should include:
- syntax highlighting, [cite:202]
- line numbers, [cite:202]
- inline block labels such as Pipeline, Agent, Stages, Steps, [web:271]
- collapsible sections, [cite:202]
- hover explanations, [cite:202]
- diff preview before save, [cite:202]
- lint-style coaching prompts for common beginner mistakes. [cite:43]

### Configuration screen
This screen should expose beginner-safe configuration panels for:
- Parameters, [web:271]
- Environment variables, [web:271]
- Triggers, [web:271]
- Options like timeout, retry, and timestamps, [web:271]
- Post actions. [web:271]

The screen should not look like a raw Jenkins admin form. [cite:43]  
Instead, it should look like a clean side-sheet or tabbed settings interface with short explanations for each setting. [cite:202]

### Console output screen
The console should be a dedicated panel or bottom drawer that can be opened from a selected stage. [page:1][web:289]  
It should show:
- stage header, [web:289]
- timestamped or grouped log lines, [page:1]
- highlighted error lines, [cite:43]
- copy log button, [cite:202]
- “explain this error” teaching prompt in the right panel. [cite:43]

The learner should always understand which stage produced the currently visible logs. [web:289][cite:43]

## Status System

Use a consistent status language and icon system throughout the course:
- In Progress, [page:2]
- Passed, [page:2]
- Unstable, [page:2]
- Failed, [page:2]
- Aborted. [page:2]

Suggested visual mapping:
- In Progress = animated blue pulse, [cite:202]
- Passed = green check, [cite:202]
- Unstable = amber warning triangle, [cite:202]
- Failed = red error icon, [cite:202]
- Aborted = gray stop icon. [cite:202]

Every run row, stage node, and summary badge should use the same meaning so learners never need to relearn status interpretation between screens. [cite:43][cite:202]

## Interaction Patterns

### Dashboard interactions
- Clicking a pipeline opens Activity view. [page:2]
- Clicking the favorite star adds or removes a pipeline or branch from Favorites. [page:2]
- Searching filters the pipeline list live. [page:2]
- Clicking New Pipeline starts the creation flow. [page:2]

### Run interactions
- Clicking a run opens Run details. [page:1]
- Clicking a stage node filters visible logs to that stage. [web:289]
- Clicking a step expands its command or result details. [page:1]
- Clicking rerun repeats the pipeline with the current saved configuration. [page:1]

### Jenkinsfile interactions
- Clicking a highlighted block reveals a short explanation in the right panel. [web:271][cite:202]
- Editing the file updates a “predicted pipeline structure” preview before save. [cite:202]
- Clicking Save & Run should create a satisfying transition into queued, running, and completed states. [page:1][cite:43]

## Pipeline Editor Experience

The pipeline editor should be a hybrid of text editor and guided builder. [cite:202]  
The learner should be able to either:
- type directly into the `Jenkinsfile`, [web:280]
- or use guided insert actions for common items such as Stage, Shell Step, Parameter, Environment Variable, Timeout, Retry, and Post Action. [web:271]

This mirrors the learning value seen in Blue Ocean’s pipeline creation flow, where stages and shell steps are added through an editor flow and then saved and run. [page:1]  
A beginner should never face a blank file without help. [cite:43]

## Lesson Sync Behavior

The UI must sync tightly with the lesson system:
- when a slide explains the dashboard, the dashboard should highlight the pipeline list and search area, [page:2]
- when a slide explains stages, the stage graph should animate or glow, [web:289]
- when a slide explains `agent`, the relevant line in the `Jenkinsfile` should highlight, [web:271]
- when a slide explains failure diagnosis, the failed stage and error log line should both highlight. [web:289][cite:43]

This synchronized teaching behavior is a major differentiator for DevOps Dojo and should be treated as a core product requirement. [cite:43][cite:202]

## Screen States

Every major screen should support:
- empty state, [page:2]
- first-time guidance state, [cite:202]
- loading state, [cite:202]
- healthy state, [page:2]
- failed state, [page:2]
- partial or unstable state, [page:2]
- locked feature state for future lessons. [cite:202]

For example:
- Dashboard empty state: “No pipelines yet — create your first Pipeline.” [page:2]
- Run loading state: queued animation, then live stage progression. [page:1][cite:202]
- Failure state: failed stage auto-selected with console output open. [web:289][cite:43]

## Sample Training Data

Use these starter pipelines in the mock environment:
- `python-api-ci`, [cite:200][cite:202]
- `frontend-build`, [cite:95]
- `infra-validation`, [cite:95]
- `nightly-regression`, [cite:43]
- `deploy-to-staging`. [cite:43]

For early lessons, only `python-api-ci` should be fully interactive. [cite:200][cite:202]  
Other pipelines can act as realistic background context until advanced lessons unlock them. [cite:202]

## Capstone UI Requirements

The capstone should use the familiar Python application and a Jenkins pipeline with Build, Test, and Deploy stages. [cite:200][web:270][page:1]  
The learner must be able to:
- locate the pipeline on the Dashboard, [page:2]
- inspect run history, [page:1]
- open a failed run, [web:289]
- inspect logs from the failed stage, [web:289]
- edit the `Jenkinsfile`, [web:280]
- rerun and confirm success. [page:1][page:2]

The capstone UI should visibly transition through queued, in-progress, and final result states so the learner experiences a complete CI/CD loop. [page:2][page:1]

## Frontend Implementation Notes

The interface should feel responsive and app-like, not like a static slideshow wrapped around screenshots. [cite:43][cite:202]  
Preferred behaviors:
- animated stage transitions, [cite:202]
- sticky right teaching panel, [cite:202]
- preserved scroll state when switching between Run and Console, [cite:202]
- keyboard shortcuts for Run, Save, and open Console, [cite:202]
- subtle microinteractions on stage nodes and status changes. [cite:202]

The mock UI should not attempt full Jenkins administration realism such as plugin management complexity, security matrix configuration, or low-level controller operations in beginner lessons. [web:285][cite:43]  
It should stay focused on pipeline literacy, job awareness, stage inspection, and safe workflow editing. [web:270][web:280][cite:43]

## Copy Style

All UI copy should sound calm, operational, and supportive. [cite:43]  
Use terms learners will later see in real Jenkins:
- Pipeline, [web:270]
- Stage, [web:271]
- Step, [web:271]
- Agent, [web:271]
- Parameters, [web:271]
- Environment, [web:271]
- Post, [web:271]
- Build History, [web:288]
- Console Output. [page:1]

Avoid joke-heavy copy or game-like fantasy wording inside the product shell because Jenkins should feel like a real engineering environment even when the lesson is beginner-friendly. [cite:43]

## Final Standard

This UI spec should produce a Jenkins learning experience that looks believable, feels interactive, teaches through real interface behavior, and keeps the learner oriented at every step. [cite:202][cite:43]  
The final product should make the learner comfortable with dashboards, run history, stage graphs, `Jenkinsfile` structure, logs, parameters, and rerun workflows inside a mock Jenkins environment that is clear enough for beginners and realistic enough to feel job-relevant. [web:280][web:271][page:2][page:1][cite:43]
