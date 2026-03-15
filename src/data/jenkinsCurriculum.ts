export interface SlideData {
    content?: string;
    expectedCommand?: string;
    successOutput?: string;
    
    title?: string;
    objective?: string;
    explanation?: string;
    syntax?: string;
    mistakes?: string[];
    hint?: string;
}

export interface ModuleData {
    id: number;
    title: string;
    description: string;
    isChallenge?: boolean;
    icon: string;
    slides: SlideData[];
}

export const jenkinsCurriculum: ModuleData[] = [
    {
        id: 1,
        title: "1. Declarative Pipeline Basics",
        description: "Understanding the Jenkinsfile skeleton.",
        icon: "Cog",
        slides: [
            {
                title: "Welcome to Jenkins",
                objective: "Understand how Jenkins uses Declarative Pipelines to define CI/CD stages.",
                explanation: "Jenkins is an open-source automation server. While historically configured through the UI, modern Jenkins uses a file called a `Jenkinsfile` to define pipelines. Let's look at the basic structure.",
                expectedCommand: "cat Jenkinsfile",
                successOutput: "pipeline {\\n    agent any\\n    stages {\\n        stage('Build') {\\n            steps {\\n                echo 'Building...'\\n            }\\n        }\\n    }\\n}",
                hint: "Use `cat Jenkinsfile` to view the initial pipeline definition in the workspace."
            },
            {
                title: "Agents",
                objective: "Learn what an agent is in Jenkins.",
                explanation: "The `agent` section specifies where the entire Pipeline, or a specific stage, will execute. `agent any` means Jenkins will assign any available executor node to run this pipeline.",
                expectedCommand: "echo 'Understood'",
                successOutput: "Understood",
                hint: "Type `echo 'Understood'` to continue."
            }
        ]
    },
    {
        id: 2,
        title: "2. Structuring Stages",
        description: "Breaking down jobs into logical groups.",
        icon: "LayoutGrid",
        slides: [
            {
                title: "Stages and Steps",
                objective: "Understand the hierarchy of a Pipeline.",
                explanation: "A Pipeline consists of multiple `stages` (e.g., Build, Test, Deploy). Each `stage` contains `steps` - the actual commands to run. Let's run a check to validate our current Jenkinsfile syntax.",
                expectedCommand: "jenkins-cli lint Jenkinsfile",
                successOutput: "Jenkinsfile successfully validated.",
                hint: "Use the simulated `jenkins-cli lint Jenkinsfile` to check your syntax."
            }
        ]
    },
    {
        id: 3,
        title: "3. Docker Agents",
        description: "Running pipelines inside isolated containers.",
        icon: "Box", // Handled by generic mapping in sidebar
        slides: [
            {
                title: "Using Docker as an Agent",
                objective: "Isolate build environments using Docker containers.",
                explanation: "Instead of relying on the Jenkins server having all tools installed (like Python, Node, Terraform), we can spin up a Docker container on the fly just for our pipeline. Instead of `agent any`, we can use `agent { docker { image 'python:3.9' } }`.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it"
            }
        ]
    },
    {
        id: 4,
        title: "4. Post-build Actions",
        description: "Handling success, failure, and cleanup.",
        icon: "CheckCircle",
        slides: [
            {
                title: "The Post Block",
                objective: "Run actions depending on the pipeline outcome.",
                explanation: "The `post` section allows you to run steps at the end of the Pipeline or a stage. Common conditions include `always`, `success`, `failure`, and `cleanup`.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it"
            }
        ]
    },
    {
        id: 5,
        title: "5. Environment Variables & Secrets",
        description: "Injecting credentials securely.",
        icon: "ShieldCheck",
        slides: [
            {
                title: "Using Credentials",
                objective: "Securely use API keys and passwords in Jenkins.",
                explanation: "Jenkins stores secrets centrally. You can inject them into your pipeline using the `credentials()` helper inside the `environment` block, ensuring they are masked in the console output.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it"
            }
        ]
    },
    {
        id: 6,
        title: "6. Capstone: Fix the Build",
        description: "A failing Jenkins build needs your attention.",
        icon: "ShieldCheck",
        isChallenge: true,
        slides: [
            {
                title: "Mission: Fix the Build Operator",
                objective: "Identify and fix a syntax error in the Jenkinsfile.",
                explanation: "The pipeline is failing because it's missing a required `agent` declaration at the top level. An empty pipeline definition without an agent context cannot run out-of-the-box in Declarative style. Validate the fix by running the build.",
                expectedCommand: "jenkins-cli build start",
                successOutput: "Build #42 started... SUCCESS",
                hint: "Run `jenkins-cli build start` to trigger the job.",
                syntax: "Make sure you understand that `jenkins-cli` is our simulated way to interact with the server from this terminal."
            }
        ]
    }
];
