# DevOps Dojo — Helm Lesson Content Master File

> Note: This is **Part 3** of the Helm curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Helm master blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The Helm course is intentionally a **follow-on path after Kubernetes**, because Helm is a packaging and release layer for Kubernetes rather than a replacement for understanding Kubernetes itself. [cite:202][page:3]  
Helm describes itself as the **package manager for Kubernetes**, so the learner should already understand resources like Deployments and Services before learning charts, values, and releases. [page:3][web:247]  
The course should feel like a guided instructor teaching how teams package, configure, install, upgrade, and roll back Kubernetes applications in a repeatable way. [page:3][file:27][cite:43]

## Global Teaching Rules

Every module should begin with the **problem Helm solves**, then move into chart structure, then into the release lifecycle, and only after that into hands-on Helm commands. [page:3][cite:43]  
The right-side teaching panel should behave like a narrated video lesson in slide form, with calm explanations, analogies, package-oriented reasoning, and safe upgrade/rollback thinking. [cite:43][cite:202]  
The center workspace should switch between **chart explorer mode**, **values/template editor mode**, and **terminal release mode** depending on the lesson. [web:128][page:3]

## Global Repetition Model

The learner should repeatedly practice this pattern throughout the course:
1. inspect the chart structure [web:247]  
2. understand the values surface [web:247]  
3. connect templates to generated Kubernetes resources [web:259][web:247]  
4. install the release [file:27][page:3]  
5. inspect release state [file:27]  
6. change values safely [web:247][web:254]  
7. upgrade carefully [file:27][web:258]  
8. verify the result [file:27]  
9. roll back if necessary. [file:27][web:258]

## Capstone Continuity

Use the same **Python application** from Docker and Kubernetes so the learner can focus on Helm’s role instead of learning a brand-new app. [cite:200][cite:202]  
The Helm course should teach how that familiar Python application becomes a reusable **chart-based release** rather than a pile of repeated raw manifests. [cite:200][page:3][web:247]

---

# Module 1 — Why Helm Exists

## Module goal

Help the learner understand why teams move from raw Kubernetes manifests to packaged deployment workflows. [page:3][cite:202]

## Slide sequence

### Slide 1 — The repetition problem
**Slide title:** Raw manifests work, but they repeat. [page:3]  
**Slide copy:** As applications grow, teams often manage multiple related Kubernetes files and repeated configuration changes, which makes packaging and reuse more valuable. [page:3][web:247]  
**Narration:** “Helm does not replace Kubernetes knowledge. It helps package Kubernetes work so it is easier to install, update, and reuse.” [page:3]

### Slide 2 — Helm’s role
**Slide title:** Kubernetes package management. [page:3]  
**Slide copy:** Helm is the package manager for Kubernetes. [page:3]  
**Narration:** “If raw manifests are the individual ingredients, Helm is the packaged deployment kit.” [cite:43][page:3]

### Slide 3 — Why this is separate from Kubernetes
**Slide title:** Learn the system first, then the package layer. [cite:202]  
**Slide copy:** Helm adds chart structure, values, releases, and lifecycle commands, so separating it from core Kubernetes keeps the learning path cleaner. [cite:202][web:247][web:258]  
**Narration:** “First learn how the cluster works. Then learn how teams package and manage apps on that cluster.” [cite:202][page:3]

## Guided task

Show the learner a small raw Python app manifest set and ask what becomes repetitive when the same app must be installed with slightly different settings in more than one environment. [cite:200][page:3][web:247]

## Hint flow

- Hint 1: Think about repeated names, image tags, replica counts, and environment-specific values. [web:247][web:254]
- Hint 2: Ask what kind of tool would help package those repeated patterns. [page:3]

## Expected learner outcome

The learner should explain that Helm helps package and manage Kubernetes applications more repeatably than copying raw manifests around. [page:3][web:247]

## Quiz

