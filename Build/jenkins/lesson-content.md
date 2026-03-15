# DevOps Dojo — Jenkins Lesson Content Master File

> Note: This is **Part 3** of the Jenkins curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Jenkins blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The Jenkins course should teach learners how CI/CD work appears in a real interface by combining a realistic Jenkins dashboard, Pipeline run views, console output, and guided `Jenkinsfile` editing. [web:287][web:289][web:280]  
The learner should understand both the **visual life of a pipeline run** and the **code that defines it**. [web:289][web:271]

## Global Teaching Rules

Every module should begin with a visible Jenkins screen before showing any syntax. [cite:202][cite:43]  
The center workspace should look and behave like a mock Jenkins product, not a blank IDE. [cite:202]  
The right-side teaching panel should narrate what the learner is seeing, why Jenkins behaves that way, what changed, and what clue to inspect next when a run fails. [cite:43]

## Global Repetition Model

The learner should repeatedly practice this pattern:
1. Open a Jenkins screen and identify what exists. [web:287][web:285]
2. Trigger or inspect a run. [web:289][page:2]
3. Read the pipeline stage flow. [web:270][web:289]
4. Open logs or stage details. [web:289][cite:43]
5. Inspect or edit the `Jenkinsfile`. [web:280][web:271]
6. Re-run and compare results. [web:289][page:2]

## Constant Mock UI

The Jenkins mock interface should persist across the course with these visible zones:
- top app bar with mission, progress, and pipeline context, [cite:43][web:287]
- left sidebar with Dashboard, Pipelines, Activity, Console Output, Jenkinsfile, Build History, and Manage Jenkins, [web:287][web:288]
- center main panel that changes by lesson mode, [cite:202]
- right teaching and hint panel. [cite:43][cite:202]

---

# Module 1 — What Jenkins Is

## Module goal

Help the learner understand that Jenkins is an automation server for software delivery workflows and that Pipeline is one of its core ideas. [web:286][web:270]

### Slide 1 — What Jenkins does
**Slide title:** Jenkins automates delivery work. [web:286]  
**Slide copy:** Jenkins is an automation server that helps teams build, test, and deploy software through repeatable workflows. [web:286][web:270]  
**Narration:** “Jenkins is not only a dashboard. It is a system for automating delivery work.” [web:286]

### Slide 2 — Pipeline mental model
**Slide title:** A pipeline is the flow of work. [web:270]  
**Slide copy:** Jenkins Pipeline represents the delivery flow as structured stages and steps. [web:270][page:1]  
**Narration:** “Instead of thinking in isolated scripts, think in a visible delivery path.” [cite:43]

### Slide 3 — UI introduction
**Slide title:** The interface shows the state of work. [web:287][page:2]  
**Slide copy:** Jenkins screens should help the learner see pipeline status, recent runs, and where a failure happened. [web:287][page:2][web:289]  
**Narration:** “The UI is where workflow becomes understandable.” [cite:43]

## Guided task

Show a Jenkins dashboard with two pipelines and ask the learner which one looks healthy and which one appears broken. [page:2]

## Hint flow

- Hint 1: Look at status and health, not just names. [page:2]
- Hint 2: A failed or unstable run should stand out visually. [page:2][page:1]

## Expected learner outcome

The learner should explain that Jenkins automates build/test/deploy work and that the interface helps operators see run state. [web:286][web:270][page:2]

## Quiz

1. What is Jenkins? An automation server. [web:286]  
2. What is a pipeline in Jenkins? A structured delivery workflow. [web:270]  
3. Why is the Jenkins UI important? It shows state and run outcomes. [web:287][page:2]  
4. Is Jenkins just a place to store logs? No, it orchestrates workflow automation. [web:286][web:270]  
5. What is the beginner mental model? Jenkins runs delivery work through visible pipelines. [web:270][cite:43]

---

# Module 2 — Jenkins Dashboard and Navigation

## Module goal

Teach the learner how to move around a realistic Jenkins interface. [web:287][web:288]

