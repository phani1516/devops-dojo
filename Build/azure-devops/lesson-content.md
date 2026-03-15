# DevOps Dojo — Azure DevOps Lesson Content Master File

> Note: This is **Part 3** of the Azure DevOps curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Azure DevOps blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The course should teach Azure DevOps as a visible product workflow where repository context, pipeline definition, agent execution, deployment environments, and results all connect in one interface. [web:284][web:297][page:2]  
The main path should focus on Azure Pipelines first, because that is the documented CI/CD area with concepts like agents, jobs, stages, tasks, templates, triggers, environments, and runtime parameters. [web:297][page:2]

## Global Teaching Rules

Every module should begin with a visible Azure DevOps screen before any YAML editing. [cite:202][cite:43]  
The center workspace should feel like a mock Azure DevOps product, not just a file editor with a run button. [cite:202]  
The right-side teaching panel should narrate what the learner is seeing, why the pipeline behaves that way, which clue matters next, and what changed after a rerun. [cite:43]

## Global Repetition Model

The learner should repeatedly practice this loop:
1. Open the Azure DevOps project and identify the current pipeline context. [web:284][web:297]
2. Inspect pipeline runs and status. [web:301][web:297]
3. Read the stage/job structure. [page:2]
4. Open logs or a failed step. [web:297]
5. Inspect or edit `azure-pipelines.yml`. [page:2]
6. Queue a new run. [web:297]
7. Compare the new result with the previous run. [cite:202]

## Constant Mock UI

The Azure DevOps mock interface should persist throughout the course with:
- top project bar, [cite:202]
- left product navigation, [web:284]
- center workspace that changes by mode, [cite:202]
- right teaching panel. [cite:43][cite:202]

---

# Module 1 — What Azure DevOps Is

## Module goal

Help the learner understand Azure DevOps as a broader platform before narrowing into Pipelines. [web:284]

### Slide 1 — Product identity
**Slide title:** Azure DevOps is more than CI/CD. [web:284]  
**Slide copy:** Microsoft documents Azure DevOps as a platform for source control, work tracking, and continuous integration and delivery. [web:284]  
**Narration:** “This is why the course should show the whole product shell, even if Pipelines is the first main skill.” [web:284][cite:43]

### Slide 2 — Why Pipelines comes first
**Slide title:** Delivery workflow is the first operating skill. [web:297]  
**Slide copy:** Azure Pipelines is the Azure DevOps area focused on implementing CI/CD workflows. [web:297][page:1]  
**Narration:** “Pipelines is where learners see automation become operational.” [cite:43]

### Slide 3 — UI orientation
**Slide title:** Learn the platform by moving through it. [cite:202]  
**Slide copy:** The learner should see a real project shell with multiple sections, but the course should guide them into Pipelines first. [cite:202][web:284]  
**Narration:** “This keeps the product realistic without overwhelming the learner.” [cite:43]

## Guided task

Show the Azure DevOps project shell and ask the learner which area most likely controls CI/CD workflow execution. [web:284][web:297]

## Hint flow

- Hint 1: One area is named for pipeline work. [web:297]
- Hint 2: Azure DevOps is broader than just delivery runs. [web:284]

## Expected learner outcome

The learner should explain that Azure DevOps is a wider software delivery platform and Azure Pipelines is the CI/CD section inside it. [web:284][web:297]

## Quiz

1. What is Azure DevOps? A software collaboration and delivery platform. [web:284]  
2. Is Azure DevOps only for pipelines? No. [web:284]  
3. What area focuses on CI/CD? Azure Pipelines. [web:297]  
4. Why show the full shell? To keep the product realistic. [cite:202][cite:43]  
5. What is the beginner mental model? Azure DevOps is the platform; Pipelines is the delivery workflow area. [web:284][web:297]

---

# Module 2 — Project Shell and Navigation

## Module goal

Teach the learner how to move around the Azure DevOps product shell safely and intentionally. [web:284]

### Slide 1 — Product sections
**Slide title:** The shell tells you where work lives. [web:284]  
**Slide copy:** Azure DevOps includes areas for collaboration and delivery, so the learner should understand the difference between the overall project shell and the specific Pipelines workspace. [web:284]  
**Narration:** “A platform feels less confusing when each area has a clear purpose.” [cite:43]

### Slide 2 — Pipelines entry point
**Slide title:** Find the delivery layer quickly. [web:297]  
**Slide copy:** The Pipelines area is where CI/CD workflows are created, customized, cloned, imported, and managed. [web:297][page:1]  
**Narration:** “This is where most of the course will happen.” [cite:43]

