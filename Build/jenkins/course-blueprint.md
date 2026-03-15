# DevOps Dojo — Jenkins Course Blueprint

> Note: This is the Jenkins course blueprint file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This course teaches Jenkins as a **real CI/CD operating environment**, not just a list of commands or a YAML-only pipeline syntax lesson. [web:286][web:270]  
Jenkins documentation describes Jenkins as an automation server and presents **Pipeline** as a central feature for building, testing, and delivering software. [web:286][web:270]  
The course should therefore focus on how learners move from repository change to pipeline execution, stage inspection, log reading, failure diagnosis, and safe iteration. [web:270][cite:43]

## Why Jenkins matters

Jenkins Pipeline supports workflow automation and can be defined with a `Jenkinsfile`, which makes it ideal for teaching CI/CD thinking in a repeatable, code-driven way. [web:270][web:280][page:1]  
Declarative Pipeline in Jenkins uses a structured model centered on `pipeline`, `agent`, `stages`, `stage`, and `steps`, which makes it especially suitable for beginners learning predictable delivery flow. [web:271][page:1]  
This course should come after Git and Docker, because pipeline automation is easier to understand once the learner already understands repository history and application packaging. [cite:95][cite:200][web:270]

## Learning philosophy

The course should be **interface-first and workflow-first**, meaning the learner first understands what is happening in the Jenkins UI and only then edits the `Jenkinsfile` that controls that behavior. [cite:202][cite:43][web:287][web:289]  
The learner should repeatedly move through a real delivery loop: inspect job state, open the pipeline, read stage outcomes, inspect logs, edit the pipeline, rerun, and verify the result. [web:287][web:289][web:270]  
The right-side teaching panel should behave like a narrated guide, while the center workspace behaves like a mock Jenkins application rather than a code editor alone. [cite:202][cite:43]

## UI Strategy

The Jenkins course should use a **hybrid mock interface**:
- **Classic Jenkins-style shell** for dashboard framing, sidebar navigation, job pages, build history, and configuration entry points. [web:285][web:288]
- **Blue Ocean-style Pipeline views** for pipeline list, activity views, stage visualization, run status, and friendlier pipeline comprehension. [web:287][web:291][web:289]

This hybrid approach works well because Blue Ocean is documented as providing easy-to-use Pipeline visualization and a more approachable pipeline editor, while classic Jenkins remains important for broader Jenkins mental models like jobs, build history, and management areas. [web:291][web:288]  
The learner should feel like they are using Jenkins for real, but the UI should be simplified enough to remove admin clutter that does not improve beginner learning. [cite:43][cite:202]

## Jenkins UI Design Prompt

Design the Jenkins learning interface as a dark, polished, interactive mock application inspired by real Jenkins workflows. [cite:43][cite:202]  
The UI should have three coordinated layers:

1. **Top application bar**  
   Include Jenkins branding, current course mission, breadcrumb path, notifications, and learner progress. [cite:43][web:287]

2. **Left navigation rail / sidebar**  
   Include Dashboard, Pipelines, Activity, Build History, Workspace, Console Output, `Jenkinsfile`, Credentials, and Manage Jenkins. [web:287][web:288][web:285]  
   Some items can be locked or dimmed until the learner reaches relevant modules. [cite:43]

3. **Main workspace area**  
   The workspace should switch between:
   - Dashboard view with pipeline cards and health/status indicators. [page:1]
   - Activity view showing recent runs and branch activity. [page:2]
   - Pipeline run view with stage nodes like Build, Test, and Deploy. [web:289][web:270]
   - Console output panel with timestamped or stage-specific logs. [page:1]
   - `Jenkinsfile` editor with syntax highlighting and guided annotations. [web:280][page:1]
   - Configuration forms for triggers, parameters, and environment values. [page:1]

4. **Right teaching panel**  
   This should contain narration, explanation, hints, “what to notice,” common mistakes, and quiz prompts. [cite:43][cite:202]

## UI Detail Requirements

The mock dashboard should resemble Blue Ocean’s documented structure with:
- a top navigation bar, [page:2]
- a search field for pipelines, [page:2]
- a “New Pipeline” action, [page:2]
- a pipeline list showing name, health, and branch/PR signal, [page:2]
- favorites for important pipelines. [page:2]