### Slide 1 — Dashboard anatomy
**Slide title:** Pipeline overview lives here. [page:2]  
**Slide copy:** Blue Ocean’s dashboard includes a top navigation bar, a pipeline list, and a favorites list for important items. [page:2]  
**Narration:** “The dashboard is your high-level operational view.” [page:2]

### Slide 2 — Search and creation flow
**Slide title:** Find or start a pipeline. [page:2]  
**Slide copy:** The dashboard includes search for filtering pipelines and a New Pipeline action to begin pipeline creation. [page:2]  
**Narration:** “Operators need to navigate quickly, not hunt around blindly.” [cite:43]

### Slide 3 — Sidebar and admin orientation
**Slide title:** Not every page is the same kind of work. [web:288][web:285]  
**Slide copy:** A Jenkins learning UI should expose navigation areas like dashboard, pipeline view, build history, and management entry points without overwhelming the learner with every advanced admin screen. [web:288][web:285][cite:43]  
**Narration:** “Beginners need realistic structure, but not full enterprise sprawl.” [cite:43]

## Guided task

Ask the learner to click through Dashboard, Pipelines, Build History, and Jenkinsfile view, then identify what each screen is best for. [web:287][web:288][web:280]

## Hint flow

- Hint 1: Dashboard is broad, run view is specific. [page:2][web:289]
- Hint 2: Some screens are for monitoring, others are for editing. [web:280][cite:43]

## Expected learner outcome

The learner should know where to look for overall pipeline status, one run’s details, and the `Jenkinsfile`. [page:2][web:289][web:280]

## Quiz

1. What does the dashboard primarily show? Pipeline overview and status. [page:2]  
2. What does search pipelines do? Filters the pipeline list. [page:2]  
3. What does New Pipeline begin? Pipeline creation flow. [page:2]  
4. Should beginners live only in admin screens? No. [web:288][cite:43]  
5. What is the navigation habit? Start broad, then drill into the relevant run or file. [cite:43]

---

# Module 3 — Jobs, Builds, and Run History

## Module goal

Teach the difference between a configured pipeline and a specific run. [web:287][web:289]

### Slide 1 — Pipeline versus run
**Slide title:** One definition, many executions. [web:289][cite:43]  
**Slide copy:** A Jenkins pipeline can be run many times, and each run has its own outcome, logs, and stage history. [web:289][page:2]  
**Narration:** “The pipeline is the workflow definition; the run is one execution of it.” [cite:43]

### Slide 2 — Activity awareness
**Slide title:** History tells the operational story. [page:2][web:289]  
**Slide copy:** Blue Ocean views show recent activity and let learners open specific runs to inspect behavior over time. [web:289][page:2]  
**Narration:** “A single failure matters less when you can read the larger pattern.” [cite:43]

### Slide 3 — Favorites and monitoring
**Slide title:** Watch what matters most. [page:2]  
**Slide copy:** Blue Ocean favorites are intended for items or branches that need regular monitoring. [page:2]  
**Narration:** “Part of CI/CD maturity is knowing what deserves attention.” [cite:43]

## Guided task

Show one pipeline with three recent runs and ask the learner to identify the latest failed run and open it. [web:289][page:2]

## Hint flow

- Hint 1: Look for the most recent status indicator. [page:2]
- Hint 2: A run is not the same thing as the pipeline definition. [web:289][cite:43]

## Expected learner outcome

The learner should explain the difference between a configured pipeline and a single build/run instance. [web:289][cite:43]

## Quiz

1. Is a pipeline the same as one run? No. [web:289]  
2. What does a run include? Outcome, logs, and stage execution history. [web:289]  
3. Why does activity history matter? It helps interpret operational patterns. [web:289][cite:43]  
4. What are favorites for? Regular monitoring of important items or branches. [page:2]  
5. What is the key mental model? The definition persists, but runs come and go. [cite:43]

---

# Module 4 — What a Jenkinsfile Is

## Module goal

Teach the learner that the visible pipeline behavior is defined in code. [web:280][web:270]

