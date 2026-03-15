# DevOps Dojo — Azure DevOps UI Spec

> Note: This file defines the interactive product and design behavior for the Azure DevOps course experience. Remove citation brackets before saving the production file. [cite:202]

## Product Purpose

This file translates the Azure DevOps course blueprint and lesson-content plan into a build-ready UI specification for the DevOps Dojo product. [cite:202][cite:43]  
The Azure DevOps experience should feel like a realistic mock of a team project workspace, with a broader Azure DevOps shell visible and Azure Pipelines as the primary operational learning surface. [web:284][web:297]  
The learner should feel like they are operating a real delivery platform, not toggling between screenshots and a text editor. [cite:43]

## Core UX Principle

The interface should always teach through **visible cause and effect**:
1. the learner opens a project or pipeline screen, [web:284][web:297]
2. the learner sees status, history, or configuration, [web:301][page:2]
3. the learner opens `azure-pipelines.yml` or a related configuration panel, [page:2]
4. the learner edits or queues a run, [web:297]
5. the learner sees the result reflected in run history, stage/job flow, logs, and dashboard widgets. [web:301][web:303][page:2]

The UI should never start with raw YAML alone. [cite:43]  
It should progressively reveal the product shell, run history, execution graph, variables, and deployment context in sync with the lesson flow. [cite:202][cite:43]

## Visual Direction

The interface should use a dark, enterprise-style design with clean spacing, precise status colors, restrained motion, and a polished Azure-like product feel. [cite:202][cite:43]  
The overall structure should resemble a real project workspace, with navigation for multiple product areas and a content area that changes based on the selected Azure DevOps function. [web:284]  
The course should not attempt a pixel-perfect clone of Azure DevOps, but it should feel believable enough that the learner recognizes the real product concepts later. [cite:43][cite:202]

## Layout Architecture

Use a four-zone layout:

### 1. Top application bar
Include:
- organization and project name, [web:284]
- current lesson title, [cite:202]
- breadcrumb path such as `Project / Pipelines / python-api-ci / Run #48`, [cite:202]
- learner progress, [cite:43]
- quick actions like Save YAML, Queue Pipeline, Rerun Failed Stage, Reset Lesson State. [cite:202]

### 2. Left navigation
The left navigation should include:
- Overview, [web:284]
- Dashboards, [web:301][web:303]
- Boards, [web:284]
- Repos, [web:284]
- Pipelines, [web:297]
- Environments, [web:297][page:2]
- Agent Pools, [web:297]
- Test Plans, [web:284]
- Artifacts, [web:284]
- Project Settings. [web:284]

Only Pipelines, Dashboards, Environments, and Agent Pools need meaningful interactivity in early lessons. [cite:202]  
The rest should remain visible as real-product context. [cite:43]

### 3. Main workspace
The main workspace should switch between:
- Pipeline list mode, [web:297]
- Run history mode, [web:301]
- Run detail mode, [web:297]
- Stage/job/step visualization mode, [page:2]
- YAML editor mode, [page:2]
- Variables and parameters mode, [page:2]
- Agent/pool view, [web:297]
- Environment/deployment view, [page:2]
- Dashboard widgets mode. [web:301][web:303]

### 4. Right teaching panel
The right-side panel should contain:
- narrated explanation, [cite:43]
- “what you are seeing” guidance, [cite:202]
- hints, [cite:43]
- common mistakes, [cite:43]
- task checklist, [cite:202]
- quizzes and reflection prompts. [cite:202]

## Main Screens

### Project Overview screen
This screen should introduce the Azure DevOps shell. [web:284]  
It should show a simplified project homepage with recent activity, quick links to Repos and Pipelines, and a delivery-oriented widget area. [web:284][web:301]  
The goal is orientation, not deep interaction. [cite:43]

### Pipeline List screen
This should be the main entry point for learning Azure Pipelines. [web:297]  
It should show:
- pipeline names, [cite:202]
- last run status, [web:301]
- recent branch, [cite:202]
- run count or recent activity, [cite:202]
- queue/run action, [web:297]
- favorite or pin action for important pipelines. [cite:202]