1. What is Helm? The package manager for Kubernetes. [page:3]  
2. Why is Helm taught after Kubernetes here? Because it builds on Kubernetes concepts rather than replacing them. [cite:202][page:3]  
3. What problem does Helm help reduce? Repetition and harder-to-manage raw manifest workflows. [page:3][web:247]  
4. Does Helm remove the need to understand Kubernetes resources? No. [cite:202][page:3]  
5. What is the best beginner mental model? Helm packages Kubernetes application deployment logic into reusable releases. [page:3][web:247]

---

# Module 2 — Chart and Release Mental Model

## Module goal

Teach the difference between a **chart** and a **release** so the learner stops confusing the package with the installed instance. [web:247][page:3]

## Slide sequence

### Slide 1 — What a chart is
**Slide title:** A chart is the package. [web:247]  
**Slide copy:** Helm uses a packaging format called a chart, and a chart is a collection of files that describe a related set of Kubernetes resources. [web:247]  
**Narration:** “A chart is the reusable deployment package, not the running installation itself.” [web:247]

### Slide 2 — What a release is
**Slide title:** A release is the installed instance. [page:3][file:27]  
**Slide copy:** When you install a chart, you create a release that Helm can later inspect, upgrade, and roll back. [file:27][web:258]  
**Narration:** “One chart can lead to one or many releases across environments.” [page:3]

### Slide 3 — Why the distinction matters
**Slide title:** Package versus installed reality. [page:3]  
**Slide copy:** Good Helm operators know whether they are changing the reusable chart, the values supplied to it, or the currently installed release. [page:3][web:247][web:254]  
**Narration:** “Mixing those layers causes confusion fast.” [cite:43]

## Guided task

Show a chart folder and a separate installed release name, then ask the learner which one is the reusable source and which one is the active deployment instance. [web:247][page:3]

## Hint flow

- Hint 1: One is a directory of files. [web:247]
- Hint 2: One is something Helm can list and report status for. [file:27]

## Expected learner outcome

The learner should explain that a chart is the package and a release is the installed chart instance. [web:247][page:3]

## Quiz

1. What is a chart? A package of files describing related Kubernetes resources. [web:247]  
2. What is a release? An installed instance of a chart. [page:3][file:27]  
3. Can one chart be used more than once? Yes, across different releases and environments. [page:3][web:247]  
4. Which concept does `helm status` relate to more directly? The release. [file:27]  
5. Why is this distinction important? Because packaging and installed state are not the same thing. [page:3]

---

# Module 3 — Reading Chart Structure

## Module goal

Teach the learner how to read a Helm chart folder without getting lost. [web:247]

## Slide sequence

### Slide 1 — Chart anatomy
**Slide title:** What lives inside a chart? [web:247]  
**Slide copy:** A typical chart can include files such as `Chart.yaml`, `README.md`, `values.yaml`, `charts/`, `crds/`, and `templates/`. [web:247]  
**Narration:** “The goal is not to memorize every optional folder at once, but to understand the role each major part plays.” [web:247]

### Slide 2 — Metadata and defaults
**Slide title:** Metadata and default configuration. [web:247]  
**Slide copy:** `Chart.yaml` holds chart information, and `values.yaml` contains default configuration values. [web:247]  
**Narration:** “Chart metadata describes the package; values describe the default knobs.” [web:247]

### Slide 3 — Templates
**Slide title:** Templates become Kubernetes resources. [web:247][web:259]  
**Slide copy:** The `templates/` directory contains templates that combine with values to generate valid Kubernetes manifests. [web:247]  
**Narration:** “Templates are where reuse becomes real.” [web:259][web:247]

## Guided task

Open a sample Python app chart and label:
- `Chart.yaml`
- `values.yaml`
- `templates/`
- `README.md`. [web:247][cite:200]

## Hint flow

- Hint 1: Ask which file explains what the chart is. [web:247]
- Hint 2: Ask which file looks like the safest place to change default settings. [web:247]

## Expected learner outcome

The learner should describe the basic role of chart metadata, default values, and templates. [web:247]

## Quiz