### Slide 1 — Pipeline as code
**Slide title:** The workflow is written down. [web:280]  
**Slide copy:** Jenkins supports defining pipelines in a `Jenkinsfile`, which turns delivery logic into versioned code. [web:280][web:270]  
**Narration:** “A visible pipeline should map back to an editable file.” [cite:43]

### Slide 2 — Why this matters
**Slide title:** UI behavior comes from definition. [web:289][web:280]  
**Slide copy:** The stages and behavior seen in the UI reflect what is declared in the `Jenkinsfile`. [web:289][web:280]  
**Narration:** “If the pipeline changed, the file likely changed too.” [cite:43]

### Slide 3 — Mock editor behavior
**Slide title:** Edit with guidance, not fear. [cite:202]  
**Slide copy:** The Jenkins mock UI should include a guided `Jenkinsfile` editor with syntax highlighting, inline explanations, and protected beginner prompts for common directives. [cite:202][page:1]  
**Narration:** “Beginners learn better when the file is editable but scaffolded.” [cite:43]

## Guided task

Open a simple `Jenkinsfile` and ask the learner to identify the pipeline block and the stage names. [web:280][web:271]

## Hint flow

- Hint 1: The file should visibly define the workflow. [web:280]
- Hint 2: Stage names usually match what the run view later shows. [web:270][web:289]

## Expected learner outcome

The learner should explain that a `Jenkinsfile` is the code definition of the pipeline they see in Jenkins. [web:280][web:289]

## Quiz

1. What file commonly defines a Jenkins pipeline? `Jenkinsfile`. [web:280]  
2. Why is that useful? It makes pipeline logic codified and versionable. [web:280][web:270]  
3. Should the UI and file feel disconnected? No. [web:289][web:280]  
4. What should a beginner editor provide? Guidance and clear structure. [cite:202]  
5. What is the lesson here? Jenkins behavior should be traceable back to pipeline code. [web:280][cite:43]

---

# Module 5 — Declarative Pipeline Basics

## Module goal

Teach the core shape of a beginner-friendly Jenkins Declarative Pipeline. [web:271][page:1]

### Slide 1 — The outer block
**Slide title:** Everything lives inside `pipeline {}`. [page:1]  
**Slide copy:** All valid Declarative Pipelines must be enclosed within a `pipeline` block. [page:1]  
**Narration:** “This is the top-level container for the entire workflow.” [page:1]

### Slide 2 — Agent
**Slide title:** `agent` decides where work runs. [page:1]  
**Slide copy:** The `agent` section specifies where the pipeline or a stage executes in the Jenkins environment. [page:1]  
**Narration:** “The pipeline needs somewhere to run.” [cite:43]

### Slide 3 — Stages and steps
**Slide title:** Delivery flow is broken into parts. [web:270][page:1]  
**Slide copy:** Declarative Pipeline uses `stages`, `stage`, and `steps` to organize the actual work of the pipeline. [web:270][page:1]  
**Narration:** “This is what turns a vague script into a readable delivery flow.” [cite:43]

## Guided task

Show a simple pipeline with Build, Test, and Deploy stages and ask the learner to match each visible stage in the run graph to the corresponding code block. [web:270][web:289][page:1]

## Hint flow

- Hint 1: The names in the UI usually come from the file. [web:289][web:270]
- Hint 2: `steps` is where actions happen. [page:1]

## Expected learner outcome

The learner should explain the role of `pipeline`, `agent`, `stages`, `stage`, and `steps`. [web:271][page:1]

## Quiz

1. What encloses a Declarative Pipeline? `pipeline {}`. [page:1]  
2. What does `agent` do? Specifies where the work runs. [page:1]  
3. What do `stages` and `stage` represent? Structured workflow parts. [web:270][page:1]  
4. What does `steps` contain? The actions to run in a stage. [page:1]  
5. Why is this structure useful? It makes the pipeline more readable and visualizable. [web:270][cite:43]

---

