# DevOps Dojo — Kubernetes Lesson Content Master File

> Note: This is **Part 3** of the Kubernetes curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Kubernetes master blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The course is **AKS-focused**, uses the learner’s existing **Python application** from Docker, and teaches Kubernetes with a **concept-first, visual-first, terminal-second** learning model. [cite:202][cite:200][page:2][page:1]  
The learner should first understand the cluster as a living system, then learn how to inspect and operate that system using YAML and `kubectl`. [cite:202][page:1][web:211]

## Global Teaching Rules

Every module should begin with graphical intuition before command execution. [cite:202]  
The right-side teaching panel should behave like a narrated video lesson in slide form, with calm explanations, analogies, a failure-oriented mental model, and guided transitions into hands-on tasks. [cite:43][cite:202]  
The center workspace should switch between **visual cluster mode**, **YAML editor mode**, and **terminal inspection mode** depending on the lesson. [cite:202][web:128][web:211]

## Global Repetition Model

The learner should repeatedly practice this pattern throughout the course:
1. Understand the architecture visually. [cite:202]
2. Read the manifest or resource definition. [web:211]
3. Apply or inspect the resource. [web:211]
4. Observe the resulting cluster behavior. [page:1]
5. Troubleshoot with the next best clue, not by guessing. [web:211][cite:43]

## Capstone Continuity

Use the same **Python application** introduced in the Docker path so the learner can focus on orchestration, not on learning a brand-new app. [cite:200][cite:202]  
The Kubernetes course should teach how that already-containerized Python app gets deployed, exposed, scaled, healed, and inspected inside an AKS-oriented environment. [cite:200][page:2][page:1]

---

# Module 1 — What Kubernetes Is

## Module goal

Help the learner understand that Kubernetes is not “Docker but bigger”; it is a system for orchestrating and managing containerized workloads across a cluster. [page:2][cite:200]

## Slide sequence

### Slide 1 — The problem Kubernetes solves
**Slide title:** Why Docker alone is not enough. [cite:200][page:2]  
**Slide copy:** A single container can run an app, but production systems need scheduling, recovery, scaling, stable access, and operational visibility across many machines. [page:2][page:1]  
**Narration:** “Docker helps you package an app. Kubernetes helps you run that app reliably when real-world systems get larger, busier, and less predictable.” [cite:200][page:2]

### Slide 2 — The cluster idea
**Slide title:** One system, many machines. [page:2]  
**Slide copy:** Kubernetes manages workloads across a cluster rather than treating each machine as a separate manual task. [page:2]  
**Narration:** “Instead of thinking machine by machine, Kubernetes lets you think in terms of desired outcomes.” [page:1]

### Slide 3 — AKS context
**Slide title:** Why AKS fits here. [page:2]  
**Slide copy:** AKS is Azure’s managed Kubernetes service, so it gives the learner real cloud relevance while still teaching transferable Kubernetes concepts. [page:2][cite:201]  
**Narration:** “AKS handles important managed infrastructure concerns, but you still need to understand how Kubernetes resources behave.” [page:2]

## Guided task

Ask the learner to compare three statements and choose the most accurate one:
- Docker runs a container.
- Kubernetes orchestrates containerized workloads.
- AKS is Azure’s managed way to run Kubernetes. [cite:200][page:2]

## Hint flow

- Hint 1: Think about which tool packages the app and which tool manages it over time. [cite:200][page:2]
- Hint 2: One tool gives you the box; the other helps operate many boxes as a system. [cite:43]

## Expected learner outcome

The learner should explain in plain language that Docker packages the Python app and Kubernetes manages the running application in a cluster. [cite:200][page:2]

## Quiz

1. What is the main purpose of Kubernetes? It orchestrates containerized workloads across a cluster. [page:2]  
2. What does AKS stand for? Azure Kubernetes Service. [page:2]  
3. Which comes first in this learning path, Docker or Kubernetes? Docker. [cite:200]  
4. Why is Kubernetes not just “more Docker”? Because it manages scheduling, recovery, scaling, and cluster behavior, not only packaging. [page:2][page:1]  
5. What is the best beginner mental model? Docker packages the app; Kubernetes operates it in a cluster. [cite:200][page:2]

---

# Module 2 — Cluster, Control Plane, and Nodes

## Module goal

Teach the learner how a cluster is structured before they touch manifests or commands. [cite:202][page:2]

## Slide sequence

### Slide 1 — Cluster as a system
**Slide title:** The cluster has layers. [page:2]  
**Slide copy:** A Kubernetes cluster includes a control plane that makes orchestration decisions and nodes that run workloads. [page:2]  
**Narration:** “Think of the cluster as a managed city: planners make decisions, and buildings host the activity.” [cite:43]

