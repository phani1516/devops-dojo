# DevOps Dojo — Kubernetes Learning Path Master File

> Note: This version includes inline citations for review in chat. Remove citation brackets before saving the final product file.

## Goal

Design the **Kubernetes** learning path for DevOps Dojo using the same guided-learning philosophy, audio narration model, hint system, lesson progression, quiz style, badges, XP, and responsive shell already established for the Linux, Git, Terraform, and Docker paths. [cite:43]  
This path must be **AKS-focused**, reuse the learner’s existing **Python application** from the Docker path, and teach Kubernetes in a way that starts with system intuition before terminal fluency. [cite:202][page:2][cite:200]  
The course should feel like a guided instructor sitting beside the learner in a professional operations workspace, explaining what the cluster is, why it behaves the way it does, and how real engineers inspect and operate it. [cite:43]

## Product Direction

Make Kubernetes a **concept-first, editor-supported, terminal-real** learning experience. [cite:202]  
Do **not** start with `kubectl` commands alone, because beginners first need to understand clusters, nodes, pods, deployments, services, and self-healing behavior before commands feel meaningful. [cite:202][page:2][page:1]  
The Kubernetes path should therefore have two learning phases inside one product experience:

1. **Cluster intuition** — animated slides and interactive visuals showing control plane, nodes, pods, services, namespaces, and failure scenarios. [cite:202][page:2][page:1]  
2. **Real operations** — YAML editing, `kubectl` workflows, rollout inspection, logs, describe output, and debugging in an AKS-oriented environment. [web:211][file:27][page:2]

## Why AKS

AKS is Microsoft’s managed Kubernetes service for deploying and operating containerized applications at scale, which makes it a strong fit for the Azure direction already established in DevOps Dojo. [page:2][cite:201]  
AKS still exposes the same core Kubernetes mental model learners need: control plane, nodes, pods, node pools, namespaces, and standard resource workflows. [page:2]  
That makes AKS the best product choice because it gives cloud relevance without losing transferable Kubernetes understanding. [page:2][cite:202]

## Core Mental Model

Teach Kubernetes as a system that constantly tries to maintain **desired state**. [page:1]  
A learner should come away understanding that:
- the **control plane** manages orchestration behavior and cluster decisions [page:2]
- **nodes** are the machines that run workloads [page:2]
- **pods** are the units that run one or more containers with shared network and storage context [page:2]
- **Deployments** try to maintain the requested number of pods [page:1]
- **Services** route traffic to healthy pods and stop routing to failed ones [page:1]
- when containers fail, Kubernetes can restart them; when pods fail under controllers, Kubernetes can replace them; and when nodes fail, workloads can be rescheduled depending on the workload and cluster conditions. [page:1]

## Best UI

Use a **four-part Kubernetes workspace**:

- Left: curriculum rail plus compact cluster explorer for namespaces, deployments, pods, services, and node pools. [web:209][web:212][page:2]
- Center top: YAML editor for manifests and later troubleshooting edits. [web:128][web:209]
- Center bottom: integrated `kubectl` terminal for real cluster operations. [web:211][file:27]
- Right: narrated teaching slides, especially for cluster architecture, scheduling, failures, rollouts, and recovery. [cite:43][cite:202]

This is better than a dashboard-first approach because Kubernetes fluency comes from understanding resource definitions and CLI-driven inspection, not just clicking through a web UI. [web:203][web:211][web:209]

## Visual System

Keep the main DevOps Dojo identity:
- Background primary: `#0B1020`
- Background secondary: `#111827`
- Surface: `#162033`
- Surface elevated: `#1B2940`
- Primary neon: `#22E67A`
- Hover glow: `#3CFF95`
- Secondary cyan: `#29C7FF`
- Text primary: `#EAF2FF`
- Text secondary: `#9FB3C8`
- Warning: `#F5B942`
- Error: `#FF6B6B`

For Kubernetes specifically, give the workspace an **operations-center** tone:
- Editor background: `#0F1724`
- Panel surface: `#161F2E`
- Cluster explorer: `#1A2638`
- Divider: `rgba(140, 170, 190, 0.16)`
- Healthy state: `#22E67A`
- Info / cluster signal: `#29C7FF`
- Pending / warning: `#F5B942`
- Failed / crash state: `#FF6B6B`

