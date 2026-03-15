export interface SlideData {
    content?: string;
    expectedCommand?: string;
    successOutput?: string;
    
    // New rich fields for v3 learning engine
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

export const githubActionsCurriculum: ModuleData[] = [
    {
        id: 1,
        title: "1. The Anatomy of a Workflow",
        description: "Understanding actions context and triggers.",
        icon: "Zap",
        slides: [
            {
                title: "Welcome to GitHub Actions",
                objective: "Understand how CI/CD pipelines let us automate testing and deployment.",
                explanation: "GitHub Actions makes it easy to automate all your software workflows, right on GitHub. You define a 'workflow' in a YAML file, and GitHub runs it on computing machines called 'runners' every time an event occurs (like pushing code). Let's see how our repository is structured.",
                expectedCommand: "git status",
                successOutput: "On branch main\\nYour branch is up to date with 'origin/main'.\\n\\nnothing to commit, working tree clean",
                hint: "We are simulating a GitHub repository. Use standard git commands to check the state."
            },
            {
                title: "Creating the Workflow File",
                objective: "Learn the standard directory structure required for GitHub Actions.",
                explanation: "GitHub looks for workflow YAML files specifically inside the `.github/workflows/` directory in your repository. Let's create this directory structure.",
                expectedCommand: "mkdir -p .github/workflows",
                successOutput: "Created directory .github/workflows",
                hint: "Use `mkdir` with the `-p` flag to create parent directories if they don't exist."
            },
            {
                title: "Authoring the YAML",
                objective: "Understand the three core required keys: name, on, and jobs.",
                explanation: "Every workflow needs a name, an `on` clause to tell it when to trigger, and a `jobs` section defining the actual work. Go to the editor tab to see the boilerplate code we just added.",
                expectedCommand: "cat .github/workflows/main.yml",
                successOutput: 'name: CI\\non:\\n  push:\\n    branches: [ "main" ]\\njobs:\\n  build:\\n    runs-on: ubuntu-latest',
                hint: "Use `cat .github/workflows/main.yml` to view the contents of the file."
            }
        ]
    },
    {
        id: 2,
        title: "2. Exploring the Runner",
        description: "Understanding actions context and triggers.",
        icon: "Zap",
        slides: [
            {
                title: "What is a Runner?",
                objective: "Understand the environment where your jobs execute.",
                explanation: "A runner is typically a fresh virtual machine (like `ubuntu-latest`) spun up by GitHub just for our job. Let's dispatch the workflow to see the runner environment variables.",
                expectedCommand: "gh workflow run main.yml",
                successOutput: "✓ Created workflow run main.yml",
                hint: "We can trigger workflows manually using the GitHub CLI command: `gh workflow run <filename>`."
            }
        ]
    },
    {
        id: 3,
        title: "3. Writing the Build Job",
        description: "Building our Docker application in Actions.",
        icon: "Settings",
        slides: [
            {
                title: "Checkout Action",
                objective: "Bring your repository's code onto the runner VM.",
                explanation: "By default, the runner VM is empty. You must explicitly tell the runner to check out your repository's code before you can build it. We use an Action (a reusable clump of code) called `actions/checkout`.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it",
                hint: "Simply type `echo 'Got it'` to acknowledge."
            }
        ]
    },
    {
        id: 4,
        title: "4. Status Checks & PRs",
        description: "Branch protection and linting.",
        icon: "Settings",
        slides: [
            {
                title: "Pull Request Triggers",
                objective: "Learn to trigger workflows on pull requests.",
                explanation: "Automated checks are most powerful when reviewing code. By adding `pull_request` to our `on` triggers, this workflow will run against any new PR, acting as a gatekeeper.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it"
            }
        ]
    },
    {
        id: 5,
        title: "5. Contexts and Secrets",
        description: "Deploying outside of GitHub.",
        icon: "ShieldCheck",
        slides: [
            {
                title: "Storing Secrets",
                objective: "Learn how to use GitHub Secrets for passwords and tokens.",
                explanation: "To deploy to Kubernetes, our workflow needs authentication credentials. These are stored safely in GitHub Secrets and referenced in our workflow using the `${{ secrets.KUBECONFIG }}` syntax context.",
                expectedCommand: "echo 'Got it'",
                successOutput: "Got it"
            }
        ]
    },
    {
        id: 6,
        title: "6. Capstone: Automated Deployment",
        description: "A full pipeline to push an image and update an AKS cluster.",
        icon: "ShieldCheck",
        isChallenge: true,
        slides: [
            {
                title: "Mission: Fix the CD Pipeline",
                objective: "Debug a failing Continuous Delivery pipeline.",
                explanation: "Our deploy-to-prod workflow is failing because the `kubectl apply` step is unable to authenticate with the remote cluster. The production credentials have been loaded into GitHub Secrets under the name `KUBE_TOKEN`. Fix the workflow, push your changes, and ensure the pipeline goes green.",
                expectedCommand: "gh workflow run deploy.yml",
                successOutput: "✓ Created workflow run deploy.yml. Status: SUCCESS.",
                hint: "Think about how we reference secrets in YAML. Ensure the Action you are using expects the token.",
                syntax: "Use `${{ secrets.KUBE_TOKEN }}` inside the appropriate env or input fields of the workflow."
            }
        ]
    }
];
