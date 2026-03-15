# DevOps Dojo — Master Roadmap

> Note: This file defines the full learner journey and internal build sequence across DevOps Dojo. Remove citation brackets before saving the production file. [cite:202]

## Purpose

This roadmap explains how all major DevOps Dojo courses fit together from beginner foundations to job-relevant delivery and platform workflows. [cite:43][cite:202]  
It also gives the product team a clean build order so each course can be designed, produced, and shipped with consistent structure and UI quality. [cite:202][cite:43]

## Core curriculum model

DevOps Dojo should teach in a layered progression:
1. operating system and terminal confidence, [cite:43]
2. version control and collaboration, [cite:95][cite:96]
3. packaging and containers, [cite:200]
4. infrastructure and orchestration, [cite:201][cite:202]
5. CI/CD and delivery platforms. [web:270][web:297][web:309]

Large topics should remain **separate courses** instead of being merged into giant tracks, because that keeps the learning cleaner and avoids bloated paths. [cite:202]  
Each course should keep the same production structure: blueprint, lesson-content file, and UI spec where interface complexity is high. [cite:202][cite:43]

## Recommended learner order

The recommended learner journey is:

1. **Linux** [cite:43]  
2. **Git** [cite:95][cite:96]  
3. **Docker** [cite:200]  
4. **Terraform** [cite:201]  
5. **Kubernetes** [cite:202]  
6. **Helm** [cite:202]  
7. **GitHub Actions** [web:309][web:310]  
8. **Jenkins** [web:270][web:280]  
9. **Azure DevOps** [web:284][web:297]

This order works because Linux and Git create command-line and repository confidence first, Docker introduces packaging, Terraform and Kubernetes introduce infrastructure and orchestration, Helm builds on Kubernetes, and the CI/CD tools come after learners already understand code, packaging, and deployment flow. [cite:43][cite:95][cite:200][cite:201][cite:202][web:309][web:270][web:297]

## Course roles

### Linux
Linux is the beginner foundation for terminal literacy, file navigation, command confidence, and basic operating-system reasoning that supports every later DevOps skill. [cite:43]  
It should feel like the learner’s first real operating environment rather than a generic theory class. [cite:43]

### Git
Git teaches repository awareness, staging, commit history, branches, remotes, integration, and recovery habits inside realistic DevOps repositories. [cite:95][cite:96]  
It should stay terminal-first so learners build real CLI confidence before moving into UI-heavy DevOps tools. [cite:96][cite:43]

### Docker
Docker teaches packaging judgment through Python app structure, Dockerfiles, build context, image optimization, multi-stage builds, and runtime safety. [cite:200][cite:202]  
It should feel editor-first and file-aware because packaging quality depends on how learners read and change project structure. [cite:200][web:10]

### Terraform
Terraform teaches infrastructure as code with an Azure-focused path using file-based configuration, initialization, plan/apply thinking, variables, outputs, modules, and safe infrastructure change review. [cite:201][web:262][web:181]  
It should feel like careful infrastructure authoring, not just command repetition. [web:262][cite:43]

### Kubernetes
Kubernetes teaches clusters, nodes, pods, Services, YAML, self-healing, inspection, and AKS-oriented orchestration using the familiar Python app. [cite:202]  
It should begin visual-first, with cluster understanding before heavy terminal or YAML work. [cite:202]

### Helm
Helm should remain a separate follow-on course after Kubernetes because it adds chart structure, values, releases, upgrades, and rollback workflows on top of Kubernetes concepts. [cite:202][web:247][web:258]  
It should teach packaging and release management rather than re-teaching Kubernetes from scratch. [web:247][cite:202]

### GitHub Actions
GitHub Actions teaches repository-native automation where events trigger workflows, workflows run jobs, and jobs execute steps defined in YAML under `.github/workflows`. [web:309][web:310][web:320]  
It is the easiest first CI/CD course for learners who already understand Git and want a direct path from repo activity to automation. [cite:95][web:314]

### Jenkins
Jenkins teaches dedicated pipeline-centric CI/CD thinking through dashboards, run history, stage graphs, `Jenkinsfile`, logs, and failure-driven debugging. [web:286][web:270][web:280][web:289]  
It should feel like operating a real CI server with a strong mock UI rather than only editing pipeline code. [cite:202][cite:43]