The effect should feel like:
- DevOps Dojo outside the workspace
- a modern cluster control room inside the lesson
- readable, calm, and operationally trustworthy.

## Responsive Rules

The Kubernetes path must be fully responsive across desktop, tablet, and mobile. [cite:43]  
On desktop:
- left curriculum rail
- center editor plus terminal
- right teaching panel

On tablet and mobile:
- collapse the curriculum into a drawer
- keep the lesson bar sticky
- stack the visual cluster slide or editor above the teaching panel
- make the terminal collapsible but easy to reopen
- preserve progress, audio, hints, and next-step actions. [cite:43]

## Teaching Style

The teaching style must be **textbook-like with narration**, not cheat-sheet-like. [cite:43]  
Every lesson should answer:
- **What is this?**
- **Why does it matter?**
- **What happens when it breaks?**
- **How do engineers inspect or fix it?**

The right teaching panel should feel like a guided explainer video beside the workspace, using analogies before technical vocabulary. [cite:43][cite:202]  
Example analogy style: “A cluster is like a managed city, nodes are the buildings, pods are the working units inside the buildings, and the control plane is the city management system making sure the right number of workers are always active.” [cite:43]

## Repeating Operational Rhythm

The Kubernetes course must repeatedly train the learner in this rhythm:

1. understand the cluster concept visually  
2. inspect the resource relationship  
3. read the YAML  
4. apply the manifest  
5. inspect with `kubectl get` [web:211][file:27]  
6. investigate with `describe`, `logs`, or `exec` [web:211][file:27]  
7. observe recovery, rollout, or failure behavior [page:1]  
8. adjust the manifest  
9. reapply and verify again. [web:211]

This matters because Kubernetes is not mainly about writing one file; it is about understanding how the cluster reacts over time. [page:1][cite:202]

## Lesson Anatomy

Every Kubernetes lesson must follow the same structure used in the other DevOps Dojo paths:

1. Intro concept card. [cite:43]
2. Mental model. [cite:43]
3. Visual architecture explanation. [cite:202]
4. YAML or command explanation. [web:211]
5. Guided demo. [cite:43]
6. Hands-on task. [cite:43]
7. Hint layer. [cite:43]
8. Multiple-choice hint reveal. [cite:43]
9. Check answer. [cite:43]
10. Why it matters. [cite:43]
11. Mini challenge. [cite:43]
12. 5-question quiz. [cite:43]
13. XP reward. [cite:43]
14. Badge unlock. [cite:43]
15. Next module transition. [cite:43]

## Audio Rules

Every lesson must include audio narration with:
- play
- pause
- playback speed
- transcript toggle
- resume state [cite:43]

The audio must explain:
- the concept in plain English [cite:43]
- one analogy [cite:43]
- one cluster-behavior explanation [cite:202]
- one terminal-oriented explanation [web:211]
- one AKS-oriented real-world context [page:2]
- one failure scenario [page:1]
- one recap that builds learner confidence. [cite:43]

## AKS and Kubernetes Concepts to Teach

Teach the learner these foundations explicitly:
- AKS as a managed Kubernetes service [page:2]
- control plane responsibilities [page:2]
- nodes as the machines running workloads [page:2]
- kubelet, kube-proxy, and container runtime as node-level concepts [page:2]
- pods as workload units [page:2]
- node pools as grouped nodes of the same configuration in AKS [page:2]
- namespaces as logical grouping and access boundaries [page:2]
- self-healing behavior for failed containers, failed pods, and node disruption scenarios [page:1]

## Commands to Teach

Build the course around the Kubernetes command spine from the user’s CSV and real cluster workflows:

- `kubectl apply` [file:27]
- `kubectl create` [file:27]
- `kubectl run` [file:27]
- `kubectl get` [file:27]
- `kubectl describe` [file:27]
- `kubectl logs` [file:27]
- `kubectl exec` [file:27]
- `kubectl port-forward` [file:27]
- `kubectl scale` [file:27]
- `kubectl autoscale` [file:27]
- `kubectl rollout` [file:27]
- `kubectl cordon` [file:27]
- `kubectl drain` [file:27]

Teach these commands in context, not as isolated syntax. [web:211][cite:43]

## File Structure Curriculum

Teach Kubernetes file structure as a major topic, not a side note.  
Learners should understand both the application deployment files and the operational grouping of manifests.

### Core files to teach

