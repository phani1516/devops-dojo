# DevOps Dojo — GitHub Actions Lesson Content Master File

> Note: This is Part 3 of the GitHub Actions curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the GitHub Actions blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The course should teach GitHub Actions through a realistic repository interface where events trigger workflows, workflows run jobs, and jobs execute steps with visible logs and status. [web:314][web:310][web:311]  
The learner should understand both the workflow UI and the YAML that defines it. [web:312][web:310]

## Global Teaching Rules

Every module should begin with a visible GitHub screen before any YAML editing. [cite:202][cite:43]  
The center workspace should feel like a mock GitHub repository with a real Actions tab, not a standalone CI tool disconnected from source control. [web:309][cite:202]  
The right teaching panel should explain what triggered the workflow, what ran, what failed, and what the learner should inspect next. [web:314][cite:43]

## Global Repetition Model

The learner should repeatedly practice this loop:
1. inspect the repository event, [web:314]
2. locate the workflow run, [web:312]
3. read run status and job structure, [web:310]
4. open logs, [web:311]
5. inspect or edit workflow YAML, [web:320][web:310]
6. rerun and compare results. [web:311]

---

# Module 1 — What GitHub Actions Is

## Module goal

Help the learner understand GitHub Actions as repository-native automation. [web:309]

### Slide 1 — Automation in the repo
**Slide title:** CI/CD inside the repository. [web:309]  
**Slide copy:** GitHub Actions automates workflows directly in the repository environment. [web:309]  
**Narration:** “The key idea is that automation lives close to the code and events that trigger it.” [web:314]

### Slide 2 — Why this matters
**Slide title:** Events can trigger work automatically. [web:310]  
**Slide copy:** Workflow triggers are defined with `on`, which controls which events cause a workflow run. [web:310]  
**Narration:** “This is how pushes, pull requests, and schedules become automated behavior.” [web:310]

## Guided task

Show a repository with an Actions tab and ask the learner which part likely contains automated build and test workflows. [web:309][web:312]

## Quiz

1. What is GitHub Actions? A repository-based workflow automation system. [web:309]  
2. What starts a workflow? Events defined with `on`. [web:310]  
3. Why is GitHub Actions easy to relate to Git? It lives with the repository and repository events. [web:314][cite:43]  
4. Is it only for deployment? No, it supports broader workflow automation. [web:309][web:311]  
5. What is the core mental model? Repo events trigger automation. [web:314][web:310]

---

# Module 2 — Workflow Files and Location

## Module goal

Teach where GitHub Actions workflows live and why that matters. [web:320][web:310]

### Slide 1 — Workflow files
**Slide title:** Workflows are YAML files in the repo. [web:320]  
**Slide copy:** Each workflow is stored as a YAML file in the `.github/workflows` directory. [web:320]  
**Narration:** “This keeps the automation definition versioned alongside the code.” [web:320][cite:43]

### Slide 2 — One file, one workflow
**Slide title:** A workflow is a configurable automated process. [web:310]  
**Slide copy:** GitHub documents a workflow as a configurable automated process made up of one or more jobs. [web:310]  
**Narration:** “The UI run page should always map back to one workflow file.” [cite:43]

## Guided task

Open `.github/workflows/ci.yml` and ask the learner to identify the file’s role in the repository. [web:320][web:310]

## Quiz

1. Where do workflow files live? `.github/workflows`. [web:320]  
2. What file format is used? YAML. [web:320][web:310]  
3. What is a workflow? A configurable automated process with one or more jobs. [web:310]  
4. Why keep the file in the repo? So automation stays versioned with code. [web:320][cite:43]  
5. What is the lesson? Workflow behavior comes from a repo file. [web:320]

---

# Module 3 — Triggers and Events

## Module goal

Teach how repository events trigger workflows. [web:310][web:314]

### Slide 1 — `on`
**Slide title:** Triggers define when the workflow runs. [web:310]  
**Slide copy:** The `on` key is used to define which events can cause a workflow to run. [web:310]  
**Narration:** “Without a trigger, the workflow has no reason to start.” [cite:43]

### Slide 2 — Multiple event types
**Slide title:** One workflow can listen to more than one event. [web:310]  
**Slide copy:** GitHub supports single or multiple events, plus branch, tag, path, and schedule filters. [web:310]  
**Narration:** “Automation can be broad or tightly scoped.” [web:310]

## Guided task

Show a workflow with `push` and `pull_request` triggers and ask the learner what repository behavior would start the run. [web:310][web:314]

## Quiz

1. What does `on` define? The events that trigger the workflow. [web:310]  
2. Can one workflow respond to multiple events? Yes. [web:310]  
3. Can triggers be filtered by branch or path? Yes. [web:310]  
4. Why does this matter? It controls when automation happens. [web:314][cite:43]  
5. What is the mental model? Events are the start signal for workflow automation. [web:310]

---

# Module 4 — Jobs and Steps

## Module goal

Teach the main execution hierarchy. [web:310]

### Slide 1 — Jobs
**Slide title:** Workflows are made of jobs. [web:310]  
**Slide copy:** A workflow contains one or more jobs. [web:310]  
**Narration:** “Jobs are the main execution blocks you see in a workflow run.” [cite:43]

### Slide 2 — Steps
**Slide title:** Jobs are made of steps. [web:310]  
**Slide copy:** Steps execute in sequence inside a job and can either run scripts or use actions. [web:310]  
**Narration:** “This is where the workflow becomes real work.” [web:310]

