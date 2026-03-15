# DevOps Dojo — Terraform Lesson Content Master File

> Note: This is **Part 3** of the Terraform curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Terraform master blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The Terraform path is intentionally **Azure-focused**, because your broader DevOps Dojo direction already uses Azure continuity and the Terraform capstone is Azure-oriented. [cite:201]  
The course should teach Terraform as a file-based infrastructure workflow: write configuration, initialize providers, review plan output, apply safely, inspect results, and manage change intentionally. [web:262][web:181][web:263]

## Global Teaching Rules

Every module should begin with the declarative mental model before the CLI steps. [cite:43][web:262]  
The right-side teaching panel should feel like a narrated explainer beside a VS Code-style editor with `.tf` files in the center and the terminal below. [cite:202][cite:43]  
The learner should repeatedly edit Terraform files, run `terraform init`, inspect `terraform plan`, approve `terraform apply`, and understand what changed before making the next edit. [web:181][web:262][web:263]

## Constant Training Project

Use one Azure-oriented Terraform project throughout the path. [cite:201][web:181]

Recommended file structure:
- `main.tf` [web:181]
- `variables.tf` [web:181]
- `outputs.tf` [web:181]
- `providers.tf` or provider block location [web:261]
- optional `modules/` later in the course. [web:178]

---

# Module 1 — What Terraform Is

## Module goal

Help the learner understand infrastructure as code before they touch the CLI. [web:262][cite:43]

### Slide 1 — Clicks do not scale well
**Slide title:** Manual cloud setup is hard to repeat. [web:262]  
**Slide copy:** Terraform lets teams define infrastructure in code so it can be reviewed, reused, and applied consistently. [web:262]  
**Narration:** “Terraform shifts infrastructure from memory and clicking into files and predictable workflow.” [web:262]

### Slide 2 — Declarative model
**Slide title:** Describe what you want. [web:262][cite:43]  
**Slide copy:** Terraform is declarative, which means you define the target infrastructure and Terraform works out the steps to reach that state. [web:262]  
**Narration:** “You describe the destination more than the exact manual sequence.” [cite:43]

### Guided task
Ask the learner to compare click-based Azure setup with file-based infrastructure definition. [web:262][cite:201]

### Quiz
1. What is Terraform used for? Defining and managing infrastructure as code. [web:262]  
2. What does declarative mean here? You describe the desired target state. [web:262]  
3. Why is this useful? It improves repeatability and reviewability. [web:262]  
4. Is Terraform Azure-only? No, but this course is Azure-focused. [web:262][cite:201]  
5. What is the main mental model? Infrastructure can be treated like code. [web:262][cite:43]

---

# Module 2 — Azure Setup and Prerequisites

## Module goal

Teach the learner what must exist before Terraform can manage Azure resources. [web:261][web:262]

### Slide 1 — Core tools
**Slide title:** Prepare the workstation. [web:261]  
**Slide copy:** A standard Azure Terraform workflow typically involves Terraform CLI, Azure authentication, and a target Azure subscription. [web:261][web:262]  
**Narration:** “Before writing infra, you need the toolchain and the cloud context.” [web:261]

### Slide 2 — Provider idea
**Slide title:** Terraform talks through providers. [web:261]  
**Slide copy:** Terraform uses providers to communicate with platforms such as Azure. [web:261]  
**Narration:** “The provider is the bridge between your code and the cloud platform.” [web:261]

### Guided task
Identify the required setup components before running the first Terraform command in an Azure project. [web:261][cite:201]

### Quiz
1. What platform is this Terraform course focused on? Azure. [cite:201]  
2. What tool does the learner need locally? Terraform CLI. [web:261]  
3. Why does authentication matter? Terraform needs access to manage Azure resources. [web:261][web:262]  
4. What is a provider? The integration layer between Terraform and a platform. [web:261]  
5. What is the habit here? Set up environment before deployment. [cite:43]

---

# Module 3 — Core Files and Project Structure

## Module goal

Teach the learner the basic Terraform file layout. [web:181]

### Slide 1 — Main configuration
**Slide title:** `main.tf` usually holds the core resources. [web:181]  
**Slide copy:** A beginner-friendly Terraform project often starts with `main.tf`, `variables.tf`, and `outputs.tf`. [web:181]  
**Narration:** “File names are not magic, but clear structure helps a lot.” [cite:43]

### Slide 2 — Inputs and outputs
**Slide title:** Variables in, outputs out. [web:181]  
**Slide copy:** Variables help parameterize configuration, while outputs help surface important resulting values. [web:181]  
**Narration:** “Inputs shape the deployment, and outputs help humans use the result.” [web:181]