The run view should clearly show stage progression and run outcome using Jenkins-like status logic such as success, unstable, failed, aborted, and in-progress states. [page:2][page:1]  
The stage graph should make it visually obvious where a failure occurred and should allow the learner to click a stage to see its output. [web:289][page:2]  
The mock interface should also support beginner-safe configuration interactions for parameters, triggers, environment variables, and post actions because those are all part of documented Declarative Pipeline capability. [page:1]

## Visual Status Language

Use a consistent status language across all Jenkins screens:
- **In progress** state for running builds. [page:2]
- **Passed** state for successful runs. [page:2]
- **Unstable** state for warning-like outcomes such as test issues. [page:2][page:1]
- **Failed** state for broken runs. [page:2][page:1]
- **Aborted** state for manually stopped or canceled execution. [page:2][page:1]

Use strongly differentiated colors and icons so the learner can recognize state quickly without reading a lot of text. [page:2][cite:43]

## Workspace Modes

The course should switch cleanly between these learning modes:

### 1. Dashboard mode
Learner sees the overall pipeline list, health, favorites, and search-based navigation. [page:2]

### 2. Run mode
Learner sees stage-by-stage execution flow and selects stages to inspect output. [web:289][page:2]

### 3. Console mode
Learner sees command output, test output, shell steps, and failure details. [cite:43][page:1]

### 4. Jenkinsfile mode
Learner edits the pipeline as code using Declarative Pipeline structure. [web:271][web:280][page:1]

### 5. Config mode
Learner works with parameters, triggers, environment settings, and safe pipeline options. [page:1]

## Course Structure

Recommended module flow:

1. What Jenkins is and what CI/CD means. [web:286][web:270]
2. Jenkins UI and pipeline mental model. [web:287][web:291]
3. Jobs, builds, runs, and history. [web:285][web:288]
4. What a `Jenkinsfile` is. [web:280]
5. Declarative Pipeline basics: `pipeline`, `agent`, `stages`, `steps`. [web:271][page:1]
6. Console output and debugging. [web:289][cite:43]
7. Parameters, triggers, and environment. [page:1]
8. Post actions and pipeline safety patterns. [page:1]
9. Docker-aware or agent-aware execution mental models. [page:1]
10. Capstone pipeline for the Python app. [cite:200][cite:202]

## Teaching sequence rule

Each module should begin with **what the learner is seeing in Jenkins**, then move into **what the Pipeline definition is doing**, and only then into **what the learner changes**. [cite:202][cite:43][web:289]  
This keeps the learning grounded in visible cause and effect rather than syntax memorization. [cite:43]

## Capstone direction

Use the same familiar Python application from earlier DevOps Dojo paths so the learner focuses on CI/CD behavior rather than learning a new codebase. [cite:200][cite:202]  
The capstone should require the learner to:
- inspect a Jenkins dashboard, [page:2]
- open a pipeline, [web:289]
- understand a `Jenkinsfile`, [web:280]
- run build, test, and deploy stages, [web:270]
- interpret console output, [cite:43]
- fix one broken pipeline state, [cite:43]
- rerun and verify success. [web:289][page:2]

## Content standards

The course should feel like a **real Jenkins apprenticeship**, not a generic slideshow. [cite:43]  
Every lesson should preserve realistic Jenkins terminology such as Pipeline, stage, steps, agent, parameters, triggers, environment, and post conditions. [web:271][page:1]  
Every hands-on step should show immediate UI consequences in the mock interface so learners connect code and system behavior visually. [web:289][cite:202]

## Final Standard

This blueprint should produce a Jenkins course that is visually convincing, operationally realistic, beginner-friendly, and tightly integrated with the rest of DevOps Dojo’s guided learning style. [cite:202][cite:43]  
The learner should leave with confidence navigating Jenkins dashboards, reading pipeline runs, editing a Jenkinsfile, and diagnosing failed delivery stages inside a realistic CI/CD interface. [web:287][web:289][web:280][cite:43]