# Module 6 — Console Output and Failure Reading

## Module goal

Teach the learner how to inspect a failed stage instead of guessing. [web:289][cite:43]

### Slide 1 — Failure is visible
**Slide title:** Broken runs should be easy to spot. [page:2][page:1]  
**Slide copy:** Jenkins run views should clearly distinguish failed, unstable, aborted, and successful states. [page:2][page:1]  
**Narration:** “You should know where the break happened before you start fixing.” [cite:43]

### Slide 2 — Stage detail
**Slide title:** Click the failed stage. [web:289]  
**Slide copy:** In Blue Ocean-style views, selecting a stage gives access to the output from that stage. [web:289]  
**Narration:** “Failure becomes teachable when logs are tied to a visible stage.” [cite:43]

### Slide 3 — Console reading habit
**Slide title:** Read clues, not just colors. [cite:43]  
**Slide copy:** Good Jenkins troubleshooting means using logs and stage detail to identify the next best clue. [cite:43][web:289]  
**Narration:** “The UI tells you where to look; the logs tell you what happened.” [cite:43]

## Guided task

Trigger a controlled test-stage failure and ask the learner to identify the failed stage, open the logs, and summarize the error in plain language. [web:289][cite:43]

## Hint flow

- Hint 1: The pipeline graph shows the location of the issue. [web:289]
- Hint 2: The console output explains the failure more precisely. [cite:43]

## Expected learner outcome

The learner should know to move from overall run status to failed stage to log output. [web:289][cite:43]

## Quiz

1. What should you inspect after a failed run? The failed stage and its logs. [web:289][cite:43]  
2. Can status color alone explain the root cause? No. [cite:43]  
3. Why tie logs to stages? It narrows the investigation. [web:289]  
4. What is unstable different from? Success or failure status categories. [page:2][page:1]  
5. What is the main habit? Inspect before editing. [cite:43]

---

# Module 7 — Parameters, Environment, and Triggers

## Module goal

Teach how Jenkins pipelines become configurable and automatable beyond hardcoded steps. [page:1]

### Slide 1 — Parameters
**Slide title:** Ask for input at run time. [page:1]  
**Slide copy:** The `parameters` directive allows users to provide values such as strings, booleans, choices, and passwords when triggering a pipeline. [page:1]  
**Narration:** “Parameters turn one pipeline into a more flexible workflow.” [page:1]

### Slide 2 — Environment
**Slide title:** Set values for pipeline steps. [page:1]  
**Slide copy:** The `environment` directive defines environment variables for the whole pipeline or for a specific stage. [page:1]  
**Narration:** “This is how pipelines pass contextual values into steps.” [page:1]

### Slide 3 — Triggers
**Slide title:** Pipelines can run automatically. [page:1]  
**Slide copy:** Jenkins supports triggers such as `cron`, `pollSCM`, and `upstream` for automated re-execution. [page:1]  
**Narration:** “Not every run begins with a human clicking a button.” [cite:43]

## Guided task

Open a parameterized pipeline mock form and ask the learner to identify which values are run-time inputs versus which are fixed in the file. [page:1]

## Hint flow

- Hint 1: Parameters are submitted when triggering the run. [page:1]
- Hint 2: Environment variables may be set globally or per stage. [page:1]

## Expected learner outcome

The learner should explain how parameters, environment values, and triggers make pipelines configurable and automatable. [page:1]

## Quiz

1. What does `parameters` do? Lets users provide run-time values. [page:1]  
2. What does `environment` do? Defines environment variables. [page:1]  
3. Name one Jenkins trigger type. `cron`, `pollSCM`, or `upstream`. [page:1]  
4. Are parameters the same as hardcoded steps? No. [page:1][cite:43]  
5. What is the core lesson? Pipelines can be flexible without becoming manual chaos. [page:1][cite:43]

---

# Module 8 — Post Actions and Safety Patterns

## Module goal

Teach what happens after the main work finishes and how Jenkins handles success, failure, or cleanup behavior. [page:1]