1. What file holds chart metadata? `Chart.yaml`. [web:247]  
2. What file holds default values? `values.yaml`. [web:247]  
3. What folder usually contains templated Kubernetes resources? `templates/`. [web:247]  
4. What is the purpose of templates in Helm? To generate manifests using chart logic and values. [web:247][web:259]  
5. Why does this structure matter? Because readable packaging depends on understandable chart anatomy. [web:247][cite:43]

---

# Module 4 — Values and Safe Configuration

## Module goal

Teach the learner that **values** are the main safe configuration surface for many Helm workflows. [web:247][web:254]

## Slide sequence

### Slide 1 — Why values matter
**Slide title:** Operators change values more often than templates. [web:247][web:254]  
**Slide copy:** A chart may include default values in `values.yaml`, and Helm commands can override those values using additional files or settings. [web:247][web:254]  
**Narration:** “Values are often where day-to-day environment customization begins.” [web:254]

### Slide 2 — Values as knobs
**Slide title:** Change behavior without rewriting the chart. [web:254]  
**Slide copy:** Helm supports overrides through values files and command-line settings, which makes charts more reusable across environments. [web:254]  
**Narration:** “The same chart can behave differently depending on the values you feed it.” [web:254]

### Slide 3 — Why readable values matter
**Slide title:** Values should not feel like mystery switches. [cite:43]  
**Slide copy:** If values are unclear, operating the release becomes harder and riskier. [cite:43]  
**Narration:** “Configuration should help operators, not confuse them.” [cite:43]

## Guided task

Show a `values.yaml` for the Python app and ask the learner to identify likely fields for:
- image tag
- replica count
- service port. [web:247][web:254][cite:200]

## Hint flow

- Hint 1: Think about the most common deployment knobs. [web:254]
- Hint 2: Ask which settings would change between environments without changing the chart’s core packaging logic. [web:247]

## Expected learner outcome

The learner should explain that values are the intended customization layer and that clear values improve safe operations. [web:247][web:254]

## Quiz

1. What file commonly holds default chart values? `values.yaml`. [web:247]  
2. Can Helm override values using additional files? Yes. [web:247][web:254]  
3. Why are values useful? They let teams reuse the same chart with different settings. [web:254][page:3]  
4. Should operators always edit templates first for small config changes? No, values are often the safer first surface. [web:247][web:254]  
5. What is the biggest risk of confusing values? Harder and riskier operations. [cite:43]

---

# Module 5 — Templates and Generated Resources

## Module goal

Teach how values and templates combine to generate Kubernetes resources. [web:247][web:259]

## Slide sequence

### Slide 1 — Templates are not raw manifests
**Slide title:** The file is a pattern, not the final object. [web:259]  
**Slide copy:** Helm templates are chart files that become Kubernetes manifests after values and template logic are applied. [web:259][web:247]  
**Narration:** “This is the abstraction layer that makes Helm powerful and sometimes confusing.” [page:3]

### Slide 2 — Why templates exist
**Slide title:** Reuse without copy-paste chaos. [web:247][web:259]  
**Slide copy:** Templates let teams generate related manifest variations without manually maintaining many duplicated files. [web:259][web:247]  
**Narration:** “The point is not cleverness. The point is repeatable deployment logic.” [cite:43]

### Slide 3 — Keep Kubernetes visible
**Slide title:** Do not hide the underlying resource meaning. [cite:202]  
**Slide copy:** Even when using templates, learners still need to understand the Kubernetes resources that the chart will generate. [cite:202][page:3]  
**Narration:** “Helm helps package Kubernetes. It does not make Kubernetes optional.” [page:3]

## Guided task

Show a simple templated Deployment snippet and ask the learner to connect:
- image repository
- image tag
- replica count  
to values coming from `values.yaml`. [web:247][web:259]

## Hint flow

- Hint 1: Ask what should stay reusable and what should stay configurable. [web:247]
- Hint 2: Ask where the default setting likely came from. [web:247]

## Expected learner outcome

The learner should explain that templates turn configurable chart inputs into Kubernetes resources. [web:259][web:247]

## Quiz

