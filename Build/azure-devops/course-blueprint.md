# DevOps Dojo — Azure DevOps Course Blueprint

> Note: This is the Azure DevOps course blueprint file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This course teaches Azure DevOps as a **real delivery platform**, not just a YAML syntax lesson. [web:284][web:297]  
Microsoft documents Azure DevOps as a platform for software collaboration through source control, work tracking, and continuous integration and delivery, so the course should reflect that broader product identity while teaching Pipelines first. [web:284]  
The primary learning path in this course should be **Azure Pipelines**, because Azure Pipelines is the documented CI/CD area that covers agents, jobs, stages, tasks, templates, triggers, environments, runtime parameters, and deployment workflows. [web:297][page:2]

## Why Azure DevOps matters

Azure Pipelines is designed to implement CI/CD for many app and platform types, and Microsoft’s documentation explicitly positions it as a build, deploy, and test system for many ecosystems. [web:297][page:1]  
That makes Azure DevOps a strong follow-on course after Git, Docker, Terraform, and Jenkins, because learners can then connect repositories, build/test flows, artifacts, deployments, and Azure-focused operational thinking in one interface. [cite:95][cite:200][cite:201][web:284]  
The course should use the familiar Python application and Azure-oriented continuity already present in DevOps Dojo so the learner focuses on delivery flow instead of learning a brand-new app. [cite:200][cite:201][cite:202]

## Learning philosophy

The course should be **interface-first, workflow-first, and YAML-second**. [cite:202][cite:43]  
The learner should first understand what they are seeing in the Azure DevOps UI, then understand what the pipeline is doing, and only then edit the `azure-pipelines.yml` file that controls that behavior. [cite:202][web:297][page:2]  
This matches your existing teaching pattern where learners first build a visual mental model and only then move into the actual configuration syntax. [cite:202][cite:43]

## Product scope

The Azure DevOps course should present the wider product shell with navigation areas like Boards, Repos, Pipelines, Test Plans, and Artifacts, but the main curriculum should center on Pipelines first. [web:284]  
That scope keeps the product realistic without trying to fully teach every Azure DevOps area in one course. [cite:202][cite:43]  
Optional later expansions can teach Boards dashboards, Artifacts, or deeper release governance once the Pipelines core is stable. [web:301][web:303][cite:202]

## UI Strategy

The mock interface should feel like a polished Azure DevOps product, with:
- a project-based shell, [web:284]
- a left navigation menu, [cite:202]
- a Pipelines-focused workspace, [web:297]
- YAML editing for pipeline-as-code, [page:2]
- run history, logs, stage/job visualization, [web:297]
- dashboards or widgets for build/deployment visibility. [web:301][web:303]

The course should visibly connect:
1. repository and branch context, [web:297]
2. pipeline definition, [page:2]
3. run execution, [web:297]
4. agent/pool context, [web:297][page:2]
5. environment or deployment context, [page:2]
6. final success or failure state. [web:297]

## UX Design Prompt

Design the Azure DevOps learning interface as a dark, modern, enterprise-grade mock application that feels close to the real Azure DevOps product while staying simplified for learning. [cite:202][cite:43]  
The shell should look like a real team project workspace rather than a standalone code editor. [web:284]  
The experience should feel structured, clean, and operational, with visible project context, pipeline lists, run history, YAML editing, logs, and environment/deployment status. [web:297][web:301]

## Core layout

The Azure DevOps learning product should use four core zones:

1. **Top bar**  
   Include organization, project name, lesson breadcrumb, mission status, learner progress, and quick actions like Run Pipeline, Save YAML, Queue Run, and Reset. [cite:202][cite:43]

2. **Left navigation**  
   Include Overview, Boards, Repos, Pipelines, Test Plans, Artifacts, Environments, Agent Pools, and Project Settings. [web:284][web:297]  
   Only Pipelines-related items should be fully interactive in early lessons; others should exist as lightly visible product context. [cite:202]

3. **Main workspace**  
   Switch between Pipeline list, Run history, Pipeline run details, Stage/job visualization, YAML editor, Variables/Parameters, Agent/Pool view, Environment view, and Dashboard widgets. [web:297][page:2][web:301]

4. **Right teaching panel**  
   Show narration, task guidance, hints, common mistakes, and quiz prompts. [cite:43][cite:202]

## Course structure

Recommended module flow:

1. What Azure DevOps is. [web:284]  
2. Azure DevOps product navigation and project shell. [web:284]  
3. What Azure Pipelines is. [web:297]  
4. Pipeline runs, history, and execution states. [web:297][web:301]  
5. YAML pipeline basics. [page:2]  
6. Jobs, stages, and steps. [page:2]  
7. Agents, pools, and execution context. [web:297][page:2]  
8. Variables, parameters, triggers, and templates. [web:297][page:2]  
9. Environments and deployment jobs. [page:2][web:297]  
10. Capstone using the Python app. [cite:200][cite:202]

## Teaching sequence rule

Each lesson should begin with **what is visible in the Azure DevOps product UI**, then move into **what the pipeline definition means**, then move into **what the learner changes**, and finally show the **resulting run behavior**. [cite:202][cite:43][web:297]  
The learner should always see the connection between YAML, run state, and platform behavior. [page:2][web:297]

## Capstone direction

Use the same Python application from Docker, Jenkins, and Kubernetes continuity so the learner focuses on delivery behavior, not a new codebase. [cite:200][cite:202]  
The capstone should require the learner to:
- open the Azure DevOps project, [web:284]
- locate the pipeline, [web:297]
- inspect run history, [web:301]
- read and edit `azure-pipelines.yml`, [page:2]
- run build/test/deploy stages, [web:297][page:2]
- inspect logs and failure points, [web:297]
- fix one controlled pipeline problem, [cite:43]
- rerun and verify success. [web:297]

## Content standards

The course should feel like a **real Azure DevOps apprenticeship**. [cite:43]  
Use genuine Azure DevOps terms like project, pipeline, run, stage, job, task, agent pool, environment, trigger, variable, parameter, template, dashboard, and deployment. [web:284][web:297][page:2][web:301]  
Keep the shell realistic, but strip away admin-heavy complexity that does not help beginners learn the delivery workflow. [cite:43][cite:202]

## Final Standard

This blueprint should produce an Azure DevOps course that is visually convincing, Azure-relevant, operationally realistic, and tightly integrated with the rest of DevOps Dojo. [cite:202][cite:201][web:284]  
The learner should finish the course comfortable navigating the Azure DevOps project shell, understanding Azure Pipelines runs, editing YAML, reading logs, using agents and environments, and diagnosing failed CI/CD flows. [web:297][page:2][cite:43]