### Slide 1 — Post section
**Slide title:** Work after the main stages still matters. [page:1]  
**Slide copy:** The `post` section defines steps that run after pipeline or stage completion depending on conditions like success, failure, unstable, aborted, or always. [page:1]  
**Narration:** “Pipelines do not end when the main command stops.” [cite:43]

### Slide 2 — Safety options
**Slide title:** Pipelines can enforce safer behavior. [page:1]  
**Slide copy:** Jenkins Declarative Pipeline supports options such as timeout, retry, timestamps, and disabling concurrent builds. [page:1]  
**Narration:** “Mature pipelines encode safety, not only work.” [cite:43]

### Slide 3 — UI implication
**Slide title:** Outcome should remain visible. [page:1][page:2]  
**Slide copy:** The mock UI should show post-run notifications, final run result, and whether a retry or timeout condition shaped the outcome. [page:1][page:2]  
**Narration:** “Safety features should be visible in the learner experience.” [cite:202]

## Guided task

Edit a pipeline to add a simple timeout and an always-running post action, then rerun and observe the result in the run detail screen. [page:1]

## Hint flow

- Hint 1: `post` belongs at the end of the pipeline structure. [page:1]
- Hint 2: Safety options shape behavior before failures become confusing. [page:1][cite:43]

## Expected learner outcome

The learner should explain why post conditions and pipeline options improve operational reliability and clarity. [page:1][cite:43]

## Quiz

1. What does the `post` section do? Runs follow-up steps based on run outcome. [page:1]  
2. Name one common post condition. `always`, `failure`, `success`, `unstable`, or `cleanup`. [page:1]  
3. Name one useful pipeline option. `timeout`, `retry`, `timestamps`, or `disableConcurrentBuilds`. [page:1]  
4. Are safety patterns optional in real delivery systems? They should not be treated as an afterthought. [cite:43][page:1]  
5. What is the lesson? Delivery pipelines need guardrails as well as tasks. [cite:43]

---

# Module 9 — Agents, Docker, and Where Work Runs

## Module goal

Teach that Jenkins jobs need execution context and that agents can be defined at pipeline or stage level. [page:1]

### Slide 1 — Agent scope
**Slide title:** Where does this stage execute? [page:1]  
**Slide copy:** Jenkins supports top-level and stage-level agent definitions, and the place where `agent` is defined affects execution behavior. [page:1]  
**Narration:** “Not all pipeline work has to run in the same place.” [page:1]

### Slide 2 — Docker-aware execution
**Slide title:** Pipelines can run in containers. [page:1]  
**Slide copy:** Declarative Pipeline supports Docker and Dockerfile agent patterns for running stages in container-based environments. [page:1]  
**Narration:** “This is a major bridge between Docker knowledge and CI/CD execution.” [page:1][cite:200]

### Slide 3 — Efficient mental model
**Slide title:** Match work to execution context. [cite:43][page:1]  
**Slide copy:** Learners should understand that build or test stages may run with different agent contexts when needed. [page:1]  
**Narration:** “The pipeline is a workflow, but the environment still matters.” [cite:43]

## Guided task

Show a pipeline with `agent none` at the top and different stage-level agents for Build and Test, then ask the learner why the stages are separated that way. [page:1]

## Hint flow

- Hint 1: `agent none` means there is no single global execution context. [page:1]
- Hint 2: Different stages may need different tools or images. [page:1][cite:200]

## Expected learner outcome

The learner should explain the difference between global and stage-level agent placement. [page:1]

## Quiz

1. What does `agent` control? Where the pipeline or stage executes. [page:1]  
2. Can agents be defined per stage? Yes. [page:1]  
3. What does `agent none` imply at top level? Each stage needs its own agent context. [page:1]  
4. Can Jenkins run stages using Docker-based agents? Yes. [page:1]  
5. What is the key lesson? Pipeline logic and execution environment are related but distinct. [page:1][cite:43]

---

# Module 10 — Capstone: Python App Jenkins Pipeline

## Module goal

