import { ModuleData } from './linuxCurriculum';

export const gitCurriculum: ModuleData[] = [
    {
        id: 1,
        title: "Version Control Foundations",
        category: "Foundations",
        description: "Why Git exists and what a repository is",
        icon: "GitMerge",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Files change, teams forget.",
                learningObjective: "Understand the core problem that version control solves and why developers rely on it.",
                conceptExplanation: "Hello there, and welcome. Before we type a single command, let's talk about the 'Why'.\n\nImagine you are working on a massive project with 50 other people. Everyone is changing files at the exact same time. Without a system, it's absolute chaos. People would accidentally overwrite each other's work all day long.\n\nGit exists to track history, support collaboration, and make changes inspectable over time. It's not just a fancy folder or cloud storage. It is a memory system and a time machine for your project.",
                audioUrl: "/audio/git-mod1-intro.mp3",
                transcript: "Hello there, and welcome. Before we type a single command, let's talk about the 'Why'. Imagine you are working on a massive project..."
            },
            {
                id: 2,
                type: "learn",
                title: "A repository is more than a folder.",
                learningObjective: "Differentiate between a standard folder and a Git repository.",
                conceptExplanation: "So what exactly IS a repository?\n\nIf you look at an ordinary folder on your computer, all it has is the current state of the files. If you delete a line in a file and hit save, the old line is gone forever.\n\nA Git repository, on the other hand, is a project folder plus a hidden database that tracks every single change ever made. That hidden database is stored in a folder called `.git`.\n\nBecause of that extra history layer, a repository allows you to travel back in time to see exactly what the project looked like yesterday, last month, or last year.",
                examples: [
                    "A normal folder: /my-website",
                    "A repo: /my-website (contains /.git folder)"
                ],
                commonMistakes: [
                    "Thinking Git is a backup tool like Dropbox. It's a version control tool; tracking the sequence of changes is the priority, not just storing the file."
                ],
                expectedCommand: "ls -a",
                successOutput: ".  ..  .git  index.html  main.css",
                hintData: {
                    question: "What command shows ALL files, including hidden ones like .git?",
                    options: ["ls", "dir", "ls -a", "show hidden"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Am I inside a repository?",
                learningObjective: "Verify if the current working directory is an active Git repository.",
                conceptExplanation: "Let's put this into practice. Sometimes you'll jump onto a server or download a project and you won't know if Git is currently tracking it.\n\nTo find out, you can simply ask Git to tell you its current status. If you aren't in a repository, Git will throw a fatal error complaining that it can't find a `.git` folder anywhere.",
                syntax: "git status",
                examples: [
                    "git status"
                ],
                commonMistakes: [
                    "Trying to run Git commands outside of a repository folder. Git only works inside directories where it has been initialized."
                ],
                expectedCommand: "git status",
                successOutput: "fatal: not a git repository (or any of the parent directories): .git"
            },
            {
                id: 4,
                type: "reward",
                title: "Foundations Unlocked",
                conceptExplanation: "Excellent. You've verified that our current folder is completely untracked. You now understand the fundamental difference between a dumb folder and a smart repository.\n\nNext, we're going to learn how to actually bring a repository to life."
            }
        ]
    },
    {
        id: 2,
        title: "Init, Clone, and Config",
        category: "Foundations",
        description: "Starting a repository and setting identity",
        icon: "Terminal",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Bringing Git to Life",
                learningObjective: "Understand the two primary ways to create a local Git repository.",
                conceptExplanation: "Every great project starts somewhere.\n\nIn Git, you have two doors you can walk through based on your situation:\n1. You are starting a brand new project from scratch. You'll use `git init`.\n2. You are joining an existing project that someone else already started. You'll use `git clone`.\n\n`git init` turns your current empty folder into a repository. `git clone` downloads an entire repository from the internet right onto your machine."
            },
            {
                id: 2,
                type: "learn",
                title: "Git needs to know who you are.",
                learningObjective: "Configure global identity settings for commit authorship.",
                conceptExplanation: "Before you can do any meaningful work, Git requires you to identify yourself.\n\nThink about it: every change in the repository's history is permanently tattooed with the name and email of the person who made it. This is how teams figure out who broke the code at 3 AM!\n\nYou set this up using the `git config` command. By passing the `--global` flag, you tell Git to apply these settings to every repository on your computer, so you only have to do it once.",
                syntax: "git config --global user.name \"Your Name\"",
                examples: [
                    "git config --global user.name \"Alice\"",
                    "git config --global user.email \"alice@example.com\""
                ],
                commonMistakes: [
                    "Forgetting the quotes around your name if establishing a first and last name.",
                    "Skipping the --global flag, which means you'd have to re-enter your name for every new project."
                ],
                expectedCommand: "git config --global user.name \"Learner\"",
                successOutput: "(config saved)"
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Join the Team",
                learningObjective: "Clone a remote repository to your local machine.",
                conceptExplanation: "Alright, your identity is set. Let's get to work.\n\nYour team lead has already created the skeleton of our main application, called `dojo-repo`. It lives on a central server, and you need to get a copy onto your local machine so you can start working on it.\n\nUse the command to copy an existing repository and target `dojo-repo`.",
                syntax: "git clone <repository-url-or-name>",
                expectedCommand: "git clone dojo-repo",
                successOutput: "Cloning into 'dojo-repo'...\ndone.",
                hintData: {
                    question: "Which command copies an existing remote repository?",
                    options: ["git copy dojo-repo", "git init dojo-repo", "git clone dojo-repo", "git download dojo-repo"],
                    correctIndex: 2
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Setup Complete",
                conceptExplanation: "Great job. You've introduced yourself to Git and cloned your first repository. You are officially part of the team now.\n\nNext up, we'll look at the daily workflow of a developer: editing files and saving them into history."
            }
        ]
    },
    {
        id: 3,
        title: "Working Tree, Staging, and Commits",
        category: "Daily Workflow",
        description: "The core Git mental model",
        icon: "CheckSquare",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Three Trees",
                learningObjective: "Understand Git's architecture: Working Tree, Staging Area, and Repository.",
                conceptExplanation: "Welcome to the absolute core of Git. If you understand what I'm about to tell you, the rest of Git is easy.\n\nGit separates your work into three distinct areas:\n1. **The Working Tree**: The files you are editing right now in your code editor.\n2. **The Staging Area (Index)**: A loading dock where you gather up specific files you want to save.\n3. **The Repository (HEAD)**: The permanent history where commits live.\n\nWhen you click 'Save' in your text editor, you are only updating the Working Tree. Git doesn't automatically record that file into history. You have to explicitly stage it, and then explicitly commit it."
            },
            {
                id: 2,
                type: "learn",
                title: "Staging: The Loading Dock",
                learningObjective: "Use git add to stage modified files.",
                conceptExplanation: "Let's say you spent the morning fixing a bug in `auth.js` and updating the `readme.md`.\n\nYou use the `git add` command to move these files from your Working Tree into the Staging Area. Why does this step exist? Because maybe you only want to commit the bug fix right now, and deal with the readme later. Staging gives you precise control over what goes into the next snapshot.\n\nIf you want to stage everything in the current directory at once, you can use a period (`.`) which represents 'everything here'.",
                syntax: "git add <filename>  OR  git add .",
                examples: [
                    "git add auth.js",
                    "git add ."
                ],
                commonMistakes: [
                    "Running `git commit` without running `git add` first. If the staging area is empty, Git has nothing to commit!"
                ],
                expectedCommand: "git add .",
                successOutput: "(files staged)"
            },
            {
                id: 3,
                type: "challenge",
                title: "The Permanent Snapshot",
                learningObjective: "Create a commit with a descriptive message.",
                conceptExplanation: "Your files are on the loading dock, ready to go. Now it's time to seal the box.\n\nThe `git commit` command takes everything in the staging area and permanently records it into the repository's history.\n\nEvery commit requires a message. This message is critical — it tells the rest of your team (and your future self) WHY you made this change. Use the `-m` flag to attach a message directly from the command line.\n\nSeal the deal: commit the staged files with the exact message 'initial commit'.",
                syntax: "git commit -m \"your descriptive message\"",
                examples: [
                    "git commit -m \"fix login bug\"",
                    "git commit -m \"add payment gateway\""
                ],
                expectedCommand: "git commit -m \"initial commit\"",
                successOutput: "[main (root-commit) a1b2c3d] initial commit\n 3 files changed, 100 insertions(+)",
                hintData: {
                    question: "How do you commit with an inline message?",
                    options: ["git commit 'initial commit'", "git save 'initial commit'", "git commit -m \"initial commit\"", "git add commit \"initial commit\""],
                    correctIndex: 2
                }
            },
            {
                id: 4,
                type: "reward",
                title: "A Permanent Record",
                conceptExplanation: "Congratulations. You have successfully created your first commit. It is now safely recorded in the history with its own unique ID.\n\nWorking Tree -> Staging Area -> Commit. That is the heartbeat of a developer's day."
            }
        ]
    },
    {
        id: 4,
        title: "Inspecting Change and History",
        category: "Daily Workflow",
        description: "Look into the past",
        icon: "Clock",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Time Travel 101",
                learningObjective: "Understand how to view the repository's timeline.",
                conceptExplanation: "Now that you've recorded history, how do you read it back?\n\nIf you are hunting down a bug, you need to know who touched a specific file last, what they changed, and when they changed it. Git provides incredibly powerful tools for interrogating the history database.\n\nWe don't just want to know that a commit happened; we want to see the exact lines of code that were altered."
            },
            {
                id: 2,
                type: "learn",
                title: "What exactly changed?",
                learningObjective: "Use git diff to see exact line-by-line modifications.",
                conceptExplanation: "Before you stage a file, it's a very good habit to review what you actually typed. Sometimes you leave debug statements (`console.log`) in the code by accident.\n\nThe `git diff` command compares your Working Tree against the last commit and shows you the exact differences.\n\nLines prefixed with a green `+` were added. Lines prefixed with a red `-` were deleted.\n\nRun the diff command now to inspect our unsaved changes.",
                syntax: "git diff",
                examples: [
                    "git diff",
                    "git diff filename.txt (diff a specific file)"
                ],
                commonMistakes: [
                    "Running `git diff` after running `git add`. Once files are staged, a standard `git diff` will show nothing. (You'd need `git diff --staged`)."
                ],
                expectedCommand: "git diff",
                successOutput: "diff --git a/app.js b/app.js\n--- a/app.js\n+++ b/app.js\n+ console.log('debug init');"
            },
            {
                id: 3,
                type: "challenge",
                title: "Reading the History Book",
                learningObjective: "View the commit timeline using git log.",
                conceptExplanation: "Okay, you've seen the uncommitted changes. But what about the changes that are already permanent?\n\nThe `git log` command prints out the entire history of the project, starting from the most recent commit and going all the way back to the beginning.\n\nIt shows the commit ID (a long string of characters), the author, the date, and the commit message. This is how you trace the evolution of the software.\n\nCheck the project's history log now.",
                syntax: "git log",
                examples: [
                    "git log",
                    "git log --oneline (for a compact view)"
                ],
                expectedCommand: "git log",
                successOutput: "commit a1b2c3d\nAuthor: Learner <learner@dojo>\nDate:   Today\n\n    initial commit"
            },
            {
                id: 4,
                type: "reward",
                title: "Forensic Analysis",
                conceptExplanation: "Awesome. You can now diff your ongoing work to spot mistakes, and scroll through the log to piece together how a system evolved over time. You're starting to leverage the real power of version control."
            }
        ]
    },
    {
        id: 5,
        title: "Branches and Switching Context",
        category: "Collaboration",
        description: "Parallel lines of work",
        icon: "GitBranch",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Multiverse of Code",
                learningObjective: "Understand branches as parallel, isolated timelines.",
                conceptExplanation: "So far, everything we've done has been in a single straight line. But what if you are working on a massive UI overhaul that takes weeks, while your teammate needs to fix an emergency bug today?\n\nIf you both edit the same files at the same time, it's going to end in tears.\n\nGit solves this with **branches**. A branch is an alternate timeline. You can branch off from the main code, make a huge mess, save dozens of commits, and the main code remains completely untouched and stable.\n\nBranching is so core to Git that most developers create a new branch for every single task they work on."
            },
            {
                id: 2,
                type: "learn",
                title: "Creating a new universe.",
                learningObjective: "Create and switch to a new branch in one step.",
                conceptExplanation: "To start experimenting safely, you need to create a branch and then move into it.\n\nThe modern command to do this safely is `git switch`. When you pass the `-c` flag (which stands for 'create'), Git will create the new branch and immediately teleport you into it.\n\nLet's build a new feature. Create and switch to a branch called `feature-branch`.",
                syntax: "git switch -c <branch-name>",
                examples: [
                    "git switch -c fix-login-bug",
                    "git switch -c dark-mode-ui"
                ],
                commonMistakes: [
                    "Forgetting the `-c` flag. If the branch doesn't exist yet, `git switch feature-x` will fail with an error. `-c` is required to create it first."
                ],
                expectedCommand: "git switch -c feature-branch",
                successOutput: "Switched to a new branch 'feature-branch'",
                hintData: {
                    question: "Which command creates a new branch AND switches to it?",
                    options: ["git branch new", "git switch -c <name>", "git move <name>", "git checkout branch"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Where am I?",
                learningObjective: "List branches and identify the active branch.",
                conceptExplanation: "Context is everything. When you return to your computer after lunch, you might forget which branch you were working in.\n\nThe `git branch` command lists all the branches on your local machine. It also puts a helpful asterisk (*) next to the one you are currently residing in.\n\nRun the command to verify you are safely inside your new feature branch.",
                syntax: "git branch",
                expectedCommand: "git branch",
                successOutput: "  main\n* feature-branch"
            },
            {
                id: 4,
                type: "reward",
                title: "Parallel Work Unlocked",
                conceptExplanation: "You are successfully isolated! Any commits you make now will only belong to `feature-branch`. The `main` branch is totally protected from your experiments.\n\nLater, you'll learn how to merge your feature back into main once it's finished."
            }
        ]
    },
    {
        id: 6,
        title: "Remotes, Fetch, Pull, and Push",
        category: "Collaboration",
        description: "Synchronizing with the team",
        icon: "Cloud",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The World Beyond Your Laptop",
                learningObjective: "Understand the concept of a Remote Repository.",
                conceptExplanation: "Up until now, your Git repository has lived entirely on your hard drive. If you spill coffee on your laptop, your code is dead.\n\nTo collaborate with others (and back up your work), we use **Remotes**. A remote is simply another Git repository hosted on the internet or a secure network — usually on a platform like GitHub or GitLab.\n\nSyncing with a remote is not automatic. You have to explicitly push your commits up to the remote, and explicitly pull your team's commits down to your laptop."
            },
            {
                id: 2,
                type: "learn",
                title: "Sharing your work with the world.",
                learningObjective: "Publish local commits to a remote repository using git push.",
                conceptExplanation: "You've finished your work on `feature-branch` and you want your teammates to see it.\n\nThe `git push` command uploads your local branch to the remote repository (traditionally named `origin`). If this is the very first time you are pushing a brand new branch, you need to tell the remote to track it using the `-u` (upstream) flag.\n\nPush your feature branch to origin now.",
                syntax: "git push -u origin <branch-name>",
                examples: [
                    "git push -u origin main",
                    "git push -u origin feature-branch"
                ],
                commonMistakes: [
                    "Just typing `git push` on a brand new branch. The remote doesn't know the branch exists yet, so you must use `-u origin branch-name` the first time."
                ],
                expectedCommand: "git push -u origin feature-branch",
                successOutput: "Branch 'feature-branch' set up to track remote branch 'feature-branch' from 'origin'."
            },
            {
                id: 3,
                type: "challenge",
                title: "What is everyone else doing?",
                learningObjective: "Safely download remote updates using git fetch.",
                conceptExplanation: "While you were working, your team lead merged several new updates into the `main` branch on the remote server.\n\nBefore you blindly smash those changes into your local files, you can use `git fetch`. Fetch safely downloads the new commits from the remote but DOES NOT merge them into your files. It lets you 'look before you leap'.\n\nFetch the latest updates from the origin remote.",
                syntax: "git fetch <remote>",
                examples: [
                    "git fetch origin"
                ],
                expectedCommand: "git fetch origin",
                successOutput: "From origin\n * [new branch]      main       -> origin/main"
            },
            {
                id: 4,
                type: "reward",
                title: "Cloud Synchronized",
                conceptExplanation: "Beautiful. You know how to send your work up (`push`), and safely download the team's work down (`fetch`).\n\nThe full combined action of fetching and immediately merging is called `git pull`, which you will use nearly every morning when you sit at your desk."
            }
        ]
    }, {
        id: 7,
        title: "Merge and Rebase",
        category: "Collaboration",
        description: "Combining parallel work",
        icon: "GitMerge",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Bringing It All Together",
                learningObjective: "Understand how to integrate disparate branches.",
                conceptExplanation: "You made a branch, you did the work, your team approved it. Now what?\n\nNow you must bring your isolated experiment back into the main timeline. This is the act of integration, and Git provides multiple ways to do it.\n\nThe most straightforward way is merging. `git merge` takes two separate timelines and stitches them together, ensuring all the changes are combined into a single unified reality."
            },
            {
                id: 2,
                type: "challenge",
                title: "Mission: Merge execution",
                learningObjective: "Merge a feature branch into main.",
                conceptExplanation: "To execute a merge, you must first stand in the destination branch. In this case, we want to bring our feature INTO `main`.\n\nAssume you are already standing on the `main` branch. Now, instruct Git to merge `feature-branch` into your current location.",
                syntax: "git merge <source-branch>",
                examples: [
                    "git merge dark-mode-ui"
                ],
                expectedCommand: "git merge feature-branch",
                successOutput: "Updating a1b2c3d..x9y8z7\nFast-forward\n app.js | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)",
                hintData: {
                    question: "How do you merge a branch named 'feature-branch' into your current branch?",
                    options: ["git combine feature-branch", "git pull feature-branch", "git merge feature-branch", "git commit merge feature-branch"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "reward",
                title: "Integration Complete",
                conceptExplanation: "Excellent. The main timeline now gracefully includes all the commits from your isolated feature branch. This is the heart of continuous integration."
            }
        ]
    }, {
        id: 8,
        title: "Reset, Revert, and Recovery",
        category: "Safety",
        description: "Undo paths in Git",
        icon: "RotateCcw",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Undo Button",
                learningObjective: "Learn how to safely undo committed mistakes.",
                conceptExplanation: "We all make mistakes. You committed a password, you broke the build, or you accidentally pushed broken code to production.\n\nGit is highly forgiving, but you must know WHICH undo button to press. If the broken commit is already shared with your team, you should never delete it, because it causes chaos. Instead, you create an 'anti-commit'.\n\n`git revert` is the safest undo button. It looks at a bad commit, figures out exactly how to undo its changes, and creates a brand new commit that applies that undo operation."
            },
            {
                id: 2,
                type: "challenge",
                title: "Mission: Fix the Build",
                learningObjective: "Revert the previous commit safely.",
                conceptExplanation: "The alarms are going off. The last commit (which is referred to as `HEAD`) broke the live server entirely.\n\nWe need to undo it immediately, but safely recording the fix for the team.\n\nRevert the `HEAD` commit.",
                syntax: "git revert <commit-id-or-reference>",
                examples: [
                    "git revert HEAD",
                    "git revert a1b2c3d"
                ],
                expectedCommand: "git revert HEAD",
                successOutput: "[main 8a9b0c1] Revert \"previous commit\"\n 1 file changed, 1 deletion(-)"
            },
            {
                id: 3,
                type: "reward",
                title: "Disaster Averted",
                conceptExplanation: "You saved the day. The bad code is gone from the working tree, but the history proves exactly what happened and how you fixed it. You are becoming a responsible Git operator."
            }
        ]
    }, {
        id: 9,
        title: "Restore and Clean",
        category: "Safety",
        description: "Fixing local changes",
        icon: "RefreshCcw",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Discarding Local Messes",
                learningObjective: "Undo uncommitted changes in the Working Tree.",
                conceptExplanation: "Sometimes you go down a rabbit hole. You spend two hours changing a file, only to realize the approach is completely wrong. You haven't staged it and you haven't committed it.\n\nYou just want the file to go back to exactly how it looked in the last commit.\n\nThe `git restore` command discards your uncommitted edits and restores the file from the repository."
            },
            {
                id: 2,
                type: "challenge",
                title: "Mission: Start Over",
                learningObjective: "Use git restore to discard changes in a specific file.",
                conceptExplanation: "You completely broke `config.yml` with some terrible edits.\n\nCommand Git to restore `config.yml` to its clean, committed state.",
                syntax: "git restore <filename>",
                examples: [
                    "git restore app.js"
                ],
                expectedCommand: "git restore config.yml",
                successOutput: "(config.yml restored to previous state)"
            },
            {
                id: 3,
                type: "reward",
                title: "Table Wiped Clean",
                conceptExplanation: "The file is back to normal. Knowing how to quickly erase your local mistakes without affecting history gives you the confidence to experiment boldly."
            }
        ]
    }, {
        id: 10,
        title: "DevOps Monorepo Workflow",
        category: "Capstone",
        description: "End-to-end Git workflow",
        icon: "Trophy",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Final Challenge",
                learningObjective: "Execute an end-to-end DevOps deployment workflow.",
                conceptExplanation: "This is it. You have been granted access to the enterprise deployment repository. It is a monorepo containing application code, infrastructure, and Kubernetes manifests.\n\nYou have an urgent ticket to patch a critical vulnerability by updating the Kubernetes deployment.\n\nNo hand holding. Use what you have learned."
            },
            {
                id: 2,
                type: "challenge",
                title: "Stage and Commit the Patch",
                learningObjective: "Commit the critical update.",
                conceptExplanation: "You have securely edited the `deploy/k8s` manifest file.\n\nCommit the changes with the exact message 'update k8s deploy'. (Assume it has already been staged via `git add`)",
                expectedCommand: "git commit -m \"update k8s deploy\"",
                successOutput: "[deploy-fix 1a2b3c] update k8s deploy\n 1 file changed, 2 insertions(+)"
            },
            {
                id: 3,
                type: "challenge",
                title: "Ship to Production",
                learningObjective: "Push the branch to the central repo.",
                conceptExplanation: "The commit is securely recorded. \n\nPush your branch `deploy-fix` up to the `origin` remote repository so the CI/CD pipeline can run and deploy your fix to the cloud.",
                expectedCommand: "git push -u origin deploy-fix",
                successOutput: "To https://github.com/dojo/monorepo.git\n * [new branch]      deploy-fix -> deploy-fix"
            },
            {
                id: 4,
                type: "reward",
                title: "Git Operator Certified",
                conceptExplanation: "Congratulations. You have proven your mastery over version control, the backbone of all modern software engineering. You are now officially certified as a Git Operator in the DevOps Dojo."
            }
        ]
    }
];
