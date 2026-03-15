# DevOps Dojo — CI/CD Roadmap

> Note: This file explains how the CI/CD courses fit together across DevOps Dojo. Remove citation brackets before saving the production file. [cite:202]

## Purpose

This roadmap helps learners understand when to take Jenkins, Azure DevOps, and GitHub Actions, and what mental model each course is designed to teach. [web:270][web:297][web:309][cite:202]  
All three courses teach CI/CD, but they do not teach the exact same product experience or operating style. [web:270][web:284][web:309]

## Recommended order

The recommended learner order is:
1. Git [cite:95]
2. Docker [cite:200]
3. Kubernetes and/or Terraform depending on the learner’s path focus [cite:201][cite:202]
4. GitHub Actions [web:309][web:310]
5. Jenkins [web:270]
6. Azure DevOps. [web:284][web:297]

This order works because GitHub Actions is the most natural first CI/CD tool after repository and packaging fundamentals, Jenkins teaches deeper pipeline-centric operations, and Azure DevOps adds a broader enterprise delivery platform with project shell, dashboards, environments, and pipelines. [cite:95][cite:200][web:309][web:270][web:284][web:297]

## Mental models

### GitHub Actions
GitHub Actions is the best first CI/CD course when the learner already works in GitHub and needs to understand repository-triggered automation. [web:309][web:314]  
GitHub documents workflows as configurable automated processes defined in YAML and triggered by repository events through the `on` key. [web:310]  
This makes GitHub Actions ideal for learners who need a clear connection between push or pull request activity and automated build/test behavior. [web:310][web:314]

### Jenkins
Jenkins is the best next CI/CD course for learners who need a dedicated automation server mental model and want to understand pipelines as a standalone operational system. [web:270][web:286]  
Jenkins documents Pipeline as a core feature and centers pipeline execution around `Jenkinsfile`, stages, steps, and visible run behavior. [web:270][web:280]  
This makes Jenkins ideal for learners who need to understand classic CI/CD operations, stage-based debugging, and a tool-first delivery interface. [web:270][web:289]

### Azure DevOps
Azure DevOps is best for learners who need an enterprise platform mental model where repositories, dashboards, environments, and pipelines all live inside one broader product shell. [web:284][web:297][web:301]  
Microsoft documents Azure DevOps as a broader platform for source control, work tracking, and CI/CD, while Azure Pipelines provides the actual delivery workflow area with stages, jobs, steps, agents, environments, templates, variables, and triggers. [web:284][web:297][page:2]  
This makes Azure DevOps ideal for learners aiming at Microsoft-heavy or enterprise-oriented delivery environments. [web:284][cite:201]

## When to take which course

| Situation | Best course |
|---|---|
| “I use GitHub and want my first real CI/CD tool.” | GitHub Actions [web:309][web:314] |
| “I want to learn pipeline structure deeply with a dedicated CI server.” | Jenkins [web:270][web:286] |
| “I want to learn CI/CD inside a broader enterprise delivery platform.” | Azure DevOps [web:284][web:297] |
| “I want the easiest transition from Git concepts into CI/CD.” | GitHub Actions [cite:95][web:309] |
| “I want stronger stage-by-stage pipeline troubleshooting practice.” | Jenkins [web:270][web:289] |
| “I expect to work in Microsoft-aligned teams or Azure-heavy environments.” | Azure DevOps [cite:201][web:284][web:297] |

## Differences

| Tool | Primary identity | Definition style | Best first mental model |
|---|---|---|---|
| GitHub Actions | Repository-native workflow automation [web:309][web:314] | YAML workflow files in `.github/workflows` [web:320][web:310] | Repo event -> workflow run -> jobs -> steps [web:314][web:310] |
| Jenkins | Automation server with pipeline-centric execution [web:286][web:270] | `Jenkinsfile` with stages and steps [web:280][web:270] | Pipeline UI -> stages -> logs -> Jenkinsfile [web:289][web:280] |
| Azure DevOps | Broader software delivery platform with Pipelines inside it [web:284][web:297] | `azure-pipelines.yml` and platform-driven pipeline features [page:2][web:297] | Project shell -> pipeline -> run -> stage/job/step -> environment [web:284][web:297][page:2] |

## UI expectations across DevOps Dojo

Each CI/CD course should keep its own strong UI identity:
- GitHub Actions should feel like a GitHub repository with an Actions tab. [web:309][web:312]
- Jenkins should feel like a dedicated CI server with dashboard, run history, stage graph, and `Jenkinsfile` editing. [web:287][web:289][web:280]
- Azure DevOps should feel like a project workspace with Pipelines inside a larger enterprise platform shell. [web:284][web:297]

That separation matters because the learner should understand not only syntax differences, but also how each tool feels operationally in the real world. [cite:43][web:270][web:284][web:309]

## Suggested learning paths

### Path A — fastest CI/CD entry
Take GitHub Actions first after Git and Docker if the learner wants the fastest path into practical CI/CD automation. [cite:95][cite:200][web:309]  
Then take Jenkins for deeper pipeline thinking and Azure DevOps later for enterprise-platform understanding. [web:270][web:284]

### Path B — classic DevOps pipeline depth
Take Jenkins first if the learner wants to understand dedicated CI/CD server behavior, pipeline stages, console-driven troubleshooting, and `Jenkinsfile` structure in depth. [web:270][web:280][web:289]  
Then take Azure DevOps to understand platform-scale delivery, or GitHub Actions to compare repo-native automation patterns. [web:284][web:309]

### Path C — Azure and enterprise focus
Take Azure DevOps earlier if the learner is targeting Microsoft-oriented teams, enterprise delivery workflows, or Azure-heavy environments. [cite:201][web:284][web:297]  
Even in that path, Git and Docker should still come first so pipeline automation is built on solid repository and packaging knowledge. [cite:95][cite:200]

## Build order for DevOps Dojo

The recommended product build order for the CI/CD tracks is:
1. GitHub Actions [web:309]
2. Jenkins [web:270]
3. Azure DevOps. [web:284][web:297]

This build order is practical because GitHub Actions is the simplest repository-native CI/CD UI to validate early, Jenkins is the strongest pure pipeline simulator, and Azure DevOps is the broadest UI surface with the most product-shell complexity. [web:309][web:270][web:284][cite:202]

## Final Standard

This roadmap should help learners and product builders understand that CI/CD in DevOps Dojo is not one generic topic but three distinct operational experiences. [cite:202][cite:43][web:270][web:297][web:309]  
The learner should leave this roadmap knowing which CI/CD course to take first, why the courses are separated, and what kind of tool and workflow mindset each one develops. [web:270][web:284][web:309][cite:202]