### Slide 2 — Control plane
**Slide title:** Who makes decisions? [page:2]  
**Slide copy:** The control plane includes key components such as the API server, scheduler, controller manager, and etcd. [page:2]  
**Narration:** “You do not need to memorize every component deeply on day one, but you do need to understand that the control plane is where cluster-wide decisions come from.” [page:2]

### Slide 3 — Nodes
**Slide title:** Where workloads actually run. [page:2]  
**Slide copy:** Nodes run components such as kubelet, kube-proxy, and the container runtime, and they host the pods that run the application. [page:2]  
**Narration:** “The control plane decides, but nodes execute.” [page:2]

## Guided task

Show a visual diagram and ask the learner to label:
- control plane
- worker node
- pod location. [page:2][web:219]

## Hint flow

- Hint 1: Ask who decides and who runs. [page:2]
- Hint 2: If the app is alive somewhere, it is on a node, not inside the control plane. [page:2]

## Expected learner outcome

The learner should describe the cluster as control plane plus nodes, with nodes hosting workloads. [page:2]

## Quiz

1. What is the job of the control plane? It manages orchestration decisions. [page:2]  
2. What do nodes do? They run workloads and node-level components. [page:2]  
3. Which component is associated with pod placement decisions? The scheduler in the control plane. [page:2]  
4. Are nodes the same thing as pods? No, pods run on nodes. [page:2]  
5. What is the best short phrase for this module? The control plane decides; nodes run. [page:2]

---

# Module 3 — Pods and Desired State

## Module goal

Teach pods as the basic workload unit and introduce the idea that Kubernetes constantly tries to maintain desired state. [page:2][page:1]

## Slide sequence

### Slide 1 — What a pod is
**Slide title:** The pod is the workload unit. [page:2]  
**Slide copy:** Pods run one or more containers and share network and storage context. [page:2]  
**Narration:** “In beginner terms, a pod is the unit Kubernetes places and manages when running your application.” [page:2]

### Slide 2 — Desired state
**Slide title:** Kubernetes thinks in goals. [page:1]  
**Slide copy:** You declare the desired state, such as how many replicas should exist, and Kubernetes works to make reality match that declaration. [page:1]  
**Narration:** “You are not telling Kubernetes every move step by step; you are declaring what the end result should be.” [page:1]

### Slide 3 — Pods are replaceable
**Slide title:** A pod is not a pet. [page:1]  
**Slide copy:** Pods are expected to be disposable operational units, which is why replacement and restart behavior are normal in Kubernetes. [page:1]  
**Narration:** “A replaced pod is not necessarily a crisis; often it is the system doing its job.” [page:1]

## Guided task

Show a Deployment wanting 3 replicas and animate a cluster that currently has 2 running pods. Ask the learner what Kubernetes will try to do next. [page:1]

## Hint flow

- Hint 1: Compare desired count to current count. [page:1]
- Hint 2: Kubernetes tries to reconcile the difference. [page:1]

## Expected learner outcome

The learner should predict that Kubernetes will create another pod to move from 2 toward the declared 3. [page:1]

## Quiz

1. What is a pod? A workload unit that runs one or more containers. [page:2]  
2. What is desired state? The target condition declared in the resource definition. [page:1]  
3. If the desired replica count is 3 and only 2 are running, what should happen? Kubernetes tries to create another one. [page:1]  
4. Are pods meant to be permanent pets? No, they are replaceable units. [page:1]  
5. Why is this important? Because Kubernetes is built around reconciliation and replacement, not fragile manual care. [page:1]

---

# Module 4 — What Happens When a Pod Breaks

## Module goal

Teach pod failure and self-healing visually before terminal usage. [cite:202][page:1]

## Slide sequence

### Slide 1 — Pod crash scenario
**Slide title:** One pod fails. Then what? [page:1]  
**Slide copy:** When a container fails, Kubernetes can restart it based on policy, and when a pod managed by a controller fails, Kubernetes can replace it to maintain the declared replica count. [page:1]  
**Narration:** “The key idea is not panic, but response: Kubernetes notices a mismatch and works to heal it.” [page:1]

### Slide 2 — Service stability
**Slide title:** Users should not chase pods. [page:1]  
**Slide copy:** Services provide stable access and can stop routing traffic to unhealthy pods. [page:1]  
**Narration:** “Pods come and go; the Service gives clients a more stable way to reach the application.” [page:1]