Use a beginner-friendly manifest structure such as:
- `deployment.yaml`
- `service.yaml`
- `namespace.yaml`
- `configmap.yaml`
- `ingress.yaml` later if needed
- `README.md`

For AKS-oriented labs, you may also include:
- `aks-context-notes.md`
- `manifests/`
- `environments/dev/`
- `environments/prod/` conceptually, without making early lessons too complex.

### Structure lessons to reinforce

- keep related manifests grouped together
- separate app runtime configuration from cluster access notes
- teach learners to read YAML relationships, not just single files in isolation
- show how one Python app may require several Kubernetes resources to run safely.

---

# Module-by-Module Curriculum

## Module 1 — What Kubernetes Is

### Purpose

Teach what Kubernetes is, why it exists, and how it differs from simply running containers one by one. [page:2]  
This module should establish that Kubernetes is an orchestration system, not just a container runtime. [page:2]

### Key teaching points

- Kubernetes automates deployment, scaling, and management of containerized apps. [page:2]
- AKS is Azure’s managed Kubernetes offering. [page:2]
- Docker packages the app; Kubernetes manages it in a cluster. [cite:200][page:2]

### Guided task

Show the learner a Python app from the Docker path and ask what extra problems appear when the app needs scaling, recovery, and service exposure. [cite:200][cite:202]

### Mini challenge

Ask why Docker alone is not the same thing as Kubernetes orchestration. [page:2]

---

## Module 2 — Cluster, Control Plane, and Nodes

### Purpose

Teach the cluster as a system before touching manifests or commands. [cite:202][page:2]

### Key teaching points

- AKS clusters have a control plane and nodes. [page:2]
- the control plane includes components such as the API server, scheduler, controller manager, and etcd. [page:2]
- nodes run components such as kubelet, kube-proxy, and the container runtime. [page:2]

### Guided task

Use animated slides to show how the control plane makes decisions and how nodes actually run the app. [cite:202][page:2]

### Mini challenge

Ask which layer decides placement and which layer actually runs the workload. [page:2]

---

## Module 3 — Pods and Desired State

### Purpose

Teach pods as the basic workload unit and introduce desired state. [page:2][page:1]

### Key teaching points

- pods run one or more containers with shared network and storage context. [page:2]
- Kubernetes tries to maintain the declared desired state. [page:1]
- pods are disposable operational units, not precious machines. [page:1]

### Guided task

Show a visual of three desired pods, then simulate one pod failure and explain what Kubernetes tries to do next. [page:1]

### Mini challenge

Ask why a pod being replaced is a feature, not automatically a problem. [page:1]

---

## Module 4 — Self-Healing and What Happens When a Pod Breaks

### Purpose

Teach failure behavior visually before terminal commands. [cite:202][page:1]

### Key teaching points

- Kubernetes can restart failed containers based on restart policy. [page:1]
- if a pod managed by a Deployment fails, Kubernetes creates a replacement to maintain replica count. [page:1]
- Services stop routing to unhealthy pods by removing them from endpoints. [page:1]

### Guided task

Use an animated cluster slide to show a pod crash, then show the replacement behavior and traffic shift. [page:1][cite:202]

### Mini challenge

Ask what should happen when one replica fails in a three-replica deployment behind a Service. [page:1]

---

## Module 5 — AKS Node Pools and Namespaces

### Purpose

Teach AKS-specific operating context without overwhelming the learner. [page:2]

### Key teaching points

- AKS groups similarly configured nodes into node pools. [page:2]
- AKS starts with system node pools and can also use user node pools. [page:2]
- namespaces logically group resources inside the cluster. [page:2]

### Guided task

Show how system workloads and application workloads differ conceptually, then introduce the default, kube-system, and custom namespace idea. [page:2]

### Mini challenge

Ask why deploying normal app workloads into `kube-system` is generally the wrong mental model. [page:2]

---

## Module 6 — Reading Kubernetes YAML

### Purpose

Teach learners how to read manifests without fear.  
This is the bridge from visual cluster understanding into real resource definitions.

### Key teaching points

- manifests describe desired state
- YAML fields should be read by purpose, not memorized blindly
- resource relationships matter more than individual indentation memorization.

### Guided task

Open a simple Python app Deployment and Service manifest and explain each section in plain language. [cite:200]

### Mini challenge

Ask the learner which parts of a Deployment describe identity, desired replicas, pod template, and container image.