Bring together the Jenkins interface, pipeline runs, `Jenkinsfile` structure, failure diagnosis, and rerun verification using the familiar Python app. [cite:200][cite:202][web:270][web:289]

## Capstone story

The learner joins a team that already has a Python application repository but needs a clean Jenkins pipeline for build, test, and delivery stages. [cite:200][web:270]  
The learner must use the Jenkins mock UI to inspect the pipeline, understand the `Jenkinsfile`, run it, diagnose a failure, make a correction, and confirm a healthy result. [web:280][web:289][cite:43]

## Capstone file and UI components

Use:
- a visible pipeline card on the dashboard, [page:2]
- a run history panel, [web:289]
- a stage graph with Build, Test, and Deploy, [web:270][web:289]
- a `Jenkinsfile` editor, [web:280]
- a console output drawer, [web:289]
- a right teaching panel with narrated hints. [cite:43][cite:202]

## Capstone learner workflow

1. Open the Jenkins dashboard and locate the Python app pipeline. [page:2][cite:200]  
2. Open the latest run and identify its status. [web:289][page:2]  
3. Inspect the stage graph and identify which stage failed or succeeded. [web:289][web:270]  
4. Open the `Jenkinsfile` and explain the role of `pipeline`, `agent`, `stages`, and `steps`. [web:271][page:1]  
5. Add or inspect one parameter or environment value. [page:1]  
6. Re-run the pipeline. [web:289]  
7. Inspect console output for one stage. [web:289][cite:43]  
8. Fix one controlled issue in the `Jenkinsfile` or stage logic. [web:280][cite:43]  
9. Re-run again and confirm successful pipeline completion. [web:289][page:2]  
10. Explain how Jenkins turned repository changes into a visible delivery workflow. [web:286][web:270]

## Hints

- Hint 1: The dashboard helps you find the pipeline, but the run view explains behavior. [page:2][web:289]
- Hint 2: The stage graph narrows the problem area before you read logs. [web:289][cite:43]
- Hint 3: The `Jenkinsfile` explains why the UI looks the way it does. [web:280][web:289]
- Hint 4: Good operators re-run only after they understand the likely issue. [cite:43]

## Expected success state

The learner can:
- navigate the Jenkins dashboard, [page:2]
- open a run and interpret status, [web:289][page:2]
- read a simple `Jenkinsfile`, [web:280][web:271]
- identify stages and steps, [web:270][page:1]
- inspect logs through the UI, [web:289]
- diagnose a controlled failure, [cite:43]
- rerun and verify success. [web:289][page:2]

## Capstone quiz

1. What file defines the pipeline? `Jenkinsfile`. [web:280]  
2. What are the main structural pieces of a Declarative Pipeline? `pipeline`, `agent`, `stages`, `stage`, and `steps`. [web:271][page:1]  
3. Where should you look after a failed run? The failed stage and its output. [web:289][cite:43]  
4. What lets a pipeline accept run-time input? `parameters`. [page:1]  
5. What is the main Jenkins mental model from this course? A visible CI/CD workflow defined in code and inspected through the UI. [web:270][web:280][web:289]

# Lesson Production Notes

For early modules, spend more time on dashboard recognition, run status, and the difference between a pipeline and a run than on advanced syntax. [page:2][web:289][cite:43]  
For middle modules, balance `Jenkinsfile` editing with visible stage results so learners never lose the UI-to-code connection. [web:280][web:289][cite:202]  
For later modules, increase realism with parameters, triggers, environment values, timeout, retry, post conditions, and one controlled failure scenario. [page:1][cite:43]

# Final Standard

This Part 3 file should produce a Jenkins course that feels like operating a real CI/CD product with guided safety rails rather than reading abstract notes about automation. [cite:202][cite:43][web:286]  
The learner should leave with confidence navigating Jenkins, understanding a pipeline run, editing a beginner-friendly `Jenkinsfile`, and diagnosing build-stage failures inside a realistic mock interface. [web:287][web:280][web:289][cite:43]