## Guided task

Show a workflow run and ask the learner to map one job and its steps back to the YAML. [web:310][web:311]

## Quiz

1. What is a job? A major execution block in a workflow. [web:310]  
2. What are steps? Sequential operations inside a job. [web:310]  
3. What can a step do? Run a script or use an action. [web:310][web:313]  
4. Why is this hierarchy useful? It makes runs easier to understand and debug. [cite:43]  
5. What is the mental model? Workflow -> jobs -> steps. [web:310]

---

# Module 5 — Actions and Reuse

## Module goal

Teach reusable automation blocks. [web:311][web:315]

### Slide 1 — Reusable actions
**Slide title:** Not every step has to be handwritten. [web:311]  
**Slide copy:** GitHub Actions supports reusable actions that can be referenced inside workflow steps. [web:311][web:313]  
**Narration:** “Reuse is a big reason workflows stay maintainable.” [cite:43]

### Slide 2 — Marketplace
**Slide title:** Reuse has an ecosystem. [web:311][web:315]  
**Slide copy:** GitHub Marketplace exists as a place for published actions, and published actions require an action metadata file such as `action.yml`. [web:315]  
**Narration:** “The learner should know the ecosystem exists, even if they do not author actions on day one.” [cite:43]

## Guided task

Ask the learner to identify which workflow step uses a reusable action and which step runs a shell command directly. [web:313][web:315]

## Quiz

1. What is a reusable action? A packaged reusable automation component used in a workflow. [web:311][web:313]  
2. Where can published actions appear? GitHub Marketplace. [web:315]  
3. What metadata file does an action use? `action.yml` or `action.yaml`. [web:315]  
4. Why does reuse matter? It reduces repeated workflow logic. [cite:43]  
5. What is the lesson? Actions extend workflows beyond handwritten scripts. [web:311]

---

# Module 6 — Logs and Failure Reading

## Module goal

Teach learners how to read run output and debug failures. [web:311]

### Slide 1 — Live logs
**Slide title:** Runs tell their story in logs. [web:311]  
**Slide copy:** GitHub highlights live logs as a key feature of workflow runs. [web:311]  
**Narration:** “The UI tells you where the failure happened, but the logs tell you what happened.” [cite:43]

### Slide 2 — Failure-first workflow
**Slide title:** Start from the broken step. [cite:43]  
**Slide copy:** When a step fails, the learner should inspect that job and step output before editing the workflow file. [cite:43][web:311]  
**Narration:** “Operators inspect before guessing.” [cite:43]

## Guided task

Trigger a controlled failing test step and ask the learner to open the failed job logs and summarize the error. [web:311][cite:43]

## Quiz

1. Where do you inspect workflow execution details? In the run logs. [web:311]  
2. What should you inspect first after a failure? The failed job or step output. [cite:43][web:311]  
3. Are logs more useful than status color alone? Yes. [cite:43]  
4. Why is this important? It prevents blind trial-and-error edits. [cite:43]  
5. What is the habit? Inspect before changing. [cite:43]

---

# Module 7 — Secrets, Tokens, and Variables

## Module goal

Teach secure workflow configuration at a beginner-safe level. [web:322][web:319]

### Slide 1 — Authentication in workflows
**Slide title:** Workflows sometimes need credentials. [web:322]  
**Slide copy:** GitHub documents `GITHUB_TOKEN` as a built-in authentication method for workflows. [web:322]  
**Narration:** “Automation often needs controlled access to repository or platform operations.” [web:322]

### Slide 2 — Workflow commands and outputs
**Slide title:** Workflows can pass values forward. [web:319]  
**Slide copy:** Workflow commands can set environment variables, output values, and debug messages during execution. [web:319]  
**Narration:** “This makes workflows more dynamic and connected.” [web:319]

## Guided task

Show a workflow using `GITHUB_TOKEN` and an environment variable, then ask the learner what is sensitive and what is normal configuration. [web:322][web:319]

## Quiz

1. What built-in token can workflows use? `GITHUB_TOKEN`. [web:322]  
2. Can workflows set environment values and outputs? Yes. [web:319]  
3. Why is this lesson important? CI/CD often needs secure and dynamic configuration. [web:322][cite:43]  
4. Should secrets be treated like normal visible text? No. [web:322]  
5. What is the lesson? Automation needs both security and structure. [web:322][web:319]

---

# Module 8 — Capstone: Python App CI Workflow

## Module goal

Bring together triggers, jobs, steps, logs, reuse, and workflow editing using the familiar Python app. [cite:200][cite:202][web:310][web:311]

## Capstone workflow

1. Open the repository and Actions tab. [web:309][web:312]  
2. Locate the Python app CI workflow. [cite:200][web:312]  
3. Inspect the latest failed run. [web:311]  
4. Open the workflow YAML in `.github/workflows/ci.yml`. [web:320]  
5. Explain the trigger, jobs, and steps. [web:310]  
6. Fix one controlled issue. [cite:43]  
7. Re-run the workflow. [web:311]  
8. Verify successful build and test execution. [web:311]

## Final Standard

This Part 3 file should produce a GitHub Actions course that feels repository-native, modern, and tightly connected to real CI/CD workflow behavior. [web:309][cite:202][cite:43]  
The learner should finish comfortable reading workflow YAML, interpreting runs, debugging failed jobs, and understanding how GitHub events drive automation. [web:310][web:311][web:314]
