# DevOps Dojo — Docker Lesson Content Master File

> Note: This is **Part 3** of the Docker curriculum architecture: the implementation-ready lesson content file. Remove citation brackets before saving the production file. [cite:202]

## Course Positioning

This file converts the Docker master blueprint into lesson-ready content for the actual DevOps Dojo experience. [cite:202]  
The Docker path is intentionally **editor-first** and uses a **Python application** so the learner focuses on packaging, optimization, runtime behavior, and production image quality in a familiar codebase. [cite:200][cite:202]  
The course should teach Docker as a repeatable production workflow: understand the app layout, write the Dockerfile, reduce build context, build the image, run the container, inspect behavior, and improve the result. [cite:200][web:10]

## Global Teaching Rules

Every module should begin with the file-structure or image-behavior mental model before the commands. [cite:200][cite:43]  
The right-side teaching panel should feel like a narrated explainer beside a VS Code-style workspace, with the `Dockerfile`, `.dockerignore`, source files, and terminal working together in one screen. [cite:200][cite:202]  
The learner should repeatedly inspect the project, edit the `Dockerfile`, build, run, inspect, and then improve size, cache behavior, and runtime safety. [web:10][cite:200]

## Constant Training Project

Use one consistent Python app structure across the course. [cite:200][cite:202]

- `Dockerfile` [cite:200]
- `.dockerignore` [cite:200]
- `requirements.txt` [cite:200]
- `app.py` or `main.py` [cite:202]
- `app/` or `src/` [cite:202]
- `README.md` [cite:43]
- optional `docker-compose.yml` for the capstone. [cite:202][file:27]

---

# Module 1 — Images, Containers, and Why Docker Exists

## Module goal

Help the learner understand what Docker solves before they write their first Dockerfile. [cite:200][web:10]

### Slide 1 — Packaging problem
**Slide title:** Apps need repeatable environments. [web:10]  
**Slide copy:** Docker helps package applications and their dependencies into reproducible container images. [web:10]  
**Narration:** “A containerized app is easier to move and run consistently than a hand-built environment.” [web:10]

### Slide 2 — Image versus container
**Slide title:** Blueprint versus running instance. [cite:200]  
**Slide copy:** An image is the packaged blueprint, while a container is the running instance created from that image. [cite:200]  
**Narration:** “One is the box design; the other is the box in use.” [cite:43]

### Guided task
Ask the learner to identify which object is static and which object is running in a simple Python app scenario. [cite:200]

### Quiz
1. What is an image? A packaged blueprint for a container. [cite:200]  
2. What is a container? A running instance created from an image. [cite:200]  
3. Why does Docker help? It improves consistency and packaging. [web:10]  
4. Is an image already running? No. [cite:200]  
5. What is the main mental model? Image first, container second. [cite:43]

---

# Module 2 — Project Files and Docker Workspace

## Module goal

Teach the learner how to read the Python app layout and identify the files that matter to Docker. [cite:200][cite:202]

### Slide 1 — Docker-specific files
**Slide title:** The packaging files matter. [cite:200]  
**Slide copy:** The learner should understand the purpose of `Dockerfile`, `.dockerignore`, and dependency files like `requirements.txt`. [cite:200]  
**Narration:** “Docker work starts with structure before it starts with commands.” [cite:200]

### Slide 2 — App files
**Slide title:** Not every file belongs in the image. [web:10][cite:200]  
**Slide copy:** Some files are runtime essentials, while others should be excluded from the build context for cleaner, smaller builds. [web:10]  
**Narration:** “The app layout affects both correctness and efficiency.” [cite:200]

### Guided task
Match each file in the Python project to its Docker-related role. [cite:200]

### Quiz
1. What file defines the image build recipe? `Dockerfile`. [cite:200]  
2. What file excludes unnecessary build context content? `.dockerignore`. [cite:200][web:10]  
3. Why does `requirements.txt` matter? It affects dependency installation and cache strategy. [cite:200][web:10]  
4. Should every project file be copied into the image? No. [web:10]  
5. What is the lesson here? Project structure influences Docker quality. [cite:200]

---

# Module 3 — Reading a Dockerfile

## Module goal

Teach the learner how to read a Dockerfile as a build recipe rather than a random command list. [web:10][cite:200]

### Slide 1 — Base image
**Slide title:** `FROM` defines the starting point. [web:10]  
**Slide copy:** Every Dockerfile starts from a base image, and choosing that base image carefully matters for size, trust, and fit. [web:10]  
**Narration:** “The base image is the foundation of everything that follows.” [web:10]

### Slide 2 — Core instructions
**Slide title:** Build steps have roles. [cite:200]  
**Slide copy:** Core instructions like `WORKDIR`, `COPY`, `RUN`, and `CMD` shape the image and its runtime behavior. [cite:200]  
**Narration:** “Each line changes either the filesystem, the environment, or the default startup behavior.” [cite:200]