### Slide 3 — Monitoring context
**Slide title:** Dashboards and widgets matter too. [web:301][web:303]  
**Slide copy:** Azure DevOps dashboards can be used to monitor builds, deployments, releases, and related status through configurable widgets. [web:301][web:303]  
**Narration:** “Delivery work is easier to understand when monitoring is visible.” [cite:43]

## Guided task

Ask the learner to click Overview, Repos, Pipelines, and Dashboards, then identify which area is for code browsing, which area is for delivery automation, and which area is for monitoring. [web:284][web:297][web:303]

## Hint flow

- Hint 1: Not every screen is for editing pipeline code. [cite:43]
- Hint 2: Monitoring and execution are related but not identical. [web:301][web:303]

## Expected learner outcome

The learner should know where to go for pipeline runs, dashboards, and broader project navigation. [web:284][web:297][web:301]

## Quiz

1. Is the project shell the same as the Pipelines screen? No. [web:284][web:297]  
2. What area handles CI/CD automation? Pipelines. [web:297]  
3. What do dashboards help with? Monitoring status and trends. [web:303][web:301]  
4. Should the learner memorize every area on day one? No. [cite:43]  
5. What habit matters? Start with product orientation before editing anything. [cite:43]

---

# Module 3 — What a Pipeline Run Is

## Module goal

Teach the difference between a pipeline definition and an individual run. [web:297][web:301]

### Slide 1 — Pipeline versus run
**Slide title:** One definition, many executions. [web:297]  
**Slide copy:** A pipeline is the reusable workflow definition, while each run is one execution of that pipeline. [web:297][cite:43]  
**Narration:** “This distinction matters for history, debugging, and iteration.” [cite:43]

### Slide 2 — Run history
**Slide title:** History shows operational behavior. [web:301]  
**Slide copy:** Azure DevOps dashboards and pipeline views can show build history and deployment status across runs. [web:301]  
**Narration:** “A single run tells a moment; history tells a pattern.” [cite:43]

### Slide 3 — Outcome awareness
**Slide title:** Runs are where success or failure becomes visible. [web:297]  
**Slide copy:** The learner should be able to read whether a run passed, failed, or needs inspection. [web:297]  
**Narration:** “The run is where the system tells the truth.” [cite:43]

## Guided task

Show one pipeline with several runs and ask the learner to identify the latest failed run and open it. [web:301][web:297]

## Hint flow

- Hint 1: A pipeline definition persists longer than any single run. [web:297]
- Hint 2: History matters because one outcome is rarely the whole story. [web:301][cite:43]

## Expected learner outcome

The learner should explain that a pipeline is the definition and a run is one execution with its own status and history. [web:297][cite:43]

## Quiz

1. Is a run the same as the pipeline definition? No. [web:297]  
2. What does run history help reveal? Patterns across executions. [web:301][cite:43]  
3. What should the learner inspect after a failed run? The run details and logs. [web:297]  
4. Why does this distinction matter? It improves debugging and reasoning. [cite:43]  
5. What is the mental model? The file defines; the run executes. [page:2][cite:43]

---

# Module 4 — YAML Pipeline Basics

## Module goal

Teach that Azure Pipelines behavior is defined in YAML and that the YAML structure maps to visible delivery behavior. [page:2]

### Slide 1 — Pipeline as code
**Slide title:** The workflow is written down. [page:2]  
**Slide copy:** Azure Pipelines YAML starts with the pipeline definition and uses the documented schema to define supported syntax and options. [page:2]  
**Narration:** “The visible run behavior should map back to a readable file.” [cite:43]

### Slide 2 — Root-level structure
**Slide title:** YAML has a real schema. [page:2]  
**Slide copy:** The YAML schema documents root-level concepts such as `pipeline`, `jobs`, `stages`, `steps`, `trigger`, `variables`, `parameters`, `resources`, and `pool`. [page:2]  
**Narration:** “This is not random indentation; it is a structured delivery language.” [cite:43]

### Slide 3 — Editor guidance
**Slide title:** Beginners need scaffolding. [cite:202]  
**Slide copy:** The mock UI should include a guided `azure-pipelines.yml` editor with inline explanations, YAML block highlighting, and safe validation cues. [cite:202][page:2]  
**Narration:** “The learner should feel supported rather than dropped into a blank file.” [cite:43]

## Guided task

Open a simple `azure-pipelines.yml` file and ask the learner to identify where stages, jobs, and steps appear. [page:2]