### Slide 3 — Self-healing mindset
**Slide title:** Recovery is part of the design. [page:1]  
**Slide copy:** Kubernetes self-healing behavior is one of its defining operational strengths. [page:1]  
**Narration:** “A broken pod is not only a bug story; it is a teaching moment about reconciliation.” [page:1]

## Guided task

Show a 3-pod Deployment behind a Service, mark one pod red, remove it from the endpoint set, and animate a replacement pod appearing. [page:1]

## Hint flow

- Hint 1: Think about the declared replica count. [page:1]
- Hint 2: Think about whether Services should keep routing traffic to a broken pod. [page:1]

## Expected learner outcome

The learner should explain that the broken pod should be replaced and traffic should avoid unhealthy endpoints. [page:1]

## Quiz

1. What happens when a managed pod fails? Kubernetes tries to restore desired state. [page:1]  
2. Why does a replacement pod appear? Because the controller wants to maintain the declared replicas. [page:1]  
3. What is the job of the Service during this event? Provide stable access and avoid unhealthy targets. [page:1]  
4. Is pod replacement automatically bad? No, it is often normal recovery behavior. [page:1]  
5. What is the core concept here? Self-healing through reconciliation. [page:1]

---

# Module 5 — AKS Node Pools and Namespaces

## Module goal

Introduce AKS-specific operating context without losing focus on core Kubernetes concepts. [page:2]

## Slide sequence

### Slide 1 — Node pools
**Slide title:** AKS organizes nodes in pools. [page:2]  
**Slide copy:** AKS uses node pools to group nodes with the same configuration and purpose. [page:2]  
**Narration:** “This helps teams think about where workloads should run and how cluster capacity is organized.” [page:2]

### Slide 2 — System vs app concerns
**Slide title:** Not every node role is the same. [page:2]  
**Slide copy:** AKS distinguishes cluster operation concerns from application workload placement through concepts like system and user node pools. [page:2]  
**Narration:** “The learner does not need to become an AKS architect here, but should understand that cluster internals and app workloads are not identical concerns.” [page:2]

### Slide 3 — Namespaces
**Slide title:** Logical rooms inside the cluster. [page:2]  
**Slide copy:** Namespaces help organize resources and set boundaries inside the same cluster. [page:2]  
**Narration:** “A namespace is like a labeled room in the same building, not a separate cluster.” [cite:43][page:2]

## Guided task

Ask the learner to sort a few example resources into:
- default app namespace
- kube-system style system area
- custom team namespace. [page:2]

## Hint flow

- Hint 1: Ask whether the resource is part of cluster internals or application workloads. [page:2]
- Hint 2: Ask whether the learner is separating by environment, team, or system purpose. [page:2]

## Expected learner outcome

The learner should explain the difference between node pool concerns and namespace concerns. [page:2]

## Quiz

1. What does AKS use to group similar nodes? Node pools. [page:2]  
2. What does a namespace do? It logically groups resources in the cluster. [page:2]  
3. Is a namespace a separate cluster? No. [page:2]  
4. Should application resources normally live in `kube-system`? No, that is the wrong beginner mental model. [page:2]  
5. Why do namespaces matter? They improve organization and operational clarity. [page:2]

---

# Module 6 — Reading Kubernetes YAML

## Module goal

Transition from visual understanding into manifest fluency without overwhelming the learner. [cite:202][web:211]

## Slide sequence

### Slide 1 — YAML is desired state
**Slide title:** Kubernetes reads declarations. [web:211][page:1]  
**Slide copy:** Kubernetes manifests define resources in YAML or JSON, and `kubectl apply` is the recommended production-oriented way to manage applications through files. [web:211]  
**Narration:** “This is the bridge from cluster theory to real operations.” [web:211]

### Slide 2 — Deployment anatomy
**Slide title:** Read the file by purpose. [cite:200]  
**Slide copy:** The learner should read a Deployment manifest as identity, desired replicas, selector, pod template, container image, and runtime settings rather than as confusing indentation. [cite:200][page:1]  
**Narration:** “Do not memorize YAML first; learn what each block is trying to say.” [cite:43]

### Slide 3 — Service anatomy
**Slide title:** Stable access needs a resource too. [page:1]  
**Slide copy:** A Service defines how traffic should reach the pods selected for the application. [page:1]  
**Narration:** “The app needs workload definition and access definition; one file alone often is not enough.” [page:1]

## Guided task

Open `deployment.yaml` and `service.yaml` for the Python app and walk line by line through:
- `apiVersion`
- `kind`
- `metadata`
- `spec`
- `replicas`
- `template`
- `containers`
- image reference
- port mapping. [cite:200][web:211]

## Hint flow