1. Are Helm templates the same as final raw manifests? No. [web:259]  
2. What do templates combine with to generate manifests? Values. [web:247]  
3. Why do templates exist? To support reusable packaging and configuration. [web:259][web:247]  
4. Should Helm learners still understand Deployments and Services underneath? Yes. [cite:202][page:3]  
5. What is the key risk here? Hiding core Kubernetes meaning behind abstraction. [cite:202]

---

# Module 6 — Repositories and Finding Charts

## Module goal

Teach the learner that Helm packages come from somewhere and that source awareness matters. [file:27]

## Slide sequence

### Slide 1 — Package sources
**Slide title:** Charts have origins. [file:27]  
**Slide copy:** `helm repo` helps manage chart repositories, which is part of how teams discover and use packaged charts. [file:27]  
**Narration:** “A package is only as trustworthy as its source and your understanding of it.” [cite:43]

### Slide 2 — Local chart versus repo chart
**Slide title:** What you write versus what you consume. [page:3]  
**Slide copy:** Helm workflows can involve both charts you author locally and charts you pull from repositories. [page:3][file:27]  
**Narration:** “Sometimes you build the package. Sometimes you consume a package. Often you do both.” [page:3]

### Slide 3 — Trust and maintainability
**Slide title:** Know where your package came from. [cite:43]  
**Slide copy:** Package source awareness supports safer operations and better maintenance decisions. [cite:43]  
**Narration:** “Blind package consumption is a weak production habit.” [cite:43]

## Guided task

Ask the learner to distinguish between:
- a chart folder in the local repo
- a chart fetched from a Helm repository. [file:27][page:3]

## Hint flow

- Hint 1: One is local source code. [page:3]
- Hint 2: One is a packaged source you reference through repo workflows. [file:27]

## Expected learner outcome

The learner should explain that Helm repos are chart sources and that chart trust matters. [file:27][cite:43]

## Quiz

1. What command area helps manage chart repositories? `helm repo`. [file:27]  
2. Can Helm be used with local charts too? Yes. [page:3]  
3. Why does source awareness matter? Because teams should understand and trust the packages they use. [cite:43]  
4. Is every chart something you authored yourself? No. [page:3][file:27]  
5. What habit is reinforced here? Package source awareness. [cite:43]

---

# Module 7 — First Install

## Module goal

Teach `helm install` as the first real release action. [file:27][page:3]

## Slide sequence

### Slide 1 — Install creates a release
**Slide title:** From package to deployed instance. [file:27][page:3]  
**Slide copy:** `helm install` creates a release from a chart. [file:27]  
**Narration:** “This is where the package becomes operational reality.” [page:3]

### Slide 2 — Install is not blind trust
**Slide title:** Install, then inspect. [cite:43]  
**Slide copy:** Good operators do not assume success just because the install command ran. [cite:43][file:27]  
**Narration:** “Release lifecycle always includes verification.” [cite:43]

### Slide 3 — Python app continuity
**Slide title:** Install a familiar app, learn a new layer. [cite:200]  
**Slide copy:** Using the same Python app keeps learner focus on Helm’s install behavior rather than on a new application. [cite:200][cite:202]  
**Narration:** “Same app, new deployment method.” [cite:200]

## Guided task

Run a first install for the Python app chart and ask the learner:
- what the release name is
- what chart was installed
- what should be inspected next. [file:27][cite:200]

## Hint flow

- Hint 1: Install creates the release, not just files. [file:27]
- Hint 2: After install, check status and resources. [file:27]

## Expected learner outcome

The learner should explain that `helm install` creates a named release from a chart. [file:27][page:3]

## Quiz

1. What does `helm install` create? A release from a chart. [file:27]  
2. Is install the end of the workflow? No, inspection follows. [cite:43][file:27]  
3. Why reuse the Python app here? To reduce app-learning overhead and focus on Helm. [cite:200][cite:202]  
4. Is a release the same thing as a chart folder? No. [page:3][web:247]  
5. What habit matters after install? Verify the result. [cite:43]