### Guided task
Open a simple Python Dockerfile and explain each line in plain language. [cite:200]

### Quiz
1. What does `FROM` define? The base image. [web:10]  
2. What does `COPY` do? Copies files into the image. [cite:200]  
3. What does `RUN` do? Executes build-time commands. [cite:200]  
4. What does `CMD` describe? The default runtime command. [cite:200]  
5. What is the mental model? A Dockerfile is a build recipe. [cite:200]

---

# Module 4 — Building the First Image

## Module goal

Teach `docker build` and the idea of build context and image tagging. [web:10]

### Slide 1 — Build process
**Slide title:** Turn the recipe into an image. [web:10]  
**Slide copy:** `docker build` processes the Dockerfile and build context to produce an image. [web:10]  
**Narration:** “This is where the project files and recipe become a packaged result.” [web:10]

### Slide 2 — Build context
**Slide title:** Docker sees more than the Dockerfile. [web:10]  
**Slide copy:** The build context includes the files sent to the Docker daemon, which is why irrelevant files can slow builds and bloat results. [web:10]  
**Narration:** “Context hygiene is a production skill, not just a speed trick.” [web:10]

### Guided task
Build the first Python image and interpret the output line by line. [cite:200][web:10]

### Quiz
1. What command builds an image? `docker build`. [web:10]  
2. What is build context? The files sent for the build. [web:10]  
3. Why can large context be bad? It can slow builds and include unnecessary content. [web:10]  
4. Is the Dockerfile the only input? No. [web:10]  
5. What habit matters? Keep the build context intentional. [web:10]

---

# Module 5 — Running and Inspecting Containers

## Module goal

Teach the difference between building an image and running a live container. [file:27][cite:200]

### Slide 1 — Run
**Slide title:** Package versus live process. [cite:200]  
**Slide copy:** Building produces an image, while running creates a live container from that image. [cite:200]  
**Narration:** “Build is packaging. Run is execution.” [cite:43]

### Slide 2 — Inspect
**Slide title:** See what is running. [file:27]  
**Slide copy:** Commands like `docker ps` and `docker exec` help inspect active containers and debug inside them. [file:27]  
**Narration:** “Inspection is part of the normal loop.” [cite:43]

### Guided task
Run the Python app container, confirm it with `docker ps`, and inspect it with `docker exec`. [file:27][cite:200]

### Quiz
1. What creates the image? `docker build`. [web:10]  
2. What creates the running instance? `docker run`. [file:27]  
3. What command shows running containers? `docker ps`. [file:27]  
4. What command helps inspect inside a running container? `docker exec`. [file:27]  
5. What is the key distinction? Build packages, run executes. [cite:200]

---

# Module 6 — `.dockerignore` and Context Hygiene

## Module goal

Teach `.dockerignore` as one of the most practical Docker efficiency tools. [web:10][cite:200]

### Slide 1 — Why `.dockerignore` matters
**Slide title:** Less junk, better builds. [web:10]  
**Slide copy:** Docker recommends excluding unnecessary files from the build context, and `.dockerignore` is the mechanism for doing that. [web:10]  
**Narration:** “Ignoring the right files improves speed, size, and cleanliness.” [web:10]

### Slide 2 — Python-specific noise
**Slide title:** Not everything local belongs in the image. [cite:200]  
**Slide copy:** Local caches, virtual environments, `.git`, and temporary artifacts should often stay out of the Docker build context. [cite:200][web:10]  
**Narration:** “Local convenience files can become production clutter if you copy them blindly.” [cite:43]

### Guided task
Improve a noisy Python project by writing a better `.dockerignore`. [cite:200][web:10]

### Quiz
1. What file controls ignored Docker build context entries? `.dockerignore`. [cite:200][web:10]  
2. Why exclude local junk? To improve build cleanliness and efficiency. [web:10]  
3. Should local virtualenv folders usually be copied into production images? No. [cite:200][web:10]  
4. Why can `.git` be excluded in many image builds? It is usually not needed at runtime. [web:10]  
5. What is the operator lesson? Clean context is part of clean packaging. [web:10]

---

# Module 7 — Better Dockerfiles: Base Images and Cache Order

## Module goal

Teach base image choice and cache-aware instruction order. [web:10][web:190]

### Slide 1 — Base image choice
**Slide title:** Start from the right foundation. [web:10]  
**Slide copy:** Smaller, trusted, fit-for-purpose base images are generally better starting points for production builds. [web:10]  
**Narration:** “Small alone is not enough; the base image also has to fit the app and be trustworthy.” [web:10]

