# DevOps Dojo — GitHub Actions Course Blueprint

> Note: This is the GitHub Actions course blueprint file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This course teaches GitHub Actions as a **repository-native CI/CD platform** where automation lives alongside code. [web:309][web:314]  
GitHub documents Actions as a way to automate, customize, and execute development workflows directly in a repository, so the course should feel tightly connected to commits, pull requests, branches, and workflow runs. [web:309][web:314]  
The course should come after Git and Docker, because workflow automation makes more sense once the learner already understands repositories, branching, and app packaging. [cite:95][cite:200]

## Why GitHub Actions matters

GitHub Actions workflows are defined in YAML and are made up of one or more jobs, which GitHub documents clearly in its workflow syntax reference. [web:310]  
Workflow triggers are defined with `on`, and jobs contain steps that run scripts or actions, which makes GitHub Actions a strong beginner-friendly CI/CD model with visible cause-and-effect between repository events and automation behavior. [web:310][web:314]  
GitHub also positions Actions as supporting many languages and integrations, plus a marketplace of reusable actions, which makes it useful for teaching reusable automation patterns. [web:311][web:315]

## Learning philosophy

The course should be **repo-first, workflow-second, YAML-third**. [cite:202][cite:43]  
The learner should first understand what happened in the repository, then what workflow triggered, then what the workflow file is doing, and only then edit `.github/workflows/*.yml`. [web:314][web:310][cite:202]  
This preserves your DevOps Dojo pattern of visible mental model first and syntax second. [cite:202][cite:43]

## UI Strategy

The mock interface should feel like a realistic GitHub repository with the Actions tab as the primary learning surface. [web:309][web:312]  
The course should show:
- repository overview, [web:309]
- workflow list, [web:312]
- run history, [web:314]
- run detail pages, [web:311]
- live logs, [web:311]
- workflow YAML editor, [web:310]
- reusable action and Marketplace awareness at later stages. [web:311][web:315]

## Core layout

The product should use:
1. top repo bar with repo name, branch, lesson progress, and quick actions, [cite:202]
2. left repository navigation with Code, Pull Requests, Actions, Settings, and Packages, [web:309][cite:202]
3. main workspace switching between workflow list, run history, run detail, YAML editor, and Marketplace/reuse view, [web:312][web:311]
4. right teaching panel with narration, hints, tasks, and mistakes to watch for. [cite:43][cite:202]

## Course structure

Recommended module flow:
1. What GitHub Actions is. [web:309]
2. Repository events and workflow triggers. [web:310][web:314]
3. Workflow file location and structure. [web:320][web:310]
4. Jobs and steps. [web:310]
5. Runners and execution context. [web:309]
6. Logs and failure diagnosis. [web:311]
7. Variables, secrets, and tokens. [web:322][web:319]
8. Reusable actions and Marketplace awareness. [web:311][web:315]
9. Workflow reuse and modularity. [web:315][web:317]
10. Capstone with the Python app. [cite:200][cite:202]

## Capstone direction

Use the same familiar Python application used in Docker, Jenkins, and Azure-focused paths so the learner can focus on workflow automation rather than learning a new project. [cite:200][cite:202]  
The capstone should require the learner to inspect a failed workflow run, read the YAML, change a trigger or step, rerun the workflow, and confirm a successful build/test flow inside the mock GitHub interface. [web:314][web:310][web:311]

## Final Standard

This blueprint should produce a GitHub Actions course that feels realistic, repository-native, visually clear, and tightly connected to modern CI/CD workflows. [web:309][cite:202][cite:43]  
The learner should finish comfortable with workflow triggers, jobs, steps, runners, logs, and the relationship between repository events and automation behavior. [web:310][web:314][web:311]