---

## Module 7 — First Apply Workflow

### Purpose

Teach the first real `kubectl apply` workflow after the learner already understands what the resource does. [web:211][file:27]

### Key teaching points

- apply is how declared state is submitted to the cluster. [web:211]
- Kubernetes responds over time rather than “running a script once.” [page:1]
- inspection after apply matters just as much as writing the manifest. [web:211]

### Guided task

Apply a simple namespace and Python app deployment manifest in the AKS learning environment. [file:27][cite:200]

### Mini challenge

Ask why “apply and walk away” is weaker than “apply and inspect cluster state.”

---

## Module 8 — Inspecting with `get` and `describe`

### Purpose

Teach learners how to inspect resources safely and systematically. [web:211][file:27]

### Key teaching points

- `kubectl get` shows concise cluster resource state. [web:211][file:27]
- `kubectl describe` shows detailed object information and events. [web:211][file:27]
- good Kubernetes operators inspect before they guess. [cite:43]

### Guided task

Run `get` and `describe` against the Python app resources and explain the difference between summary and deep inspection. [file:27][cite:200]

### Mini challenge

Ask which command is better when a pod exists but is not becoming healthy.

---

## Module 9 — Logs, Exec, and Port-Forward

### Purpose

Teach first-line debugging skills for workload problems. [web:211][file:27]

### Key teaching points

- `kubectl logs` is often the fastest first look into app failure. [web:211][file:27]
- `kubectl exec` allows interactive inspection inside a running container. [web:211][file:27]
- `kubectl port-forward` helps test services locally during learning and debugging. [web:211][file:27]

### Guided task

Trigger a controlled Python app issue, inspect logs, then test access with port-forward. [cite:200][file:27]

### Mini challenge

Ask what to check first when a pod is running but the app still does not behave as expected.

---

## Module 10 — Services and Stable Access

### Purpose

Teach why pods alone are not enough for stable connectivity.

### Key teaching points

- pods are replaceable
- Services provide stable access behavior over changing pod instances [page:1]
- traffic should flow to healthy pods, not broken ones. [page:1]

### Guided task

Create or inspect a Service for the Python app and show how it stays conceptually stable even when pods are replaced. [cite:200][page:1]

### Mini challenge

Ask why pointing users directly to a pod is weaker than routing through a Service.

---

## Module 11 — Scaling and Rollouts

### Purpose

Teach safe controlled change in live workloads. [file:27]

### Key teaching points

- `kubectl scale` changes replica count. [file:27]
- `kubectl rollout` helps inspect deployment progression. [file:27]
- scaling and rollout behavior are central operational skills. [file:27][page:1]

### Guided task

Scale the Python app up, inspect the new pods, then simulate a rollout-based image update. [file:27][cite:200]

### Mini challenge

Ask what should happen visually in the cluster when replica count increases.

---

## Module 12 — Config and Runtime Separation

### Purpose

Teach learners that app configuration should be handled cleanly rather than baked blindly into images.

### Key teaching points

- Kubernetes resources often separate application package from runtime configuration
- manifest design affects maintainability
- configuration clarity matters for operations and debugging.

### Guided task

Show a clean way to represent runtime values for the Python app and explain why operational flexibility matters.

### Mini challenge

Ask why rebuilding an image for every tiny runtime config change is usually a weaker workflow than separating deploy-time configuration.

---

## Module 13 — Node Problems and Workload Resilience

### Purpose

Teach what happens when the problem is not just one pod but part of the underlying cluster. [page:1][page:2]

### Key teaching points

- nodes are the machines that host workloads. [page:2]
- if nodes become unavailable, Kubernetes can reschedule workloads depending on workload type and cluster conditions. [page:1]
- node-level understanding is part of real Kubernetes operations. [cite:202]

### Guided task

Use a visual scenario to show node trouble, then inspect how workloads move or fail over conceptually. [page:1][page:2]

### Mini challenge

Ask how node failure differs from a single crashing container.

---

## Module 14 — Maintenance with Cordon and Drain

### Purpose

Teach controlled node maintenance. [file:27]

### Key teaching points

- `kubectl cordon` marks a node unschedulable. [file:27]
- `kubectl drain` safely evicts workloads for maintenance. [file:27]
- node maintenance should be deliberate, not improvised. [cite:43]