## Hint flow

- Hint 1: Read the structure from top to lower levels. [page:2]
- Hint 2: Visible run sections should correspond to YAML structure. [cite:43]

## Expected learner outcome

The learner should explain that Azure Pipelines uses YAML to define the delivery workflow and that the file structure maps to visible run behavior. [page:2]

## Quiz

1. What file commonly defines an Azure Pipeline? `azure-pipelines.yml`. [page:2]  
2. What does the YAML schema provide? Supported syntax and options. [page:2]  
3. What are three major YAML concepts in the schema? Examples include stages, jobs, and steps. [page:2]  
4. Is the YAML structure arbitrary? No. [page:2]  
5. What is the key lesson? The pipeline UI reflects a structured file definition. [page:2][cite:43]

---

# Module 5 — Stages, Jobs, and Steps

## Module goal

Teach the core execution hierarchy in Azure Pipelines. [page:2]

### Slide 1 — Stages
**Slide title:** High-level delivery phases. [page:2]  
**Slide copy:** The YAML schema defines `stages` as collections of related jobs. [page:2]  
**Narration:** “Stages help learners read delivery flow at a high level.” [cite:43]

### Slide 2 — Jobs
**Slide title:** Units of work run in an execution context. [page:2]  
**Slide copy:** A job is a collection of steps run by an agent or on a server. [page:2]  
**Narration:** “A stage organizes work; the job does the work.” [cite:43]

### Slide 3 — Steps
**Slide title:** The actual commands and tasks. [page:2]  
**Slide copy:** Steps are the linear sequence of operations that make up a job, including scripts, tasks, checkout, download, publish, Bash, PowerShell, and more. [page:2]  
**Narration:** “This is where the pipeline becomes action.” [cite:43]

## Guided task

Show a pipeline run with Build, Test, and Deploy stages and ask the learner to connect each stage to its jobs and steps in YAML. [page:2][web:297]

## Hint flow

- Hint 1: Stages are the broadest visible phases. [page:2]
- Hint 2: Steps are the most concrete unit of action. [page:2]

## Expected learner outcome

The learner should explain the hierarchy of stage, job, and step. [page:2]

## Quiz

1. What is a stage? A collection of related jobs. [page:2]  
2. What is a job? A collection of steps run by an agent or server. [page:2]  
3. What are steps? The linear operations inside a job. [page:2]  
4. Why is this hierarchy useful? It makes execution easier to read and debug. [cite:43]  
5. What is the mental model? Stages organize, jobs execute, steps act. [page:2][cite:43]

---

# Module 6 — Agents and Pools

## Module goal

Teach execution context and where pipeline work actually runs. [web:297][page:2]

### Slide 1 — Agents
**Slide title:** Work runs somewhere real. [web:297]  
**Slide copy:** Azure Pipelines documentation includes agents and both Microsoft-hosted and self-hosted agent concepts as key operational topics. [web:297][page:1]  
**Narration:** “The pipeline is not abstract; it needs a machine context.” [cite:43]

### Slide 2 — Pool selection
**Slide title:** Jobs need a pool. [page:2]  
**Slide copy:** The YAML schema includes `pool` to define which pool is used for a job. [page:2]  
**Narration:** “Execution context is part of the pipeline definition, not only an infrastructure detail.” [cite:43]

### Slide 3 — Why this matters
**Slide title:** Environment affects behavior. [web:297]  
**Slide copy:** The learner should understand that build and deployment behavior can depend on the agent and pool context. [web:297][cite:43]  
**Narration:** “Where a job runs can shape what tools, shells, and capabilities exist.” [cite:43]

## Guided task

Show two jobs with different pool settings and ask the learner why the execution context might matter. [page:2][web:297]

## Hint flow

- Hint 1: Different pools may have different capabilities. [web:297]
- Hint 2: Execution context is visible in both UI and YAML. [page:2]

## Expected learner outcome

The learner should explain that agents and pools define where jobs run. [web:297][page:2]

## Quiz

1. What is an agent in simple terms? The execution context for pipeline work. [web:297]  
2. What does `pool` do? Chooses which pool a job uses. [page:2]  
3. Why does pool context matter? It affects how jobs run. [web:297][cite:43]  
4. Are agents a major Azure Pipelines concept? Yes. [web:297]  
5. What is the main lesson? Pipelines need real execution context. [cite:43]

---

# Module 7 — Variables, Parameters, and Triggers

## Module goal

Teach how pipelines become configurable and automated. [web:297][page:2]