---

# Module 8 — List and Status

## Module goal

Teach the learner how to see what is installed and how a release is behaving. [file:27]

## Slide sequence

### Slide 1 — Listing releases
**Slide title:** What is currently installed? [file:27]  
**Slide copy:** `helm list` shows releases. [file:27]  
**Narration:** “Before changing a system, know what is there.” [cite:43]

### Slide 2 — Inspecting one release
**Slide title:** What is happening with this release? [file:27]  
**Slide copy:** `helm status` provides details about a release. [file:27]  
**Narration:** “List gives inventory; status gives a deeper read.” [file:27]

### Slide 3 — Release awareness as discipline
**Slide title:** Good operators stay release-aware. [cite:43]  
**Slide copy:** Release visibility is a basic safety habit before upgrades or recovery actions. [cite:43][file:27]  
**Narration:** “Do not operate from memory when the tool can tell you the truth.” [cite:43]

## Guided task

Run:
- `helm list`
- `helm status <release-name>` [file:27]

Then ask the learner to explain the difference between these outputs. [file:27]

## Hint flow

- Hint 1: One is broader and inventory-oriented. [file:27]
- Hint 2: One is narrower and release-specific. [file:27]

## Expected learner outcome

The learner should know when to use `helm list` and when to use `helm status`. [file:27]

## Quiz

1. What does `helm list` show? Releases. [file:27]  
2. What does `helm status` show? Details about a release. [file:27]  
3. Which command is better for checking whether a release exists at all? `helm list`. [file:27]  
4. Which command is better for one release’s condition? `helm status`. [file:27]  
5. What habit is reinforced? Inspect before changing. [cite:43]

---

# Module 9 — Safe Upgrades

## Module goal

Teach `helm upgrade` as a controlled release change rather than a casual overwrite. [file:27][web:258]

## Slide sequence

### Slide 1 — Upgrade changes a release
**Slide title:** Change the installed instance carefully. [file:27][web:258]  
**Slide copy:** `helm upgrade` updates an existing release. [file:27][web:258]  
**Narration:** “Upgrade is where packaging meets operational responsibility.” [page:3]

### Slide 2 — Safety flags and waiting
**Slide title:** Upgrades should be observed. [web:258]  
**Slide copy:** Helm’s upgrade command supports safety-oriented behaviors such as waiting for resources and rolling back on failure depending on flags used. [web:258]  
**Narration:** “The lesson is not only the command name; it is the mindset of safe change.” [web:258][cite:43]

### Slide 3 — Values-driven updates
**Slide title:** Change the right layer. [web:254][web:258]  
**Slide copy:** Upgrades commonly pair a chart with updated values rather than manually editing live resources. [web:254][web:258]  
**Narration:** “Upgrade the release through the package logic, not through ad hoc drift.” [cite:43]

## Guided task

Simulate a safe Python app change such as:
- image tag update
- replica change
- service tweak through values. [web:254][cite:200]

Then run an upgrade and inspect the release again. [file:27][web:258]

## Hint flow

- Hint 1: Ask whether you are changing the chart logic or only its values. [web:247][web:254]
- Hint 2: Ask what should be verified after the upgrade completes. [file:27]

## Expected learner outcome

The learner should explain that `helm upgrade` changes an existing release and should be followed by verification. [file:27][web:258]

## Quiz

1. What command updates an existing release? `helm upgrade`. [file:27][web:258]  
2. Should upgrades be treated casually? No. [cite:43][web:258]  
3. What is a common safe pattern for upgrades? Adjust values and verify the result. [web:254][web:258]  
4. Why is post-upgrade inspection important? Because a command finishing is not the same as a healthy deployment. [cite:43][file:27]  
5. What operational habit is taught here? Controlled release change. [web:258]

---

# Module 10 — Rollback and Recovery

## Module goal

Teach `helm rollback` as a confidence-building recovery tool. [file:27][web:258]

## Slide sequence