- Hint 1: Ask what the resource is first, then what it wants. [web:211]
- Hint 2: Ask which part describes pods and which part describes access. [page:1]

## Expected learner outcome

The learner should explain the purpose of a Deployment and a Service without needing to memorize every field by name. [cite:200][page:1][web:211]

## Quiz

1. What file style is commonly used for Kubernetes manifests? YAML. [web:211]  
2. What does `kubectl apply` do in this workflow? It creates or updates resources from files. [web:211]  
3. What resource commonly manages replicas for an app? Deployment. [page:1]  
4. What resource commonly gives stable access to pods? Service. [page:1]  
5. What is the best beginner reading strategy? Read each section by purpose, not just by indentation. [cite:43]

---

# Module 7 — First Apply Workflow

## Module goal

Let the learner perform the first real manifest application after the mental model is already in place. [web:211][cite:202]

## Slide sequence

### Slide 1 — Apply is submission
**Slide title:** Give the cluster your declared state. [web:211]  
**Slide copy:** `kubectl apply -f` creates or updates resources from manifest files and is the recommended production-oriented workflow for managing Kubernetes applications through files. [web:211]  
**Narration:** “You are not running a one-time script; you are submitting desired state to the cluster.” [page:1][web:211]

### Slide 2 — Expect gradual behavior
**Slide title:** The cluster responds over time. [page:1]  
**Slide copy:** Applying a manifest does not mean every result appears instantly; Kubernetes reconciles toward the target state. [page:1]  
**Narration:** “After apply, inspection matters.” [web:211]

### Slide 3 — Namespace-first thinking
**Slide title:** Put the workload in the right place. [page:2]  
**Slide copy:** Before applying workloads, the learner should know which namespace the resources belong to and why context matters. [page:2][web:211]  
**Narration:** “Context mistakes are some of the most expensive mistakes in cluster work.” [web:211]

## Guided task

Run:
- `kubectl apply -f namespace.yaml`
- `kubectl apply -f deployment.yaml`
- `kubectl apply -f service.yaml` [web:211]

Then ask the learner what the cluster is trying to build. [web:211][cite:200]

## Hint flow

- Hint 1: A namespace organizes the room; a Deployment creates pods; a Service exposes them. [page:2][page:1]
- Hint 2: After apply, the next action is usually inspection. [web:211]

## Expected output

The learner should expect creation or configuration messages for the applied resources. [web:211]

## Quiz

1. What does `kubectl apply -f` do? It creates or updates resources from files. [web:211]  
2. Why is apply preferred in this course? Because Kubernetes apps are managed through files defining resources. [web:211]  
3. What should usually happen after apply? Inspect the resulting state. [web:211]  
4. Does apply mean the app is instantly healthy? Not necessarily; reconciliation takes time. [page:1]  
5. Why does namespace context matter? Because the same cluster can hold many logical groups of resources. [page:2]

---

# Module 8 — Inspecting with Get and Describe

## Module goal

Teach the learner how to inspect cluster state safely and systematically. [web:211][file:27]

## Slide sequence

### Slide 1 — Summary view
**Slide title:** Start with `get`. [web:211]  
**Slide copy:** `kubectl get` gives concise information about resources such as pods, services, and deployments. [web:211]  
**Narration:** “Start wide before you go deep.” [cite:43]

### Slide 2 — Deep inspection
**Slide title:** Then use `describe`. [web:211]  
**Slide copy:** `kubectl describe` gives detailed information and event history for a resource. [web:211]  
**Narration:** “Describe is often where the clues begin.” [web:211]

### Slide 3 — Observation over guessing
**Slide title:** Good operators inspect first. [cite:43]  
**Slide copy:** Kubernetes troubleshooting gets much easier when the learner chooses the next best clue rather than changing things blindly. [web:211][cite:43]  
**Narration:** “Ask what the cluster is telling you before you decide what to change.” [cite:43]

## Guided task

Run:
- `kubectl get pods`
- `kubectl get svc`
- `kubectl get deployment`
- `kubectl describe pod <name>` [web:211][file:27]

Ask the learner to compare summary versus detail. [web:211]

## Hint flow

- Hint 1: `get` answers “what exists.” [web:211]
- Hint 2: `describe` helps answer “what is happening and why.” [web:211]

## Expected learner outcome

The learner should know to start with `get` and move to `describe` when behavior is unclear. [web:211]

## Quiz

1. What does `kubectl get` provide? Concise resource information. [web:211]  
2. What does `kubectl describe` provide? Detailed information and events. [web:211]  
3. Which is better when a pod exists but seems unhealthy? `kubectl describe`. [web:211]  
4. Which is better for a quick list of pods? `kubectl get pods`. [web:211]  
5. What is the core troubleshooting habit here? Inspect before guessing. [cite:43][web:211]