Starter pipelines should include:
- `python-api-ci`, [cite:200]
- `frontend-build`, [cite:95]
- `infra-validation`, [cite:95]
- `deploy-staging`, [cite:43]
- `nightly-regression`. [cite:43]

Only `python-api-ci` should be fully interactive in early lessons. [cite:200][cite:202]

### Run History screen
This screen should display previous pipeline executions in a clean table or stacked card layout. [web:301]  
Each run row should include:
- run number, [cite:202]
- branch, [cite:202]
- commit message summary, [cite:202]
- author, [cite:202]
- timestamp, [cite:202]
- duration, [cite:202]
- status. [web:301]

The run history should make it easy to compare a failed run with the latest successful run. [cite:43][cite:202]

### Run Detail screen
This screen should open when the learner selects a run. [web:297]  
It should show:
- run header with status and branch, [web:297]
- stage list or stage flow, [page:2]
- jobs inside the selected stage, [page:2]
- steps inside the selected job, [page:2]
- log panel or expandable step output, [web:297]
- rerun or queue buttons. [web:297]

The selected failed step should automatically open its logs in error scenarios. [cite:202][cite:43]

### YAML Editor screen
The editor should focus on `azure-pipelines.yml` and feel safer than a blank code editor. [page:2][cite:202]  
It should include:
- syntax highlighting, [cite:202]
- line numbers, [cite:202]
- block highlighting for `trigger`, `pool`, `variables`, `stages`, `jobs`, `steps`, and `parameters`, [page:2]
- collapsible regions, [cite:202]
- preview of resulting stage/job structure, [cite:202]
- validation panel for structure errors or missing pieces. [cite:202]

The editor should visually connect YAML structure to the run UI so the learner never feels the file and platform are unrelated. [page:2][cite:43]

### Variables and Parameters screen
This screen should provide a guided, form-like view over the relevant YAML concepts. [page:2]  
It should distinguish:
- persistent variables, [page:2]
- runtime parameters, [web:297][page:2]
- trigger configuration such as CI, PR, and schedules. [page:2]

This screen should not replace YAML learning. [cite:43]  
It should act as a bridge between visible UI concepts and the actual file structure. [cite:202]

### Agent Pools screen
This view should introduce execution context without deep infrastructure complexity. [web:297]  
It should show:
- Microsoft-hosted versus self-hosted concept cards, [web:297][page:1]
- job-to-pool mapping examples, [page:2]
- current selected pool for the active pipeline, [page:2]
- capability notes at a beginner level. [cite:202]

### Environments screen
This screen should explain where deployment jobs go and how environment history matters. [web:297][page:2]  
It should show:
- environment cards such as Dev, Staging, and Production, [cite:202]
- recent deployment status, [web:301]
- current environment target from the selected deployment job, [page:2]
- strategy label such as `runOnce`, `rolling`, or `canary`. [page:2]

### Dashboard screen
Use dashboards as a monitoring and visibility layer rather than the first teaching surface. [web:301][web:303]  
The dashboard should include widgets such as:
- Build History, [web:301]
- Deployment Status, [web:301]
- Release-oriented status or test/deployment widgets, [web:301]
- quick monitoring cards. [web:303]

This screen should teach learners that delivery systems need monitoring, not just configuration. [cite:43]

## Status System

Use a consistent run and step status language:
- Queued, [cite:202]
- Running, [cite:202]
- Succeeded, [cite:202]
- Partially succeeded or warning state, [cite:202]
- Failed, [cite:202]
- Canceled. [cite:202]

Suggested mapping:
- Queued = muted blue with timer icon, [cite:202]
- Running = animated blue pulse, [cite:202]
- Succeeded = green check, [cite:202]
- Warning/partial = amber triangle, [cite:202]
- Failed = red error icon, [cite:202]
- Canceled = gray stop icon. [cite:202]

Every pipeline row, run card, stage badge, and step badge should use the same logic. [cite:43][cite:202]

## Interaction Patterns

### Pipeline list interactions
- Clicking a pipeline opens Run History. [cite:202]
- Clicking Queue opens a run configuration sheet. [web:297]
- Clicking the more menu shows View YAML, View Runs, Pin Pipeline, and Reset Demo State. [cite:202]