### Guided task

Walk through a maintenance scenario in a safe teaching environment and explain why cordon and drain are paired concepts. [file:27]

### Mini challenge

Ask why simply shutting down a node is weaker operationally than using workload-aware maintenance steps.

---

## Module 15 — AKS Operational Context

### Purpose

Teach AKS-specific awareness without turning the course into pure cloud administration. [page:2]

### Key teaching points

- AKS uses Azure-managed control plane behavior. [page:2]
- AKS creates node resource infrastructure behind the cluster. [page:2]
- node pools and namespaces are practical operating concepts learners should recognize. [page:2]

### Guided task

Show the learner how AKS context affects thinking, while keeping the main focus on Kubernetes behavior and workload operations. [page:2]

### Mini challenge

Ask what remains portable Kubernetes knowledge and what is AKS-specific context.

---

## Module 16 — Capstone: Python App on AKS

### Purpose

Bring together cluster intuition, YAML, `kubectl` operations, failure handling, and AKS awareness in one realistic project. [cite:202][cite:200][page:2]

### Capstone strategy

Reuse the **Python application** from the Docker path so the learner is not distracted by a brand-new app. [cite:200][cite:202]  
Deploy it into an **AKS-focused** learning environment so the learner experiences namespaces, pods, services, scaling, rollout checks, and failure recovery in a realistic cloud-managed context. [page:2]

### Recommended capstone file structure

- `namespace.yaml`
- `deployment.yaml`
- `service.yaml`
- `config/`
- `README.md`
- optional `manifests/` directory if you want stronger organization.

### Capstone learner workflow

1. Inspect the cluster visually first. [cite:202]  
2. Explain nodes, pods, and service relationships before touching the terminal. [page:2][page:1]  
3. Open the Python manifests and explain what each resource is for. [cite:200]  
4. Apply the manifests with `kubectl apply`. [file:27]  
5. Inspect resources with `get` and `describe`. [file:27][web:211]  
6. View logs and test access with `port-forward`. [file:27][web:211]  
7. Trigger a controlled pod failure and explain the recovery behavior. [page:1]  
8. Scale the deployment and inspect the result. [file:27]  
9. Review rollout behavior during an update. [file:27]  
10. Explain what AKS is managing for you versus what Kubernetes still requires you to understand. [page:2]

### Capstone story

Frame the capstone like this:  
“A team has already containerized a Python application. Your job is to deploy it into an AKS-based Kubernetes environment, understand how the cluster places and maintains the workload, investigate a pod failure, and prove that the service remains stable through controlled recovery and scaling.” [cite:200][page:2][page:1]

### Final badge

Award a **Kubernetes Operator** badge only when the learner demonstrates:
- sound cluster mental model
- correct use of manifests
- correct `kubectl` inspection habits
- clear understanding of pod failure and self-healing
- clean explanation of how AKS fits into the overall system. [page:1][page:2][cite:43]

# Teaching Panel Requirements

For every Kubernetes lesson, the right teaching panel must include:
- lesson title [cite:43]
- learning objective [cite:43]
- plain-language explanation [cite:43]
- system diagram or visual concept explanation [cite:202]
- analogy [cite:43]
- YAML or command explanation [web:211]
- expected cluster behavior [page:1]
- common mistakes [cite:43]
- failure mode explanation [page:1]
- DevOps context [cite:43]
- hint button [cite:43]
- multiple-choice hint reveal [cite:43]
- success explanation [cite:43]
- recap card [cite:43]
- quiz. [cite:43]

# Quiz Rules

Keep Kubernetes quizzes consistent with the rest of DevOps Dojo:
- 5 questions per module. [cite:43]
- early modules focus on cluster understanding and mental model. [cite:202][page:2]
- middle modules focus on YAML, inspection, logs, services, and scaling. [file:27][web:211]
- later modules become scenario-based and operational. [cite:43]
- questions should test reasoning such as “what happens when this pod fails” or “which command gives the best next clue,” not only syntax memorization. [page:1][web:211]

# Final Standard

The Kubernetes course must feel like a flagship DevOps Dojo experience: structured, visual-first, AKS-aware, terminal-real, narrated, and deeply practical. [cite:43][cite:202][page:2]  
It should help beginners understand both the **shape of a cluster** and the **behavior of a living system** before asking them to operate it from the terminal. [cite:202][page:1]