### Slide 2 — Cache behavior
**Slide title:** Order affects rebuild speed. [web:10][web:190]  
**Slide copy:** Copying dependency files before copying the full source can improve cache reuse when app code changes more often than dependencies. [web:190][web:10]  
**Narration:** “A smarter Dockerfile makes later rebuilds faster and cleaner.” [web:190]

### Guided task
Refactor a Python Dockerfile so dependency installation is placed before copying the whole source tree. [cite:200][web:190]

### Quiz
1. Why does base image choice matter? It affects size, trust, and fit. [web:10]  
2. Why copy dependency manifests early? To help cache reuse. [web:190][web:10]  
3. Is smallest always the only rule? No, fit and trust matter too. [web:10]  
4. What does better order improve? Rebuild speed and predictability. [web:190]  
5. What is the main lesson? Dockerfile order is a performance decision. [web:10]

---

# Module 8 — Multi-Stage Builds

## Module goal

Teach multi-stage builds as a core production skill for smaller runtime images. [web:10]

### Slide 1 — Separate build from runtime
**Slide title:** Keep only what production needs. [web:10]  
**Slide copy:** Docker recommends multi-stage builds to separate build tooling from the final runtime image. [web:10]  
**Narration:** “Your build environment and your runtime image do not need to be the same thing.” [web:10]

### Slide 2 — Why this helps
**Slide title:** Smaller images, less baggage. [web:10]  
**Slide copy:** Multi-stage builds help keep the final image smaller and cleaner by excluding unnecessary build-time tools. [web:10]  
**Narration:** “A smaller final image is usually easier to ship and operate.” [web:10]

### Guided task
Transform a single-stage Python Dockerfile into a two-stage build. [cite:200][web:10]

### Quiz
1. What is the goal of a multi-stage build? Separate build and runtime concerns. [web:10]  
2. Why are multi-stage builds useful? They reduce runtime image baggage. [web:10]  
3. Should compilers and build-only tools stay in the final runtime image if not needed? No. [web:10]  
4. What improves when the runtime image is cleaner? Operational efficiency and security posture. [web:10][web:192]  
5. What is the key lesson? Production images should contain only what they need. [web:10]

---

# Module 9 — Non-Root and Runtime Safety

## Module goal

Teach least-privilege container runtime habits. [web:192]

### Slide 1 — Root is not the default goal
**Slide title:** Containers should not run with more privilege than needed. [web:192]  
**Slide copy:** Running as a non-root user is a widely recommended Docker security best practice when the app allows it. [web:192]  
**Narration:** “A working container is not automatically a production-ready container.” [web:192]

### Slide 2 — Minimal runtime
**Slide title:** Fewer tools, smaller attack surface. [web:192][web:10]  
**Slide copy:** Minimal final images and fewer installed packages can reduce attack surface and keep the runtime cleaner. [web:192][web:10]  
**Narration:** “Security and simplicity often align.” [web:192]

### Guided task
Add a non-root `USER` to the Python Dockerfile and explain why that change matters. [web:192][cite:200]

### Quiz
1. Why run as non-root when possible? To reduce unnecessary privilege. [web:192]  
2. Does a container working as root mean it is production-ready? No. [web:192]  
3. Why keep runtime images minimal? To reduce baggage and attack surface. [web:192][web:10]  
4. What principle is being applied? Least privilege. [web:192]  
5. What is the habit here? Safety is part of image design. [web:192]

---

# Module 10 — Capstone: Lightweight Python Docker Packaging

## Module goal

Bring together file structure, Dockerfile design, build context hygiene, multi-stage builds, non-root runtime, and a simple Compose-based local stack. [cite:200][cite:202][web:10][web:192]

## Capstone story

A team has a Python app that runs locally, but its current image is bloated and not ready for production-style use. [cite:200][cite:202]  
The learner must package it cleanly, shrink it, improve the Dockerfile, reduce the build context, run it safely, and then add one simple supporting service with Compose. [cite:202][web:10][file:27]

## Capstone workflow

1. Inspect the Python project files. [cite:200]  
2. Write or improve the `Dockerfile`. [cite:200]  
3. Add or improve `.dockerignore`. [web:10][cite:200]  
4. Choose a better base image. [web:10]  
5. Improve layer order for cache use. [web:190][web:10]  
6. Introduce a multi-stage build. [web:10]  
7. Add non-root runtime behavior. [web:192]  
8. Build the image. [web:10]  
9. Run and inspect the container. [file:27]  
10. Add a simple Compose file for local multi-service support. [cite:202][file:27]

## Final Standard

This Part 3 file should produce a Docker course that feels production-minded, editor-first, and tightly connected to real image-optimization habits. [cite:200][cite:202][web:10]  
The learner should leave with both Docker command familiarity and better judgment about image size, build context, runtime safety, and lightweight production packaging. [web:10][web:192]