### Run interactions
- Clicking a run opens Run Detail. [web:297]
- Clicking a stage focuses the jobs within that stage. [page:2]
- Clicking a job opens its steps and logs. [page:2]
- Clicking a failed step auto-scrolls to the first highlighted error line. [cite:202]

### YAML interactions
- Clicking a structural block highlights the corresponding run-area section. [page:2][cite:202]
- Saving YAML updates a predicted stage flow before queuing the run. [cite:202]
- Queue after save should animate through Queued -> Running -> Final State. [cite:202]

## Lesson Sync Behavior

The UI must sync with the lesson system:
- when the lesson explains the product shell, highlight the left navigation and project context, [web:284][cite:202]
- when the lesson explains run history, highlight recent runs and status differences, [web:301]
- when the lesson explains stages/jobs/steps, animate the execution hierarchy, [page:2]
- when the lesson explains `pool`, highlight the agent/pool section in both YAML and run detail, [page:2][web:297]
- when the lesson explains a failure, highlight the failed step and the relevant YAML block. [cite:43][cite:202]

This synchronized behavior should be treated as a product requirement, not a nice-to-have. [cite:43][cite:202]

## Screen States

Every major screen should support:
- empty state, [cite:202]
- first-time guidance state, [cite:202]
- loading state, [cite:202]
- healthy state, [cite:202]
- warning state, [cite:202]
- failed state, [cite:202]
- locked-future-feature state. [cite:202]

Examples:
- Pipeline list empty state: “No pipelines yet — create or import your first pipeline.” [web:297][cite:202]
- Run loading state: queued first, then running status with live stage progression. [cite:202]
- Run failed state: failed step selected and logs panel opened automatically. [cite:202][cite:43]

## Capstone UI Requirements

The capstone should use the familiar Python app and one main Azure Pipeline called `python-api-ci`. [cite:200][cite:202]  
The learner must be able to:
- locate the pipeline, [web:297]
- inspect recent runs, [web:301]
- open a failed run, [web:297]
- inspect stage/job/step structure, [page:2]
- open logs for the failing step, [web:297]
- edit `azure-pipelines.yml`, [page:2]
- queue a rerun, [web:297]
- confirm a healthy deployment path. [page:2][web:301]

The capstone must visually show the full flow from product shell to final run state so the learner feels the complete Azure DevOps delivery loop. [web:284][web:297][cite:43]

## Frontend Implementation Notes

The interface should feel app-like and responsive rather than like a slideshow wrapped around screenshots. [cite:43][cite:202]  
Preferred behaviors:
- sticky right teaching panel, [cite:202]
- smooth transitions between Pipeline List, Run Detail, and YAML Editor, [cite:202]
- preserved scroll state when moving between run details and logs, [cite:202]
- subtle stage/job completion animation, [cite:202]
- keyboard shortcuts for Save, Queue, Open Logs, and Compare Runs. [cite:202]

Do not attempt to simulate the full enterprise surface of Azure DevOps such as every permissions page, every work item customization flow, or every admin policy. [web:284][cite:43]  
Keep the mock focused on pipeline literacy, product orientation, run debugging, YAML understanding, environments, and beginner-safe delivery operations. [web:297][page:2][cite:43]

## Copy Style

All UI copy should sound calm, precise, and professional. [cite:43]  
Use real Azure DevOps terms such as Pipeline, Run, Stage, Job, Step, Agent, Pool, Environment, Trigger, Variable, Parameter, Template, Dashboard, and Deployment. [web:297][page:2][web:301]  
Avoid playful fantasy wording inside the product shell because the learner should feel they are operating a real platform. [cite:43]

## Final Standard

This UI spec should produce an Azure DevOps learning experience that looks believable, feels interactive, and teaches through real product behavior rather than abstract CI/CD explanation. [cite:202][cite:43][web:284]  
The final product should make the learner comfortable with project navigation, pipeline runs, YAML structure, pools, environments, dashboards, and failure diagnosis inside a realistic Azure DevOps mock interface. [web:297][page:2][web:301][cite:43]
