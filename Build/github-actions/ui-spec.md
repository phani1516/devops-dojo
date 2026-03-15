# DevOps Dojo — GitHub Actions UI Spec

> Note: This file defines the interactive product and design behavior for the GitHub Actions course experience. Remove citation brackets before saving the production file. [cite:202]

## Product Purpose

This file translates the GitHub Actions blueprint and lesson-content plan into a build-ready UI specification for DevOps Dojo. [cite:202][cite:43]  
The GitHub Actions experience should feel like a real GitHub repository with the Actions tab as the main automation workspace. [web:309][web:312]  
The learner should feel like repository events, workflow files, workflow runs, and logs all belong to one coherent product experience. [web:314][web:311]

## Core UX Principle

Teach through visible cause and effect:
1. the learner sees a repository event or workflow list, [web:314][web:312]
2. the learner opens a run, [web:311]
3. the learner inspects jobs and steps, [web:310]
4. the learner edits workflow YAML, [web:320]
5. the learner reruns and sees the new outcome. [web:311]

## Layout Architecture

Use four main zones:

### 1. Top repo bar
Include repo name, branch selector, lesson title, progress, and quick actions like Save Workflow, Re-run, and Reset Demo State. [cite:202]

### 2. Left repo navigation
Include Code, Issues, Pull Requests, Actions, Packages, Security, and Settings, with Actions highlighted for this course. [web:309][cite:202]

### 3. Main workspace
Switch between:
- workflow list, [web:312]
- run history, [web:314]
- run details with jobs and steps, [web:311]
- logs panel, [web:311]
- workflow YAML editor, [web:320]
- Marketplace/reuse awareness screen. [web:311][web:315]

### 4. Right teaching panel
Show narration, hints, tasks, and common failure guidance. [cite:43][cite:202]

## Main Screens

### Workflow List
Show workflow name, last run status, trigger type, recent branch, and quick-run action. [web:312][web:314]  
Starter workflows should include `python-ci`, `docker-build`, `lint-and-test`, and `nightly-checks`, but only `python-ci` needs full interactivity early on. [cite:200][cite:202]

### Run Detail
Show run header, event trigger, commit summary, jobs, steps, and status badges. [web:314][web:311][web:310]  
A failed step should auto-expand its logs by default in error scenarios. [cite:202][cite:43]

### Workflow YAML Editor
The editor should focus on `.github/workflows/*.yml` files and visually highlight `name`, `on`, `jobs`, `runs-on`, and `steps`. [web:320][web:310]  
It should include syntax highlighting, line numbers, inline explanations, and a predicted execution preview before save. [cite:202]

### Reuse / Marketplace View
This screen should explain the difference between running shell commands directly and using reusable actions from the ecosystem. [web:311][web:315]  
It should be informative, not a full marketplace clone. [cite:43]

## Status System

Use a consistent status language:
- Queued, [cite:202]
- In progress, [cite:202]
- Succeeded, [cite:202]
- Failed, [cite:202]
- Canceled. [cite:202]

Use the same meaning for workflow rows, run cards, jobs, and steps so the learner never has to reinterpret status semantics. [cite:43][cite:202]

## Interaction Patterns

- Clicking a workflow opens its run history. [web:312]
- Clicking a run opens job and step details. [web:311]
- Clicking a failed step opens logs. [web:311]
- Clicking a YAML block highlights the corresponding workflow run area when relevant. [cite:202]
- Saving YAML and rerunning should animate from queued to running to final state. [cite:202]

## Lesson Sync Behavior

When the lesson explains triggers, highlight the `on` block and the visible event label in the run header. [web:310][cite:202]  
When the lesson explains jobs and steps, highlight the YAML and the run detail hierarchy together. [web:310][cite:202]  
When the lesson explains failure diagnosis, highlight the failed step and the first relevant error line in logs. [web:311][cite:43]

## Capstone UI Requirements

The capstone should use a Python repository and a `python-ci` workflow. [cite:200][cite:202]  
The learner must be able to open the Actions tab, inspect a failed run, read the YAML, change a step or trigger, rerun the workflow, and verify success in the same repository interface. [web:312][web:311][web:320]

## Final Standard

This UI spec should produce a GitHub Actions learning experience that feels realistic, repository-native, and tightly connected to how modern teams automate work inside GitHub. [web:309][web:314][cite:202]  
The final product should make the learner comfortable with workflow files, triggers, runs, jobs, steps, logs, and reusable actions inside a believable mock GitHub UI. [web:310][web:311][web:315][cite:43]