### Slide 1 — Recovery is part of release management
**Slide title:** Safe systems plan for bad changes. [web:258][cite:43]  
**Slide copy:** Helm supports rolling a release back when an upgrade goes wrong. [file:27][web:258]  
**Narration:** “Rollback is not failure in the learning sense. It is mature operational behavior.” [cite:43]

### Slide 2 — Why rollback matters
**Slide title:** Confidence to change comes from confidence to recover. [web:258]  
**Slide copy:** Teams deploy more safely when they understand recovery paths and release history. [web:258]  
**Narration:** “Fear drops when recovery is real.” [cite:43]

### Slide 3 — Recovery is not guesswork
**Slide title:** Roll back with intention. [file:27][web:258]  
**Slide copy:** `helm rollback` is a release lifecycle command, not an improvised manual fix. [file:27][web:258]  
**Narration:** “Good recovery is structured.” [cite:43]

## Guided task

Trigger a controlled bad release state in the Python app and recover with rollback, then inspect the release status again. [file:27][web:258][cite:200]

## Hint flow

- Hint 1: Think about which release action is designed for recovery. [file:27]
- Hint 2: After rollback, confirm the current release condition. [file:27]

## Expected learner outcome

The learner should explain why rollback increases deployment confidence and why it belongs in normal operational thinking. [web:258][cite:43]

## Quiz

1. What command is used to recover to an earlier Helm release state? `helm rollback`. [file:27]  
2. Why does rollback matter? It gives teams a structured recovery path. [web:258]  
3. Should rollback be treated as an emergency-only mystery? No, it is a standard lifecycle capability. [web:258][cite:43]  
4. What should follow a rollback? Status verification and workload inspection. [file:27]  
5. What mindset is reinforced? Safe change includes safe recovery. [cite:43]

---

# Module 11 — Chart Readability and Team Use

## Module goal

Teach that Helm abstraction should stay readable and team-friendly rather than becoming clever and opaque. [cite:43][web:247]

## Slide sequence

### Slide 1 — Packages should communicate intent
**Slide title:** Reuse is good, confusion is not. [cite:43]  
**Slide copy:** Good charts make it easier for operators to understand what can be changed and what the package is meant to deploy. [cite:43][web:247]  
**Narration:** “If the chart is hard to read, operating it becomes harder too.” [cite:43]

### Slide 2 — Values should help operators
**Slide title:** A value should feel like a clear control. [web:254]  
**Slide copy:** Values are most useful when operators can understand what they influence without reading the whole chart internals every time. [web:254][cite:43]  
**Narration:** “Readable configuration lowers operational risk.” [cite:43]

### Slide 3 — Do not over-hide Kubernetes
**Slide title:** Keep the underlying app understandable. [cite:202][page:3]  
**Slide copy:** Helm packaging should reduce repetition without hiding the Kubernetes intent so deeply that troubleshooting becomes harder. [cite:202][page:3]  
**Narration:** “Reusable does not have to mean mysterious.” [cite:43]

## Guided task

Show a messy beginner chart and ask the learner to identify:
- confusing values
- unclear structure
- hidden deployment intent. [web:247][web:254]

## Hint flow

- Hint 1: Ask whether an operator could change one safe setting confidently. [web:254]
- Hint 2: Ask whether the chart still reveals what app resources it manages. [page:3]

## Expected learner outcome

The learner should explain why readability is part of chart quality. [cite:43][web:247]

## Quiz

1. Why does chart readability matter? Because operators need to understand what they are deploying and changing. [cite:43][web:247]  
2. Should good values feel mysterious? No. [web:254][cite:43]  
3. What is the danger of too much abstraction? Harder troubleshooting and weaker operational clarity. [cite:202][page:3]  
4. What should a good chart reduce? Repetition, not understanding. [page:3][web:247]  
5. What is the key lesson? Maintainability is part of correctness. [cite:43]

---

# Module 12 — Capstone: Python App Helm Release Workflow

## Module goal

Bring together chart structure, values, install, status, upgrade, and rollback in one realistic release-management project. [cite:200][cite:202][file:27][page:3]