---

# Module 9 — Logs, Exec, and Port-Forward

## Module goal

Teach first-line debugging skills for a running but misbehaving workload. [web:211][file:27]

## Slide sequence

### Slide 1 — Start with logs
**Slide title:** Read what the app is saying. [web:211]  
**Slide copy:** `kubectl logs` is often the fastest first look into application failure or unexpected behavior. [web:211]  
**Narration:** “If the app is talking, read it before changing the cluster.” [cite:43]

### Slide 2 — Interactive inspection
**Slide title:** Use exec carefully. [web:211]  
**Slide copy:** `kubectl exec` allows you to run commands inside a running pod for inspection and debugging. [web:211]  
**Narration:** “Exec is for investigation, not for permanent fixes.” [cite:43]

### Slide 3 — Local testing
**Slide title:** Bring the app to your laptop temporarily. [web:211]  
**Slide copy:** `kubectl port-forward` lets you forward local traffic to a pod, service, or deployment target for testing. [web:211]  
**Narration:** “Port-forward is one of the most beginner-friendly ways to test without exposing everything externally.” [web:211]

## Guided task

Run:
- `kubectl logs deploy/python-app`
- `kubectl port-forward svc/python-app 5000:5000`
- `kubectl exec <pod-name> -- ls /app` [web:211]

Then ask the learner what each command is best for. [web:211][cite:200]

## Hint flow

- Hint 1: Logs are usually the first application clue. [web:211]
- Hint 2: Port-forward helps you test from your local machine. [web:211]
- Hint 3: Exec is inspection, not a substitute for editing manifests or rebuilding images. [cite:43]

## Expected learner outcome

The learner should understand when to use logs, when to use exec, and when to use port-forward. [web:211]

## Quiz

1. Which command often gives the fastest first clue about app failure? `kubectl logs`. [web:211]  
2. Which command gives shell-like access for inspection? `kubectl exec`. [web:211]  
3. Which command is useful for local testing without permanent exposure? `kubectl port-forward`. [web:211]  
4. Should permanent fixes be made by editing the running container interactively? No. [cite:43]  
5. What is the better operational pattern? Inspect, understand, then fix through source or manifests. [cite:43]

---

# Module 10 — Services and Stable Access

## Module goal

Teach why pods alone are not enough for stable traffic. [page:1]

## Slide sequence

### Slide 1 — Pods come and go
**Slide title:** Do not point users at a pod. [page:1]  
**Slide copy:** Pods are replaceable and may be recreated, which is why direct pod targeting is fragile. [page:1]  
**Narration:** “Pods are dynamic; access needs something more stable.” [page:1]

### Slide 2 — Service as stable front
**Slide title:** A stable access layer. [page:1]  
**Slide copy:** Services provide a more stable way to reach pods and can avoid sending traffic to unhealthy ones. [page:1]  
**Narration:** “The Service gives consumers continuity while pods change underneath.” [page:1]

### Slide 3 — Python app example
**Slide title:** The app needs both workload and access. [cite:200]  
**Slide copy:** Your Python application needs the Deployment to create pods and the Service to provide stable connectivity behavior. [cite:200][page:1]  
**Narration:** “One defines the workers; one defines how the workers are reached.” [page:1]

## Guided task

Inspect the Service manifest and ask the learner how it relates to the Deployment selector and pod labels. [page:1][cite:200]

## Hint flow

- Hint 1: Ask how the Service knows which pods belong to it. [page:1]
- Hint 2: Ask what happens if a pod is replaced but labels still match. [page:1]

## Expected learner outcome

The learner should explain why stable access belongs to a Service rather than to a single pod name. [page:1]

## Quiz

1. Why should users not target pods directly? Pods are replaceable and dynamic. [page:1]  
2. What provides stable access to the app? A Service. [page:1]  
3. How does a Service know which pods belong to it? Through selection logic such as labels. [page:1]  
4. Can Services help avoid unhealthy endpoints? Yes. [page:1]  
5. Why does this matter? Because access stability should survive pod replacement. [page:1]

---

# Module 11 — Scaling and Rollouts

## Module goal

Teach controlled workload growth and safe updates. [file:27][web:211]

## Slide sequence

### Slide 1 — Scaling
**Slide title:** More replicas, same app. [file:27]  
**Slide copy:** `kubectl scale` changes the requested replica count for the workload. [file:27]  
**Narration:** “Scaling is one of the clearest examples of desired state in action.” [page:1]

