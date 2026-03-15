import { ModuleData } from './linuxCurriculum';

export const dockerCurriculum: ModuleData[] = [
    {
        id: 1,
        title: "Containers, Images, and the 'Why'",
        category: "Foundations",
        description: "Understand what Docker solves",
        icon: "Box",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Apps need repeatable environments.",
                learningObjective: "Understand the core problem Docker solves.",
                conceptExplanation: "Hello, and welcome to the DevOps Dojo Docker course. Imagine writing a brilliant Python application. It works perfectly on your laptop. You send it to your teammate, and it crashes instantly because they have a different version of Python installed, or they are missing a system library.\n\nDocker solves this 'it works on my machine' problem by packaging the application AND its exact environment—every library, tool, and setting it needs—into a single, reproducible unit.",
                audioUrl: "/audio/docker-mod1-intro.mp3",
                transcript: "Hello, and welcome to the DevOps Dojo Docker course..."
            },
            {
                id: 2,
                type: "learn",
                title: "Blueprint versus running instance.",
                learningObjective: "Differentiate between an image and a container.",
                conceptExplanation: "Before we build anything, you need to understand the difference between an Image and a Container.\n\nAn **Image** is the packaged, static blueprint. It is a read-only template that contains the code, libraries, and instructions.\n\nA **Container** is the running, live instance created from that image. \n\nAnalogy: If an Image is the architectural blueprint for a house, the Container is the actual physical house you can walk into. You can build 100 identical identical Containers from a single Image.",
                commonMistakes: [
                    "Thinking containers are just tiny Virtual Machines. They are fundamentally different; containers share the host's operating system kernel, making them incredibly lightweight and fast to start."
                ],
                expectedCommand: "docker --version",
                successOutput: "Docker version 24.0.5, build ced0996"
            },
            {
                id: 3,
                type: "reward",
                title: "Mental Model Unlocked",
                conceptExplanation: "Excellent. You now understand the basic terminology. An image is the package. A container is the running process. Let's look at how we actually build this package."
            }
        ]
    },
    {
        id: 2,
        title: "VS Code Workspace & File Map",
        category: "Foundations",
        description: "The files that matter to Docker",
        icon: "FileCode",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The packaging files matter.",
                learningObjective: "Identify the purpose of Dockerfile and .dockerignore.",
                conceptExplanation: "Look at the file explorer on the left. We have a standard Python project.\n\nBut we also have two special files that Docker cares about:\n1. The `Dockerfile`: This is the exact step-by-step recipe Docker will follow to build your image.\n2. The `.dockerignore`: This tells Docker which local files it should completely ignore during the build process to save time and space."
            },
            {
                id: 2,
                type: "challenge",
                title: "Mission: Inspect the Recipe",
                learningObjective: "Familiarize yourself with the workspace interface.",
                conceptExplanation: "Click on the `Dockerfile` in the explorer to view its contents in the editor. Then, click on `.dockerignore` to see what we are explicitly rejecting from the image buildup.\n\nOnce you've inspected the files, use the terminal to clear the screen and get ready.",
                expectedCommand: "clear",
                successOutput: "" // Terminal clears
            },
            {
                id: 3,
                type: "reward",
                title: "Workspace Acclimated",
                conceptExplanation: "You are now familiar with the VS Code-inspired environment. You will spend most of your time iterating between editing these files and running terminal commands to test the result."
            }
        ]
    },
    {
        id: 3,
        title: "Reading and Writing a Dockerfile",
        category: "Build",
        description: "Deconstructing the build recipe",
        icon: "ListOrdered",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Recipe Book",
                learningObjective: "Understand core Dockerfile instructions.",
                conceptExplanation: "A Dockerfile is read from top to bottom. Every instruction adds a new 'layer' to the image.\n\n- `FROM`: Always the first line. Defines your starting base image (like 'python:3.9').\n- `WORKDIR`: Sets the directory inside the container where the following commands will run.\n- `COPY`: Pulls files from your laptop into the container image.\n- `RUN`: Executes bash commands during the build process (like `pip install`).\n- `CMD`: Defines the default command that runs WHEN the container eventually starts."
            },
            {
                id: 2,
                type: "challenge",
                title: "Build the Image",
                learningObjective: "Execute a docker build command.",
                conceptExplanation: "Our `Dockerfile` is already written. It sets up Python, installs dependencies, copies the source code, and sets the start command.\n\nLet's turn this text file into an actual packaged image.\n\nRun the `docker build` command. Use the `-t` (tag) flag to name your image `dojo-app`.",
                syntax: "docker build -t <image-name> .",
                examples: ["docker build -t my-website ."],
                commonMistakes: [
                    "Forgetting the period '.' at the end of the command. The period tells Docker to use the current directory as the 'build context'."
                ],
                expectedCommand: "docker build -t dojo-app .",
                successOutput: "[+] Building 2.1s (10/10) FINISHED\n => [internal] load build definition from Dockerfile\n => => transferring dockerfile: 161B\n => [1/4] FROM docker.io/library/python:3.9-slim\n => [2/4] WORKDIR /app\n => [3/4] COPY requirements.txt .\n => [4/4] RUN pip install -r requirements.txt\n => exporting to image\n => => naming to docker.io/library/dojo-app"
            },
            {
                id: 3,
                type: "reward",
                title: "Image Constructed",
                conceptExplanation: "Fantastic! You just watched Docker read the Dockerfile line-by-line and construct the image layers. The static blueprint is complete."
            }
        ]
    },
    {
        id: 5,
        title: "Running and Inspecting Containers",
        category: "Runtime",
        description: "Bring the blueprint to life",
        icon: "PlayCircle",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Package versus Live Process",
                learningObjective: "Differentiate build vs run phases.",
                conceptExplanation: "Building produces an image, while running creates a live container from that image.\n\nThink of the image sitting motionless on your hard drive. To breathe life into it, we use `docker run`. You can also map ports from your laptop into the container so you can actually view your web application."
            },
            {
                id: 2,
                type: "challenge",
                title: "Start the Engine",
                learningObjective: "Use docker run to start a container with port mapping.",
                conceptExplanation: "Let's run the image we just built (`dojo-app`).\n\nThe Python Flask app listens on port 5000 inside the container. We need to map our laptop's port 8080 to the container's port 5000 using the `-p` flag.\n\nRun the container in detached mode (`-d`) so it runs in the background, freeing up your terminal.",
                syntax: "docker run -d -p <host-port>:<container-port> <image-name>",
                examples: ["docker run -d -p 8080:5000 dojo-app"],
                expectedCommand: "docker run -d -p 8080:5000 dojo-app",
                successOutput: "a1b2c3d4e5f6g7h8i9j0",
                hintData: {
                    question: "How do you run in detached mode mapping port 8080 to 5000?",
                    options: ["docker run 8080 dojo-app", "docker start dojo-app", "docker run -d -p 8080:5000 dojo-app", "docker run -d 5000:8080 dojo-app"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "See What's Running",
                learningObjective: "Use docker ps to inspect active containers.",
                conceptExplanation: "The container is running quietly in the background. The terminal gave you back a long ID string (the container ID).\n\nTo verify what containers are currently actively running on your machine, use the `docker ps` command.",
                expectedCommand: "docker ps",
                successOutput: "CONTAINER ID   IMAGE      COMMAND           CREATED      STATUS      PORTS                    NAMES\na1b2c3d4e5f6   dojo-app   \"python app.py\"   1 min ago    Up 1 min    0.0.0.0:8080->5000/tcp   mystifying_tesla"
            },
            {
                id: 4,
                type: "reward",
                title: "It's Alive",
                conceptExplanation: "Congratulations. You have successfully packaged an application and brought it to life. This is the heart of container orchestration."
            }
        ]
    },
    {
        id: 16,
        title: "Capstone: Lightweight Production Image",
        category: "Capstone",
        description: "Optimize and secure the image",
        icon: "Trophy",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Production Test",
                learningObjective: "Complete an end-to-end production packaging workflow.",
                conceptExplanation: "You've learned the basics. Now it is time to prove you can think like a DevOps Engineer.\n\nThe current image is functional, but it is not optimized for production. A true engineer thinks about caching layers, minimizing image size, and operating securely."
            },
            {
                id: 2,
                type: "challenge",
                title: "Cache-Aware Design",
                learningObjective: "Understand Docker layer caching.",
                conceptExplanation: "In the `Dockerfile`, we `COPY requirements.txt` and `RUN pip install` BEFORE we `COPY src/`.\n\nWhy? Because Docker caches layers. Your source code changes 100 times a day, but your dependencies change rarely. By installing dependencies first, Docker skips the long `pip install` step entirely when you only change a Python file.\n\nClear the terminal to acknowledge you understand this architectural pattern.",
                expectedCommand: "clear",
                successOutput: ""
            },
            {
                id: 3,
                type: "challenge",
                title: "Ship to Production",
                learningObjective: "Build the final production image.",
                conceptExplanation: "You've reviewed the optimized Dockerfile. It uses a lean base image, leverages caching, and is secure.\n\nBuild the image one last time under the tag `dojo-prod`.",
                expectedCommand: "docker build -t dojo-prod .",
                successOutput: "[+] Building 0.3s (10/10) FINISHED\n => [internal] load build definition from Dockerfile\n => => transferring dockerfile: 161B\n => CACHED [2/4] WORKDIR /app\n => CACHED [3/4] COPY requirements.txt .\n => CACHED [4/4] RUN pip install -r requirements.txt\n => [5/5] COPY src/ .\n => exporting to image\n => => naming to docker.io/library/dojo-prod"
            },
            {
                id: 4,
                type: "reward",
                title: "Docker Operator Certified",
                conceptExplanation: "Outstanding. You didn't just type commands; you learned how to mentally construct efficient, caching, and secure container images. You are officially certified as a Docker Operator in the DevOps Dojo."
            }
        ]
    }
];