### Guided task
Open the starter Terraform project and label which file likely contains resources, inputs, and surfaced results. [web:181]

### Quiz
1. What file often contains core resource definitions? `main.tf`. [web:181]  
2. What file often contains input declarations? `variables.tf`. [web:181]  
3. What file often contains surfaced results? `outputs.tf`. [web:181]  
4. Why do outputs matter? They help reveal important resulting values. [web:181]  
5. What is the lesson? Good structure supports readable infrastructure code. [cite:43]

---

# Module 4 — `terraform init`

## Module goal

Teach what initialization does and why it must happen before planning or applying. [web:181][web:261]

### Slide 1 — Initialization
**Slide title:** Prepare the working directory. [web:181]  
**Slide copy:** `terraform init` initializes the working directory and installs required provider plugins and dependencies. [web:181][web:261]  
**Narration:** “Init makes the project ready to work with.” [web:181]

### Slide 2 — Why init matters
**Slide title:** Terraform needs context before action. [web:261]  
**Slide copy:** Planning and applying depend on initialization, because Terraform needs provider and project setup first. [web:261][web:181]  
**Narration:** “Init is not optional setup noise. It is the first real project preparation step.” [web:181]

### Guided task
Run `terraform init` in the Azure starter project and explain what changed in the working directory. [web:181][web:261]

### Quiz
1. What does `terraform init` do? Initializes the working directory and installs needed dependencies. [web:181][web:261]  
2. Should it usually run before planning? Yes. [web:181]  
3. Why is it needed? Terraform must prepare the project environment first. [web:261]  
4. Does init create the Azure resources? No. [web:181]  
5. What is the key habit? Initialize before acting. [cite:43]

---

# Module 5 — First Azure Resource

## Module goal

Teach the learner how to read and understand a simple Azure resource block. [web:181][cite:201]

### Slide 1 — Resource block
**Slide title:** Define one thing clearly. [web:181]  
**Slide copy:** Azure quickstarts commonly begin with simple resources such as a resource group to show how Terraform resource blocks work. [web:181]  
**Narration:** “One clear resource is enough to teach the pattern.” [web:181]

### Slide 2 — Resource identity and settings
**Slide title:** Names, location, and arguments matter. [web:181]  
**Slide copy:** A resource block includes type, local name, and configuration arguments like Azure region or resource naming. [web:181]  
**Narration:** “This is where infrastructure intent becomes concrete.” [web:181]

### Guided task
Read a resource group definition and identify which parts represent resource type, local identifier, and configuration values. [web:181]

### Quiz
1. What is a simple first Azure resource to teach? A resource group. [web:181]  
2. What does a resource block contain? Type, local name, and arguments. [web:181]  
3. Why is this useful? It teaches the pattern for broader Azure resources. [web:181]  
4. Is resource identity the same as every runtime detail? No. [web:181]  
5. What is the lesson? Terraform resources are readable declarations. [web:181]

---

# Module 6 — Variables and Outputs

## Module goal

Teach clean parameterization and readable results. [web:181]

### Slide 1 — Variables
**Slide title:** Stop hardcoding everything. [web:181]  
**Slide copy:** Variables make Terraform configuration more reusable by allowing inputs to change without rewriting core resource logic. [web:181]  
**Narration:** “Variables are one of the first steps from one-off config to reusable infrastructure code.” [web:181]

### Slide 2 — Outputs
**Slide title:** Surface what the learner needs next. [web:181]  
**Slide copy:** Outputs expose important values after apply, which helps later use and understanding. [web:181]  
**Narration:** “If Terraform created something important, outputs help reveal it cleanly.” [web:181]

### Guided task
Add one variable for naming or location and one output for a key Azure value. [web:181]

### Quiz
1. Why use variables? To make configuration reusable and adjustable. [web:181]  
2. Why use outputs? To show important resulting values. [web:181]  
3. Should every value be hardcoded? No. [web:181]  
4. What do outputs improve? Visibility after apply. [web:181]  
5. What is the key lesson? Inputs and outputs improve maintainability. [web:181]

---

# Module 7 — Plan and Apply

## Module goal

Teach the learner to read proposed changes before approving real infrastructure actions. [web:262][web:181]

### Slide 1 — Plan first
**Slide title:** Preview before change. [web:262][web:181]  
**Slide copy:** `terraform plan` shows what Terraform intends to create, change, or destroy before those actions happen. [web:262][web:181]  
**Narration:** “Plan is where the learner slows down and reads the consequences.” [cite:43]

### Slide 2 — Apply
**Slide title:** Change happens here. [web:262][web:181]  
**Slide copy:** `terraform apply` performs the approved actions. [web:262][web:181]  
**Narration:** “Apply is the point where code becomes real infrastructure.” [web:262]