### Slide 2 — Rollout awareness
**Slide title:** Updates should be observable. [file:27]  
**Slide copy:** `kubectl rollout` helps inspect deployment progression and update status. [file:27]  
**Narration:** “A rollout is a process, not just a moment.” [file:27]

### Slide 3 — Visual cluster reaction
**Slide title:** Watch the cluster change shape. [page:1]  
**Slide copy:** When replica count increases, more pods appear; when an image update rolls out, pods transition over time rather than instantly all at once. [page:1][file:27]  
**Narration:** “The important skill is reading the motion of the system, not only typing the command.” [cite:43]

## Guided task

Run:
- `kubectl scale --replicas=3 deployment/python-app`
- `kubectl rollout status deployment/python-app` [file:27]

Then inspect `kubectl get pods`. [web:211][file:27]

## Hint flow

- Hint 1: Scaling changes desired count. [page:1]
- Hint 2: Rollout status helps you watch progress rather than guessing. [file:27]

## Expected learner outcome

The learner should explain what new pods mean and how rollout inspection supports safe updates. [file:27][page:1]

## Quiz

1. What command changes replica count? `kubectl scale`. [file:27]  
2. What command helps inspect deployment progress? `kubectl rollout status`. [file:27]  
3. Does scaling create new pods automatically if needed? Yes. [page:1]  
4. Why is rollout visibility important? Because updates are processes that must be observed. [file:27]  
5. What concept is reinforced here? Desired state plus controlled change. [page:1]

---

# Module 12 — Runtime Configuration and Clean Separation

## Module goal

Teach that runtime configuration should be handled cleanly instead of being blindly baked into the image. [cite:200]

## Slide sequence

### Slide 1 — Image versus runtime
**Slide title:** Packaging is not the whole story. [cite:200]  
**Slide copy:** The Docker image packages the Python app, but deployment-time configuration still matters in Kubernetes operations. [cite:200]  
**Narration:** “Build once is helpful, but environments still differ.” [cite:43]

### Slide 2 — Operational flexibility
**Slide title:** Change behavior without rebuilding everything. [cite:43]  
**Slide copy:** Good runtime separation helps teams adjust application behavior without treating every small change as a brand-new image concern. [cite:43]  
**Narration:** “This is about maintainability and operational speed.” [cite:43]

### Slide 3 — Clean manifest thinking
**Slide title:** The cluster should express runtime intent clearly. [cite:43]  
**Slide copy:** The learner should understand that clear configuration handling makes debugging and promotion easier. [cite:43]  
**Narration:** “Confusing runtime setup becomes confusing operations.” [cite:43]

## Guided task

Show a manifest field or configuration object tied to the Python app and ask the learner which parts belong in the container image and which belong in deployment-time configuration. [cite:200]

## Hint flow

- Hint 1: Ask whether the change is app packaging or environment behavior. [cite:43]
- Hint 2: Ask whether rebuilding the whole image for one tiny runtime tweak is the cleanest workflow. [cite:43]

## Expected learner outcome

The learner should describe why runtime concerns should not always require a new image build. [cite:43][cite:200]

## Quiz

1. Does Kubernetes only care about the image? No, runtime configuration matters too. [cite:200]  
2. Why separate packaging from runtime configuration? It improves operational flexibility. [cite:43]  
3. Should every tiny runtime change force a full rebuild? Not necessarily. [cite:43]  
4. Why does this improve debugging? Because the operational intent is clearer. [cite:43]  
5. What is the key lesson? Packaging and deployment behavior are related but not identical. [cite:200][cite:43]

---

# Module 13 — Node Problems and Workload Resilience

## Module goal

Teach that not all failures are pod failures; sometimes the underlying node is part of the story. [page:2][page:1]

## Slide sequence

### Slide 1 — Pod problem versus node problem
**Slide title:** Not every failure starts inside the app. [page:2][page:1]  
**Slide copy:** Some incidents come from a single crashing container, while others come from a node becoming unhealthy or unavailable. [page:1][page:2]  
**Narration:** “A good operator learns to ask where the problem really lives.” [cite:43]

### Slide 2 — Rescheduling behavior
**Slide title:** Workloads may move. [page:1]  
**Slide copy:** When nodes fail or become unavailable, workloads can be rescheduled depending on workload type and cluster conditions. [page:1]  
**Narration:** “The cluster is trying to keep service alive, not keep one specific machine special.” [page:1]

### Slide 3 — Cluster-level thinking
**Slide title:** Think beyond the pod. [cite:202]  
**Slide copy:** Node awareness is part of real Kubernetes operations, especially in an AKS environment where node pools and cluster structure matter. [cite:202][page:2]  
**Narration:** “This is where Kubernetes becomes truly system-oriented.” [cite:202]