### Slide 1 — Variables
**Slide title:** Pipelines need reusable values. [page:2]  
**Slide copy:** The YAML schema supports variables with name/value definitions, variable groups, and template-based variable definitions. [page:2]  
**Narration:** “Variables reduce repetition and centralize context.” [cite:43]

### Slide 2 — Parameters
**Slide title:** Runtime choices can be explicit. [web:297][page:2]  
**Slide copy:** Azure Pipelines documents runtime parameters as a core concept, and the schema supports `parameters` for runtime values. [web:297][page:2]  
**Narration:** “Parameters let the learner see that some behavior is chosen at run time rather than hardcoded.” [cite:43]

### Slide 3 — Triggers
**Slide title:** Runs can start automatically. [page:2]  
**Slide copy:** The YAML schema includes `trigger`, `pr`, and `schedules` for CI, pull-request, and scheduled execution behavior. [page:2]  
**Narration:** “Not every pipeline run begins with a manual click.” [cite:43]

## Guided task

Open a pipeline configuration and ask the learner to identify which values are static variables, which are runtime parameters, and what event triggers the run. [page:2][web:297]

## Hint flow

- Hint 1: Variables are usually persistent configuration values. [page:2]
- Hint 2: Triggers define when the pipeline starts. [page:2]

## Expected learner outcome

The learner should explain how variables, parameters, and triggers influence pipeline behavior. [page:2][web:297]

## Quiz

1. What are variables for? Reusable values in the pipeline. [page:2]  
2. What are parameters for? Runtime input values. [page:2][web:297]  
3. What does `trigger` control? CI execution behavior. [page:2]  
4. What does `pr` relate to? Pull-request-triggered runs. [page:2]  
5. What is the lesson? Pipelines can be both configurable and automated. [cite:43]

---

# Module 8 — Templates and Reuse

## Module goal

Teach reuse without hiding too much pipeline meaning. [web:297][page:2]

### Slide 1 — Reuse exists for a reason
**Slide title:** Teams repeat patterns. [web:297]  
**Slide copy:** Azure Pipelines documentation lists templates as a key concept, and the YAML schema supports stage, job, step, and variable templates. [web:297][page:2]  
**Narration:** “Templates exist because teams do not want to copy the same logic everywhere.” [cite:43]

### Slide 2 — Template scope
**Slide title:** Reuse at different levels. [page:2]  
**Slide copy:** The schema supports templates for stages, jobs, steps, and variables. [page:2]  
**Narration:** “Reuse can happen at more than one structural layer.” [cite:43]

### Slide 3 — Readability warning
**Slide title:** Do not over-hide pipeline intent. [cite:43][cite:202]  
**Slide copy:** Learners should understand that abstraction helps reuse, but too much abstraction can make debugging and learning harder. [cite:43][cite:202]  
**Narration:** “Reusable should not mean unreadable.” [cite:43]

## Guided task

Show a base pipeline and a template-based version, then ask the learner what is being reused and what remains visible in the main file. [page:2]

## Hint flow

- Hint 1: Look for repeated structure. [cite:43]
- Hint 2: Ask whether the main pipeline is still understandable. [cite:43]

## Expected learner outcome

The learner should explain why templates exist and why clarity still matters. [web:297][page:2][cite:43]

## Quiz

1. What major concept supports reuse in Azure Pipelines? Templates. [web:297]  
2. Can templates exist for jobs and stages? Yes. [page:2]  
3. What is one risk of too much abstraction? Harder debugging and weaker readability. [cite:43]  
4. Why are templates useful? They reduce repeated pipeline logic. [page:2]  
5. What is the lesson? Reuse should improve maintainability, not hide meaning. [cite:43]

---

# Module 9 — Environments and Deployment Jobs

## Module goal

Teach deployment-aware pipeline thinking. [web:297][page:2]

### Slide 1 — Environments
**Slide title:** Deployment targets should be explicit. [web:297][page:2]  
**Slide copy:** Azure Pipelines documentation includes environments as a key concept, and the YAML schema documents deployment jobs with target environment names. [web:297][page:2]  
**Narration:** “Deployments should have visible destinations, not mystery targets.” [cite:43]

### Slide 2 — Deployment jobs
**Slide title:** Deployment is a special kind of job. [page:2]  
**Slide copy:** The YAML schema defines `jobs.deployment` as a special type of job and supports environment targeting plus strategies like runOnce, rolling, and canary. [page:2]  
**Narration:** “This is where delivery becomes environment-aware.” [cite:43]