## Capstone file structure

Use a clean beginner chart structure with:
- `Chart.yaml`
- `values.yaml`
- `templates/`
- `README.md` [web:247]

You may also include optional supporting files such as:
- `.helmignore`
- `templates/NOTES.txt`
- `templates/_helpers.tpl`  
if they improve realism without overloading the learner. [web:247]

## Slide sequence

### Slide 1 — The mission
**Slide title:** Package the Python app cleanly. [cite:200][page:3]  
**Slide copy:** The Python application already exists from Docker and Kubernetes, but now the learner must package it as a reusable Helm chart and operate it as a release. [cite:200][cite:202][page:3]  
**Narration:** “This capstone is about release discipline, not about learning a new app.” [cite:200]

### Slide 2 — Think in packages and releases
**Slide title:** Build once, operate repeatedly. [web:247][page:3]  
**Slide copy:** The chart should capture reusable deployment logic while values provide safe configuration knobs. [web:247][web:254]  
**Narration:** “The point of Helm is not only installation. It is repeatable release management.” [page:3]

### Slide 3 — Operate with confidence
**Slide title:** Install, inspect, upgrade, recover. [file:27][web:258]  
**Slide copy:** The capstone should require install, release inspection, safe value changes, upgrade, and rollback-based recovery. [file:27][web:258]  
**Narration:** “A complete Helm workflow includes both change and recovery.” [web:258]

## Capstone learner workflow

1. Inspect the chart structure and explain what `Chart.yaml`, `values.yaml`, and `templates/` are for. [web:247]  
2. Explain which values are likely operator-facing knobs for the Python app. [web:254][cite:200]  
3. Install the chart using `helm install`. [file:27]  
4. Inspect the installed release with `helm list` and `helm status`. [file:27]  
5. Make one safe configuration change using values. [web:254]  
6. Upgrade the release with `helm upgrade`. [file:27][web:258]  
7. Inspect the result with Helm and Kubernetes inspection commands as needed. [file:27][cite:202]  
8. Trigger one controlled bad release state. [web:258]  
9. Recover with `helm rollback`. [file:27][web:258]  
10. Explain why Helm helped package and operate the app more cleanly than repeating raw manifests. [page:3][web:247]

## Hints

- Hint 1: The chart is the package; the release is the installed instance. [web:247][page:3]
- Hint 2: Values are often the safest first place to customize behavior. [web:247][web:254]
- Hint 3: Install and upgrade are not complete until you inspect status. [file:27]
- Hint 4: Recovery is part of the workflow, not an afterthought. [web:258]

## Expected success state

The learner can:
- explain the chart structure [web:247]
- identify useful values [web:254]
- install a release [file:27]
- inspect release state [file:27]
- perform a safe upgrade [file:27][web:258]
- recover with rollback [file:27][web:258]
- describe why Helm belongs after Kubernetes in the DevOps Dojo progression. [cite:202][page:3]

## Capstone quiz

1. What is the difference between a chart and a release? A chart is the package and a release is the installed instance. [web:247][page:3]  
2. Which file commonly holds default configuration values? `values.yaml`. [web:247]  
3. Which command installs a release? `helm install`. [file:27]  
4. Which command updates an existing release? `helm upgrade`. [file:27][web:258]  
5. Which command supports structured recovery after a bad change? `helm rollback`. [file:27][web:258]

# Lesson Production Notes

For early modules, spend more time on the chart-versus-release mental model than on command speed. [page:3][cite:43]  
For middle modules, balance chart reading with values reasoning and release inspection. [web:247][web:254][file:27]  
For later modules, increase operational realism through upgrade risk, rollback logic, and capstone release management. [web:258][cite:43]

# Final Standard

This Part 3 file should produce a Helm course that feels packaging-focused, release-aware, and tightly connected to the Kubernetes path without overloading the core Kubernetes course itself. [cite:202][page:3]  
The learner should leave with both conceptual confidence about charts and practical confidence about install, status, upgrade, and rollback workflows. [web:247][file:27][web:258]