## Guided task

Use a visual simulation showing:
- one node grayed out
- pods disappearing from that node
- replacement pods appearing elsewhere if capacity allows. [page:1][page:2]

## Hint flow

- Hint 1: Ask whether the failure belongs to the app or the machine. [page:2]
- Hint 2: Ask what desired state means when a node goes away. [page:1]

## Expected learner outcome

The learner should explain how node-level failure differs from a single pod crash. [page:2][page:1]

## Quiz

1. Is every Kubernetes failure a pod bug? No. [page:2]  
2. What happens when a node becomes unavailable? Workloads may need rescheduling depending on conditions. [page:1]  
3. Why is node awareness important? Because some failures come from cluster infrastructure rather than app code. [page:2]  
4. What is the wrong beginner assumption? That every restart means only the app is broken. [page:1][page:2]  
5. What mindset is strengthened here? System-level reasoning. [cite:202]

---

# Module 14 — Cordon and Drain

## Module goal

Teach controlled node maintenance with the correct operational steps. [file:27]

## Slide sequence

### Slide 1 — Why maintenance needs procedure
**Slide title:** Do not improvise node maintenance. [file:27]  
**Slide copy:** Node maintenance should be deliberate because workloads may be running there and need safe handling. [file:27][cite:43]  
**Narration:** “A cluster is not a set of random servers you poke manually.” [cite:43]

### Slide 2 — Cordon
**Slide title:** Stop new workloads landing here. [file:27]  
**Slide copy:** `kubectl cordon` marks a node unschedulable. [file:27]  
**Narration:** “Cordon means: no new workload placements here.” [file:27]

### Slide 3 — Drain
**Slide title:** Move workloads off safely. [file:27]  
**Slide copy:** `kubectl drain` prepares a node for maintenance by evicting workloads safely. [file:27]  
**Narration:** “Drain is the graceful maintenance step.” [file:27]

## Guided task

Walk through a safe scenario:
- identify node
- cordon node
- drain node
- observe where workloads go. [file:27][page:1]

## Hint flow

- Hint 1: Cordon stops future scheduling. [file:27]
- Hint 2: Drain handles existing workloads. [file:27]

## Expected learner outcome

The learner should explain why cordon and drain are paired concepts. [file:27]

## Quiz

1. What does `kubectl cordon` do? Marks a node unschedulable. [file:27]  
2. What does `kubectl drain` do? Evicts workloads for maintenance. [file:27]  
3. Why use both? Because one prevents new placements and the other handles current workloads. [file:27]  
4. Why is this safer than shutting down a node casually? Because it is workload-aware. [file:27][cite:43]  
5. What operational habit is reinforced? Planned maintenance. [file:27]

---

# Module 15 — AKS Operational Context

## Module goal

Teach AKS-specific awareness while keeping the course primarily Kubernetes-focused. [page:2]

## Slide sequence

### Slide 1 — What AKS manages
**Slide title:** Managed service does not mean no learning required. [page:2]  
**Slide copy:** AKS manages important cluster infrastructure concerns, but the learner still needs to understand Kubernetes behavior, resource design, and workload inspection. [page:2]  
**Narration:** “Managed means assisted, not automatic understanding.” [page:2]

### Slide 2 — Portable vs provider-specific knowledge
**Slide title:** What transfers across clouds? [page:2]  
**Slide copy:** Concepts like pods, Deployments, Services, and namespaces are portable Kubernetes knowledge, while some operational context is AKS-specific. [page:2]  
**Narration:** “You are learning Kubernetes with an AKS lens, not locking yourself into one cloud mentally.” [page:2]

### Slide 3 — Responsible cloud context
**Slide title:** Cloud relevance without cloud confusion. [cite:201][page:2]  
**Slide copy:** The course should connect naturally to the Azure direction of the broader DevOps Dojo platform without turning the Kubernetes path into pure Azure administration. [cite:201][page:2]  
**Narration:** “The center of gravity remains cluster behavior.” [cite:43]

## Guided task

Ask the learner to separate a list of concepts into:
- core Kubernetes
- AKS-specific context. [page:2]

## Hint flow

- Hint 1: Ask whether the concept exists in any Kubernetes environment. [page:2]
- Hint 2: If the concept is about Azure’s managed experience, it is likely AKS-specific context. [page:2]

## Expected learner outcome

The learner should distinguish portable Kubernetes knowledge from AKS flavor. [page:2]

## Quiz