### Azure DevOps
Azure DevOps teaches enterprise delivery workflow inside a broader project shell with Pipelines, dashboards, environments, agent pools, and YAML-defined delivery runs. [web:284][web:297][web:301]  
It should stay Pipelines-first for the main path, while still showing the larger Azure DevOps platform context. [web:284][cite:202]

## CI/CD branch logic

DevOps Dojo should treat CI/CD as **three separate experiences**, not one generic course:
- GitHub Actions for repo-native automation, [web:309][web:314]
- Jenkins for dedicated automation-server workflow, [web:270][web:286]
- Azure DevOps for platform-centric enterprise delivery. [web:284][web:297]

This separation matters because each tool teaches a different operational mental model and a different product interface experience. [cite:43][cite:202]  
Learners should understand not only the syntax differences, but also how each tool feels when used in real engineering work. [cite:43][web:309][web:270][web:284]

## UI identity by course

Each major course should keep a distinct UI identity:
- Linux and Git should feel terminal-real, [cite:96][cite:43]
- Docker and Terraform should feel editor-first, [cite:200][cite:201][cite:202]
- Kubernetes should use visual cluster simulation plus YAML and terminal inspection, [cite:202]
- Helm should use chart explorer plus release operations, [web:247][web:258]
- Jenkins should use a mock Jenkins dashboard and pipeline UI, [web:287][web:289]
- Azure DevOps should use a project-shell product UI with Pipelines inside it, [web:284][web:297]
- GitHub Actions should use a repository UI with the Actions tab as the main learning surface. [web:309][web:312]

This keeps the learning memorable and job-relevant because learners associate the right workflow with the right product environment. [cite:43][cite:202]

## Shared capstone continuity

Where possible, DevOps Dojo should reuse the same **Python application** across Docker, Kubernetes, Helm, Jenkins, Azure DevOps, and GitHub Actions so learners spend more energy understanding DevOps workflow than learning a new codebase each time. [cite:200][cite:202]  
Terraform should stay Azure-focused so the infrastructure path aligns with the broader Azure continuity already established in the platform. [cite:201]

## Internal file structure

Use this standard structure for each course:

- `course-blueprint.md` = strategy, module architecture, product direction. [cite:202]
- `lesson-content.md` = implementation-ready teaching copy, tasks, hints, quizzes. [cite:202][cite:43]
- `ui-spec.md` = detailed interaction and screen behavior when the course needs a complex simulated product interface. [cite:202]

This keeps curriculum planning, content production, and UI implementation separated cleanly for your team. [cite:202][cite:43]

## Product build order

The recommended internal build order is:

1. Linux [cite:43]  
2. Git [cite:95][cite:96]  
3. Docker [cite:200]  
4. Terraform [cite:201]  
5. Kubernetes [cite:202]  
6. Helm [cite:202]  
7. GitHub Actions [web:309]  
8. Jenkins [web:270]  
9. Azure DevOps. [web:284][web:297]

This build order is practical because it starts with the simplest foundational interfaces, then moves into container and infrastructure experiences, then into the more complex CI/CD product simulations. [cite:43][cite:200][cite:201][cite:202]  
Among the CI/CD tools specifically, GitHub Actions is the lightest repository-native experience to validate first, Jenkins is the strongest dedicated pipeline simulator, and Azure DevOps has the broadest product-shell complexity. [web:309][web:270][web:284][cite:202]

## Folder tree

A clean long-term structure looks like this:

```text
curriculum/
  devops-dojo-master-roadmap.md

  linux/
    course-blueprint.md
    lesson-content.md

  git/
    course-blueprint.md
    lesson-content.md

  docker/
    course-blueprint.md
    lesson-content.md

  terraform/
    course-blueprint.md
    lesson-content.md

  kubernetes/
    course-blueprint.md
    lesson-content.md

  helm/
    course-blueprint.md
    lesson-content.md

  github-actions/
    course-blueprint.md
    lesson-content.md
    ui-spec.md

  jenkins/
    course-blueprint.md
    lesson-content.md
    ui-spec.md

  azure-devops/
    course-blueprint.md
    lesson-content.md
    ui-spec.md