### Guided task
Run plan, interpret the proposed changes, then approve apply only after understanding what will happen. [web:262][web:181]

### Quiz
1. What does `terraform plan` do? Shows intended changes before they happen. [web:262][web:181]  
2. What does `terraform apply` do? Executes the approved changes. [web:262][web:181]  
3. Why is plan important? It supports review before real change. [cite:43][web:262]  
4. Should operators skip reading the plan? No. [cite:43]  
5. What habit matters most here? Review before apply. [cite:43]

---

# Module 8 — State and Change Awareness

## Module goal

Teach that Terraform tracks real infrastructure over time rather than acting like a one-time script. [web:263]

### Slide 1 — Infrastructure memory
**Slide title:** Terraform remembers what it manages. [web:263]  
**Slide copy:** Terraform uses state to understand existing managed infrastructure and decide what changes are needed. [web:263]  
**Narration:** “State is part of why Terraform can compare desired configuration with current reality.” [web:263]

### Slide 2 — Why drift matters
**Slide title:** Out-of-band changes cause confusion. [web:263][cite:43]  
**Slide copy:** When infrastructure changes outside Terraform, the comparison between code and reality can become harder to reason about. [web:263]  
**Narration:** “Managed systems work best when the source of truth is respected.” [cite:43]

### Guided task
Explain how Terraform knows whether it needs to create, update, or leave an Azure resource unchanged. [web:263]

### Quiz
1. What helps Terraform understand current managed infrastructure? State. [web:263]  
2. Why does state matter? It supports change planning against real infrastructure. [web:263]  
3. What is drift in simple terms? Reality changing outside the declared Terraform workflow. [web:263][cite:43]  
4. Why can drift be a problem? It makes intended versus actual state harder to reconcile. [web:263]  
5. What is the lesson? Terraform is an ongoing management system, not a one-time script. [web:263]

---

# Module 9 — Modules and Reuse

## Module goal

Teach reuse without losing readability. [web:178]

### Slide 1 — Why modules exist
**Slide title:** Reuse repeated infrastructure patterns. [web:178]  
**Slide copy:** Modules help organize and reuse Terraform configuration so teams do not repeat the same patterns everywhere. [web:178]  
**Narration:** “A module is a packaging tool for infrastructure logic.” [web:178]

### Slide 2 — Azure angle
**Slide title:** Reuse is important in Azure environments too. [web:178][cite:201]  
**Slide copy:** Azure Verified Modules are one practical example of reusable Azure-focused Terraform patterns. [web:178]  
**Narration:** “Reuse matters when teams scale beyond one small file.” [web:178]

### Guided task
Ask the learner which parts of a Terraform project should stay in the root config and which should be moved into a reusable module. [web:178]

### Quiz
1. Why use modules? To organize and reuse infrastructure patterns. [web:178]  
2. Does reuse help readability when done well? Yes. [web:178][cite:43]  
3. What is an Azure-flavored example of reusable patterns? Azure Verified Modules. [web:178]  
4. Should every file become a module immediately? No. [cite:43]  
5. What is the main lesson? Reuse should improve clarity, not hide intent. [web:178][cite:43]

---

# Module 10 — Capstone: Azure Terraform Delivery

## Module goal

Bring together file structure, init, plan, apply, outputs, state awareness, and Azure-focused infrastructure reasoning in one realistic project. [cite:201][web:262][web:181]

## Capstone story

A team wants a repeatable Azure infrastructure setup rather than manual portal clicks. [web:262][cite:201]  
The learner must prepare the Terraform project, initialize it, review the plan, apply the changes, inspect the outputs, and explain the deployment in clear Azure-focused terms. [web:181][web:262]

## Capstone workflow

1. Inspect the Terraform file structure. [web:181]  
2. Explain the provider and authentication context. [web:261]  
3. Run `terraform init`. [web:181]  
4. Read a simple Azure resource definition. [web:181]  
5. Adjust one variable. [web:181]  
6. Run `terraform plan`. [web:262]  
7. Review the proposed changes carefully. [cite:43][web:262]  
8. Run `terraform apply`. [web:262]  
9. Inspect outputs. [web:181]  
10. Explain how Terraform used code to create Azure infrastructure predictably. [web:262][cite:201]

## Final Standard

This Part 3 file should produce a Terraform course that feels calm, Azure-relevant, file-oriented, and operationally realistic. [cite:201][web:262][cite:202]  
The learner should leave with both Terraform CLI familiarity and a stronger habit of reading infrastructure code and planned changes before approval. [web:181][web:262][cite:43]