1. Is AKS the same thing as Kubernetes everywhere? No, it is Azure’s managed Kubernetes service. [page:2]  
2. Are pods portable Kubernetes knowledge? Yes. [page:2]  
3. Are node pools relevant in AKS context? Yes. [page:2]  
4. Does managed service remove the need to understand manifests and `kubectl`? No. [page:2][web:211]  
5. What is the right learning attitude? Learn core Kubernetes through an AKS context, not instead of Kubernetes. [page:2]

---

# Module 16 — Capstone: Python App on AKS

## Module goal

Bring together cluster intuition, YAML, `kubectl`, failure handling, scaling, and AKS awareness in one realistic project. [cite:202][cite:200][page:2]

## Capstone file structure

Use a clean beginner-friendly layout:
- `namespace.yaml`
- `deployment.yaml`
- `service.yaml`
- `README.md`
- optional `manifests/` directory if you want stronger organization. [cite:202]

## Slide sequence

### Slide 1 — The mission
**Slide title:** Deploy the Python app to AKS. [cite:200][page:2]  
**Slide copy:** The Python app is already containerized from the Docker path; now the learner must deploy it into an AKS-oriented Kubernetes environment and operate it safely. [cite:200][page:2]  
**Narration:** “This capstone is not about learning a new app. It is about learning how the cluster behaves around that app.” [cite:202]

### Slide 2 — Read before acting
**Slide title:** Understand the system first. [cite:202]  
**Slide copy:** Before touching the terminal, the learner should inspect the cluster visual, explain the role of nodes and pods, and understand how the Service and Deployment relate. [cite:202][page:1][page:2]  
**Narration:** “Kubernetes punishes random action; it rewards mental models.” [cite:43]

### Slide 3 — Operate like an engineer
**Slide title:** Apply, inspect, test, recover. [web:211][page:1]  
**Slide copy:** The capstone should require application, inspection, a controlled failure scenario, scaling, and explanation of recovery behavior. [web:211][page:1]  
**Narration:** “The goal is not only to make it run once, but to understand what the cluster does when things change.” [page:1]

## Capstone learner workflow

1. Inspect the cluster visual and explain control plane, nodes, pods, and Service behavior. [page:2][page:1]  
2. Read `namespace.yaml`, `deployment.yaml`, and `service.yaml`. [cite:202]  
3. Apply the manifests with `kubectl apply -f`. [web:211]  
4. Inspect resources with `kubectl get` and `kubectl describe`. [web:211]  
5. Access the app using `kubectl port-forward`. [web:211]  
6. Trigger a controlled pod failure and explain why a replacement appears. [page:1]  
7. View logs to confirm workload behavior. [web:211]  
8. Scale the deployment. [file:27]  
9. Inspect rollout status during a change. [file:27]  
10. Explain what AKS manages for you and what Kubernetes knowledge you still needed to use. [page:2]

## Hints

- Hint 1: Always inspect after apply. [web:211]
- Hint 2: Pods are disposable; Services are the stable front. [page:1]
- Hint 3: When something breaks, ask whether it is the app, the pod, or the node. [page:2][page:1]

## Expected success state

The learner can:
- explain the cluster visually [cite:202]
- read the manifest intent [web:211]
- deploy the Python app [cite:200]
- inspect cluster state [web:211]
- observe self-healing [page:1]
- scale safely [file:27]
- describe how AKS relates to the workload without confusing AKS with Kubernetes itself. [page:2]

## Capstone quiz

1. Why did a new pod appear after the old one failed? Because Kubernetes was maintaining desired state for the managed workload. [page:1]  
2. Why is a Service important here? It provides more stable access while pods change underneath. [page:1]  
3. What was the best first inspection step after apply? Use `kubectl get` to see the current state. [web:211]  
4. What command gives deeper per-resource detail? `kubectl describe`. [web:211]  
5. What is the most important big-picture lesson? Kubernetes is a living system that reconciles toward declared state, and AKS gives you a managed way to run that system in Azure. [page:1][page:2]

# Lesson Production Notes

For early modules, spend more time on visuals than on commands. [cite:202]  
For middle modules, balance visual explanation with YAML reading and inspection workflows. [cite:202][web:211]  
For later modules, increase operational realism through debugging, scaling, node maintenance, and capstone reasoning. [file:27][cite:43]

# Final Standard

This Part 3 file should produce a Kubernetes course that feels visually intuitive first, operationally real second, and AKS-relevant throughout. [cite:202][page:2]  
The learner should leave with both conceptual confidence and practical `kubectl` habits, especially around failure, recovery, and cluster behavior. [page:1][web:211]