### Slide 3 — Visibility
**Slide title:** Deployment history should be visible. [web:301]  
**Slide copy:** Azure DevOps dashboards can include deployment-related widgets and status views to monitor delivery behavior. [web:301]  
**Narration:** “A deployment system should make rollout status observable.” [cite:43]

## Guided task

Show a simple deployment job targeting a staging environment and ask the learner which part of the YAML identifies the environment and strategy. [page:2]

## Hint flow

- Hint 1: Deployment jobs are not the same as generic jobs. [page:2]
- Hint 2: Environment naming helps connect code and deployment history. [page:2]

## Expected learner outcome

The learner should explain that deployment jobs target environments and can use different execution strategies. [page:2][web:297]

## Quiz

1. What is an environment used for here? A deployment target context. [web:297][page:2]  
2. What is a deployment job? A special job type for deployments. [page:2]  
3. Name one deployment strategy in the schema. `runOnce`, `rolling`, or `canary`. [page:2]  
4. Why do environments help? They make deployment intent more visible. [cite:43]  
5. What is the lesson? Deployment is a distinct part of pipeline design. [page:2]

---

# Module 10 — Capstone: Python App Azure Pipeline

## Module goal

Bring together the Azure DevOps shell, run history, YAML editing, stages, jobs, steps, pools, variables, and deployment behavior using the familiar Python app. [cite:200][cite:202][web:297][page:2]

## Capstone story

A team already has a Python app repository, but the Azure DevOps pipeline needs to be understood, improved, and rerun safely. [cite:200][web:297]  
The learner must navigate the Azure DevOps project, inspect the pipeline, understand the YAML, diagnose one controlled failure, make a correction, and verify a successful rerun. [web:284][web:297][page:2][cite:43]

## Capstone learner workflow

1. Open the Azure DevOps project shell. [web:284]  
2. Enter the Pipelines area and locate the Python app pipeline. [web:297][cite:200]  
3. Inspect recent run history. [web:301]  
4. Open the latest failed or unstable run. [web:297]  
5. Read the stage/job flow. [page:2]  
6. Open logs for the failing step. [web:297]  
7. Open `azure-pipelines.yml` and explain its stage/job/step structure. [page:2]  
8. Adjust one variable, parameter, trigger, or step. [page:2]  
9. Queue a new run. [web:297]  
10. Verify a successful build/test/deploy path and explain how the platform reflected the change. [web:297][web:301]

## Hints

- Hint 1: Start from the run history before changing YAML. [web:301][cite:43]
- Hint 2: The file explains the run, but the run tells you where to look first. [page:2][web:297]
- Hint 3: Execution context matters, so check the pool or environment when behavior is confusing. [web:297][page:2]
- Hint 4: Reuse and automation are useful only when the pipeline remains understandable. [cite:43]

## Expected success state

The learner can:
- navigate the Azure DevOps shell, [web:284]
- find and inspect a pipeline, [web:297]
- distinguish a pipeline from a run, [web:297]
- read stage/job/step structure, [page:2]
- interpret logs and run results, [web:297]
- explain agents, pools, variables, parameters, templates, and environments at a beginner level, [web:297][page:2]
- fix a controlled issue and rerun successfully. [cite:43][web:297]

## Capstone quiz

1. What area of Azure DevOps handles CI/CD? Pipelines. [web:297]  
2. What file defines the YAML pipeline? `azure-pipelines.yml`. [page:2]  
3. What are the three main execution layers taught here? Stages, jobs, and steps. [page:2]  
4. What chooses the pool for a job? `pool`. [page:2]  
5. What is the main course mental model? Azure DevOps provides the platform shell, and Azure Pipelines defines and runs the delivery workflow. [web:284][web:297]

# Lesson Production Notes

For early modules, spend more time on product shell orientation, pipeline-versus-run distinction, and status reading than on advanced YAML features. [web:284][web:297][cite:43]  
For middle modules, keep the UI-to-YAML connection visible so every visible run section has a corresponding YAML explanation. [page:2][cite:202]  
For later modules, increase realism with variables, parameters, triggers, templates, environments, and one controlled failure-and-rerun scenario. [web:297][page:2][cite:43]

# Final Standard

This Part 3 file should produce an Azure DevOps course that feels like operating a real delivery platform rather than reading abstract CI/CD notes. [cite:202][cite:43][web:284]  
The learner should finish comfortable navigating Azure DevOps, understanding Azure Pipelines, editing YAML, inspecting runs, and diagnosing failed delivery flows in a realistic mock interface. [web:297][page:2][cite:43]
