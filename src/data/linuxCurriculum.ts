export type SlideType = 'intro' | 'learn' | 'challenge' | 'recap' | 'reward';

export interface SlideData {
    id: number;
    type: SlideType;
    title: string;
    content?: string;
    expectedCommand?: string;
    successOutput?: string;
    learningObjective?: string;
    conceptExplanation?: string;
    syntax?: string;
    examples?: string[];
    commonMistakes?: string[];
    successMessage?: string;
    hintData?: {
        question: string;
        options: string[];
        correctIndex: number;
    };
    audioUrl?: string;
    transcript?: string;
}

export interface ModuleData {
    id: number;
    title: string;
    category: string;
    description: string;
    icon: string;
    slides: SlideData[];
}

export const linuxCurriculum: ModuleData[] = [
    {
        id: 1,
        title: "The Terminal Environment",
        category: "Foundations",
        description: "Your first command: pwd",
        icon: "Terminal",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Welcome to the Dojo",
                content: "Imagine you have been dropped into a massive building with hundreds of rooms and hallways, but there are no signs, no maps, and no windows — just a blinking cursor waiting for your instructions.\n\nThat is exactly what opening a terminal feels like. Unlike the graphical desktop you are used to, where you click on folder icons and drag files around, the terminal is pure text. You type a command, press Enter, and the computer responds with text.\n\nSo why would anyone choose this over a normal desktop? Because the command line is faster, more precise, and far more powerful than any graphical interface. It is the tool that every server administrator, DevOps engineer, and software developer relies on every single day. Servers in data centers do not even have screens — they are controlled entirely through text commands.\n\nThis module teaches you the very first survival skill: figuring out WHERE you are inside the system."
            },
            {
                id: 2,
                type: "learn",
                title: "Where Are We?",
                content: "The command **pwd** stands for **Print Working Directory**. Let us break that down word by word.\n\n**Print** means display on screen. **Working** means current — the one you are actively inside right now. **Directory** is the Linux word for a folder.\n\nSo **pwd** literally means: 'Show me which folder I am currently standing in.'\n\nWhen you type **pwd** and press Enter, the terminal responds with something like /home/operator/dojo. This is called an **absolute path**. Read it left to right like an address: you are inside 'dojo', which is inside 'operator', which is inside 'home', which starts at the very root of the system (the forward slash at the beginning).\n\nEvery Linux professional uses **pwd** dozens of times per day. When you connect to a remote server to fix a problem at 2 AM, **pwd** is almost always the very first command you type. It is your compass.\n\nType **pwd** in the terminal now and see where we are.",
                expectedCommand: "pwd",
                successOutput: "/home/operator/dojo",
                hintData: {
                    question: "Which command prints your current directory location?",
                    options: ["dir", "location", "pwd", "where"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Locate Yourself",
                content: "You have just connected to a remote production server via SSH. A deployment script failed overnight and your team lead asks: 'What directory were you in when the script ran?'\n\nYour first step is to find your current location in the file system. Use the command you just learned.",
                expectedCommand: "pwd",
                successOutput: "/home/operator/dojo",
                hintData: {
                    question: "How do you find out which folder you are currently in?",
                    options: ["ls", "cd ~", "pwd", "whoami"],
                    correctIndex: 2
                }
            },
            {
                id: 4,
                type: "reward",
                title: "First Command Mastered",
                content: "Excellent work! You have conquered your first Linux command. You now know how to orient yourself in any terminal session, on any server, anywhere in the world.\n\nThis might feel small, but every debugging session, every server migration, and every production deployment starts exactly like this — by knowing where you are."
            }
        ]
    },
    {
        id: 2,
        title: "Navigation & Discovery",
        category: "Foundations",
        description: "Looking around with ls",
        icon: "FolderSearch",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Looking Around",
                content: "Now that you know WHERE you are, the obvious next question is: what is around me?\n\nOn your desktop, you would open a folder and see icons for every file inside it. But in the terminal, you cannot see anything until you explicitly ask. The files are there — you just need the right command to reveal them.\n\nThe **ls** command is how you ask. It is one of the most frequently used commands in all of Linux. You will type it hundreds of times in your career, and mastering it is the key to moving confidently through any system."
            },
            {
                id: 2,
                type: "learn",
                title: "List Directory Contents",
                content: "The command **ls** stands for **List**. When you type it and press Enter, the terminal prints the names of every file and folder in your current directory.\n\nIn the output, you will see both files and folders. Folders often appear without a file extension (like 'projects' or 'documents'), while files usually have one (like 'config.yaml' or 'readme.md').\n\nOne important thing to understand: **ls** only shows what is in your CURRENT location. It does not search your entire computer. Think of it like turning on a flashlight in a dark room — you can only see what is right in front of you.\n\nLater, you will learn about flags like **-l** (long format showing sizes and dates) and **-a** (show hidden files that start with a dot), but for now, the basic **ls** is your flashlight.\n\nType **ls** in the terminal now to see what is in this directory.",
                expectedCommand: "ls",
                successOutput: "projects/  documents/  config.yaml  readme.md",
                hintData: {
                    question: "Which command lists the contents of your current directory?",
                    options: ["dir", "list", "show", "ls"],
                    correctIndex: 3
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Inventory Check",
                content: "You are inside a new directory on a client's server and need to verify what files exist before making any changes. A careless edit on the wrong file could take down their website.\n\nList the contents of your current directory to see what you are working with.",
                expectedCommand: "ls",
                successOutput: "projects/  documents/  config.yaml  readme.md",
                hintData: {
                    question: "What command shows files and folders in the current directory?",
                    options: ["pwd", "ls", "cat", "find"],
                    correctIndex: 1
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Navigation Complete",
                content: "Great job! You can now look around any directory in the system. Combined with **pwd**, you already have two essential tools: a compass to know WHERE you are, and a flashlight to see WHAT is around you.\n\nNext, we will learn how to actually work with the files you can now see."
            }
        ]
    },
    {
        id: 3,
        title: "File Operations",
        category: "Foundations",
        description: "Copy, move, and remove files",
        icon: "File",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Manipulating Files",
                content: "You can see files and you know where you are — but what about actually working with those files? In a graphical desktop, you right-click and choose 'Copy' or just drag a file to a new location. In the terminal, you use typed commands.\n\nHere is the critical difference that every beginner must understand: **the terminal has no recycle bin**. When you delete something from the command line, it is gone forever. There is no 'Undo'. There is no recovery.\n\nThat is why smart operators always make backup copies before changing anything. The **cp** command is your safety net — learn to use it reflexively before every risky operation."
            },
            {
                id: 2,
                type: "learn",
                title: "The Copy Command",
                content: "The command **cp** stands for **Copy**. Its syntax is straightforward:\n\n**cp source destination**\n\nThe first argument is the file you want to copy (the source), and the second is where you want the copy to go (the destination). For example, typing **cp config.yaml config.backup** creates an exact duplicate of config.yaml named config.backup in the same directory.\n\nThis is one of the most important habits in DevOps: before you edit ANY configuration file on a live server, you make a backup copy first. If your change breaks something, you can restore the original instantly by copying the backup back.\n\nProfessional system administrators do this so automatically that it feels like breathing. You should too.\n\nType **cp config.yaml config.backup** to create a safety copy of the configuration file.",
                expectedCommand: "cp config.yaml config.backup",
                successOutput: "(file copied successfully)",
                hintData: {
                    question: "What is the correct command to copy config.yaml to config.backup?",
                    options: ["copy config.yaml config.backup", "cp config.backup config.yaml", "cp config.yaml config.backup", "mv config.yaml config.backup"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Safety First",
                content: "You are about to edit the main configuration on a production web server. One wrong character could take the entire site offline.\n\nBefore you touch anything, create a backup copy of 'config.yaml' named 'config.backup'. This way, if anything goes wrong, you can restore it in seconds.",
                expectedCommand: "cp config.yaml config.backup",
                successOutput: "(file copied successfully)",
                hintData: {
                    question: "How do you create a backup copy of a file?",
                    options: ["backup config.yaml", "save config.yaml", "cp config.yaml config.backup", "mv config.yaml config.backup"],
                    correctIndex: 2
                }
            },
            {
                id: 4,
                type: "reward",
                title: "File Operations Unlocked",
                content: "Well done! Making backup copies before editing is one of the most important habits you will develop as an operator. This simple practice has saved countless engineers from disastrous mistakes on live servers."
            }
        ]
    },
    {
        id: 4,
        title: "Reading & Output",
        category: "Foundations",
        description: "Peek inside files with cat",
        icon: "FileText",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "What Is Inside?",
                content: "So far, you have only seen file names — like seeing book covers on a shelf without being able to open them. You know 'config.yaml' exists, but what does it actually say?\n\nThe ability to quickly read file contents is essential for troubleshooting. When a server is down, you need to check log files for error messages. When an application misbehaves, you need to inspect its configuration. When a script fails, you need to see what it was trying to do.\n\nThe **cat** command lets you read the contents of any text file right in the terminal. No editors, no extra steps — just instant access to what is inside."
            },
            {
                id: 2,
                type: "learn",
                title: "Reading Files",
                content: "The command **cat** stands for **Concatenate**, which sounds complicated but is actually simple. Its original purpose was to join multiple files together and display them. In practice, everyone uses it to quickly read a single file.\n\nThe syntax is: **cat filename**\n\nFor example, **cat readme.md** displays the entire contents of readme.md directly in your terminal. The text appears and you can read it right there.\n\nFor very long files, the text might scroll past faster than you can read, but do not worry — later you will learn about tools like **less** that let you scroll through files at your own pace.\n\n**cat** is the tool you reach for when you need to quickly check a configuration file, read error messages in a log, or inspect a script before running it.\n\nType **cat readme.md** to read the contents of the readme file.",
                expectedCommand: "cat readme.md",
                successOutput: "# DevOps Dojo - Practice Environment\nWelcome to the sandbox. This system is configured for safe experimentation.\nFeel free to practice any commands without fear of breaking anything.",
                hintData: {
                    question: "Which command displays the contents of a file?",
                    options: ["read readme.md", "open readme.md", "cat readme.md", "show readme.md"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Read the Briefing",
                content: "A colleague tells you the project has a readme file with critical setup instructions that must be followed exactly. You need to read its contents before proceeding.\n\nDisplay the contents of 'readme.md' to see what is inside.",
                expectedCommand: "cat readme.md",
                successOutput: "# DevOps Dojo - Practice Environment\nWelcome to the sandbox. This system is configured for safe experimentation.\nFeel free to practice any commands without fear of breaking anything.",
                hintData: {
                    question: "How do you display the text inside a file?",
                    options: ["cat readme.md", "ls readme.md", "pwd readme.md", "type readme.md"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "File Reading Mastered",
                content: "Now you can read any text file on the system. Configuration files, log files, documentation — they are all open to you. This is one of the most frequently used skills in all of Linux administration."
            }
        ]
    },
    {
        id: 5,
        title: "Text Filtering",
        category: "Daily CLI",
        description: "Search inside files with grep",
        icon: "Search",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Finding Needles in Haystacks",
                content: "In the real world, log files are not three lines long — they are thousands, sometimes millions of lines. Imagine trying to find one error message in a file with 50,000 lines of server output. Scrolling through manually would take hours and you would probably miss it.\n\nThe **grep** command solves this problem completely. It lets you search for specific words or patterns inside files, instantly showing you only the lines that match. Everything else is hidden.\n\nThink of it as a search bar for the command line. It is arguably the single most useful command in the entire Linux toolkit, and engineers use it dozens of times every day."
            },
            {
                id: 2,
                type: "learn",
                title: "Search with grep",
                content: "The name **grep** stands for **Global Regular Expression Print** — a fancy way of saying 'search everywhere in the file and print every line that matches.'\n\nThe basic syntax is: **grep \"search term\" filename**\n\nThe search term goes in quotes, and the filename is the file you want to search. For example, **grep \"error\" /var/log/syslog** searches the system log for every line that contains the word 'error' and shows you only those lines.\n\nThis is incredibly powerful for troubleshooting. When a website goes down and the log file has 100,000 lines, you do not read all of them — you **grep** for 'error', 'fail', 'timeout', or whatever you suspect the problem might be. In seconds, you see only the relevant lines.\n\nThe search is case-sensitive by default, meaning 'Error' and 'error' are treated as different words.\n\nType **grep \"error\" /var/log/syslog** to find all error lines in the system log.",
                expectedCommand: "grep \"error\" /var/log/syslog",
                successOutput: "Oct 17 03:12:44 dojo sshd[1423]: error: Authentication failure for user admin\nOct 17 03:14:02 dojo nginx[892]: error: upstream timed out (110: Connection timed out)",
                hintData: {
                    question: "What command searches for the word 'error' inside /var/log/syslog?",
                    options: ["find error /var/log/syslog", "search \"error\" /var/log/syslog", "grep \"error\" /var/log/syslog", "cat /var/log/syslog error"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Diagnose the Outage",
                content: "The web server has been acting strange — pages load slowly and some requests fail entirely. Your team suspects authentication issues may be causing the problem.\n\nSearch the system log at '/var/log/syslog' for any lines containing the word 'error' to find out what is going wrong.",
                expectedCommand: "grep \"error\" /var/log/syslog",
                successOutput: "Oct 17 03:12:44 dojo sshd[1423]: error: Authentication failure for user admin\nOct 17 03:14:02 dojo nginx[892]: error: upstream timed out (110: Connection timed out)",
                hintData: {
                    question: "Which command should you use to search for 'error' in a log file?",
                    options: ["cat \"error\"", "grep \"error\" /var/log/syslog", "find \"error\"", "ls -error"],
                    correctIndex: 1
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Search Power Unlocked",
                content: "You found authentication failures and a timeout — classic symptoms of a security issue combined with server overload. **grep** is used thousands of times a day by every sysadmin and DevOps engineer. You have just added the most powerful diagnostic tool to your belt."
            }
        ]
    },
    {
        id: 6,
        title: "Text Transformation",
        category: "Daily CLI",
        description: "Find and replace with sed",
        icon: "Replace",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Editing Without an Editor",
                content: "Sometimes you need to change the content of a file without opening a text editor. Maybe you need to update a port number in a configuration file across 50 servers, or fix a typo in a script that is already deployed.\n\nOpening each file in an editor, finding the text, changing it, saving, and closing — that works for one file, but not for fifty. You need a way to make precise text changes directly from the command line.\n\nThe **sed** command lets you find and replace text instantly. Think of it as the 'Find and Replace' feature from your word processor, but built into the terminal and capable of processing files at machine speed."
            },
            {
                id: 2,
                type: "learn",
                title: "Stream Editing",
                content: "The name **sed** stands for **Stream Editor**. It reads text in, transforms it according to your instructions, and outputs the result.\n\nThe most common use is find-and-replace. The syntax looks like this:\n\n**sed 's/old-text/new-text/' filename**\n\nLet us break this down piece by piece: The **s** stands for 'substitute'. The forward slashes separate three parts: the text to find, the text to replace it with, and the end. So **sed 's/8080/3000/' config.yaml** finds '8080' in config.yaml and replaces it with '3000'.\n\nImportant safety feature: by default, **sed** only SHOWS you the result — it does not modify the original file. This lets you preview the change before committing to it. You can inspect the output and make sure it looks right.\n\nType **sed 's/8080/3000/' config.yaml** to preview the config with the port changed.",
                expectedCommand: "sed 's/8080/3000/' config.yaml",
                successOutput: "server:\n  port: 3000\n  host: 0.0.0.0",
                hintData: {
                    question: "What command replaces '8080' with '3000' in config.yaml?",
                    options: ["replace 8080 3000 config.yaml", "sed 's/8080/3000/' config.yaml", "find 8080 config.yaml", "cat config.yaml | change 8080 3000"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Update the Port",
                content: "The development team has decided to change the application port from 8080 to 3000 to match the new deployment standard. You need to preview what the configuration file would look like after the change.\n\nUse sed to substitute '8080' with '3000' in config.yaml and verify the output looks correct.",
                expectedCommand: "sed 's/8080/3000/' config.yaml",
                successOutput: "server:\n  port: 3000\n  host: 0.0.0.0",
                hintData: {
                    question: "How do you substitute text in a file using sed?",
                    options: ["sed 's/8080/3000/' config.yaml", "sed config.yaml 8080 3000", "replace 8080 3000 config.yaml", "edit config.yaml s/8080/3000/"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Text Transformation Mastered",
                content: "Powerful! You can now transform text without ever opening a file editor. This becomes incredibly useful when managing multiple servers or automating configuration changes across an entire fleet of machines."
            }
        ]
    },
    {
        id: 7,
        title: "Searching & Discovery",
        category: "Daily CLI",
        description: "Locate files with find",
        icon: "Compass",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Finding Lost Files",
                content: "On a server with thousands of files spread across dozens of directories, locating a specific file can feel like finding a needle in a haystack. You know the file exists somewhere, but where exactly?\n\nUnlike **ls** which only shows files in your current directory, the **find** command searches through entire directory trees — diving into every folder and subfolder automatically. It can locate files by name, type, size, or even when they were last modified.\n\nThis is the difference between looking in one room versus searching the entire building from top to bottom."
            },
            {
                id: 2,
                type: "learn",
                title: "The Find Command",
                content: "The **find** command has a unique syntax compared to other Linux commands:\n\n**find /path/to/search -name \"filename\"**\n\nThe first argument tells it WHERE to start searching. The **-name** flag tells it WHAT to look for. For example, **find /home -name \"*.log\"** starts at /home and searches every folder inside it for any file ending in '.log'.\n\nThe asterisk (*) is a wildcard — it means 'anything'. So *.log matches server.log, error.log, access.log, and every other file that ends with .log.\n\nThe search is recursive by default, meaning it automatically looks inside every subdirectory, and every subdirectory of those, all the way down. This makes it extremely thorough — nothing can hide from **find**.\n\nType **find /home -name \"*.log\"** to search for all log files.",
                expectedCommand: "find /home -name \"*.log\"",
                successOutput: "/home/operator/dojo/projects/server.log\n/home/operator/logs/access.log\n/home/operator/logs/error.log",
                hintData: {
                    question: "What command finds all .log files under /home?",
                    options: ["ls *.log /home", "grep .log /home", "find /home -name \"*.log\"", "search /home *.log"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Track Down the Logs",
                content: "A developer says they left log files somewhere on the server but cannot remember the exact path. Your job is to find every log file so you can review them for errors.\n\nSearch the entire /home directory for any files ending in '.log'.",
                expectedCommand: "find /home -name \"*.log\"",
                successOutput: "/home/operator/dojo/projects/server.log\n/home/operator/logs/access.log\n/home/operator/logs/error.log",
                hintData: {
                    question: "How do you search for files by name pattern?",
                    options: ["find /home -name \"*.log\"", "grep *.log /home", "ls -R /home *.log", "locate .log /home"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "File Detective",
                content: "You found three log files scattered across different directories! Combined with **grep**, you can now find any file on a system AND search its contents. These two commands together make you a powerful troubleshooter."
            }
        ]
    },
    {
        id: 8,
        title: "Archiving & Compression",
        category: "Daily CLI",
        description: "Bundle files with tar",
        icon: "Archive",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Bundling Files Together",
                content: "Imagine you need to send 500 files to a colleague, or back up an entire project folder before making major changes. Sending files one by one would be tedious and error-prone.\n\nThe **tar** command solves this by bundling multiple files and directories into a single archive file — like putting everything into one package. The name stands for **Tape Archive**, a throwback to when data was stored on magnetic tape reels.\n\nIn DevOps, you will use tar constantly: creating backups before risky changes, packaging applications for deployment, and transferring project directories between servers."
            },
            {
                id: 2,
                type: "learn",
                title: "Creating Archives",
                content: "The most common **tar** command creates a compressed archive:\n\n**tar -czf archive-name.tar.gz folder/**\n\nLet us decode those flags one by one: **-c** means 'create a new archive'. **-z** means 'compress it with gzip' to make it smaller. **-f** means 'the next word is the filename for the archive'.\n\nSo **tar -czf backup.tar.gz projects/** takes the entire 'projects' folder and compresses it into a single file called 'backup.tar.gz'. This file contains every file and subfolder that was inside projects/.\n\nThe .tar.gz extension (sometimes called a 'tarball') is the standard format for archives on Linux systems. Every server, every tool, and every developer understands this format.\n\nType **tar -czf backup.tar.gz projects/** to create a compressed archive of the projects folder.",
                expectedCommand: "tar -czf backup.tar.gz projects/",
                successOutput: "(archive created: backup.tar.gz — 3 files compressed)",
                hintData: {
                    question: "What command creates a compressed archive of the projects folder?",
                    options: ["zip projects/ backup.tar.gz", "tar -czf backup.tar.gz projects/", "compress projects/ backup", "gzip projects/"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Backup Before Upgrade",
                content: "You are about to perform a major application upgrade that could break things. Company policy requires a full backup before any upgrade.\n\nCreate a compressed archive of the entire 'projects/' folder named 'backup.tar.gz' so you can restore it if anything goes wrong.",
                expectedCommand: "tar -czf backup.tar.gz projects/",
                successOutput: "(archive created: backup.tar.gz — 3 files compressed)",
                hintData: {
                    question: "Which tar command creates a compressed gzip archive?",
                    options: ["tar -xzf backup.tar.gz projects/", "tar -czf backup.tar.gz projects/", "tar -list backup.tar.gz", "tar projects/ > backup.tar.gz"],
                    correctIndex: 1
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Archiving Mastered",
                content: "Backup secured! You can now bundle files for transfer, create safety backups before risky operations, and work with the universal .tar.gz format that every Linux system understands. This is a foundational DevOps skill."
            }
        ]
    },
    {
        id: 9,
        title: "Permissions & Ownership",
        category: "Systems",
        description: "Control access with chmod",
        icon: "Shield",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Who Can Do What?",
                content: "Linux was designed from the ground up as a multi-user system. Multiple people can log into the same server at the same time, and not everyone should have access to everything. A junior developer should not be able to read the password file. A web server process should not be able to modify system files.\n\nEvery file and folder in Linux has three sets of permissions: who can **read** it, who can **write** to it, and who can **execute** (run) it. Understanding permissions is essential — misconfigured permissions are one of the most common causes of security vulnerabilities AND frustrating 'Permission denied' errors.\n\nThe **chmod** command gives you control over these permissions."
            },
            {
                id: 2,
                type: "learn",
                title: "The Permission System",
                content: "The command **chmod** stands for **Change Mode** — it modifies who can do what with a file.\n\nLinux permissions use a number system with three digits. Each digit controls a different group of people:\n- First digit: the **owner** (usually you)\n- Second digit: the **group** (your team)\n- Third digit: **everyone else**\n\nThe numbers work like this: **4** = read, **2** = write, **1** = execute. You add them together to combine permissions. So **7** (4+2+1) means read+write+execute. **5** (4+1) means read+execute but no writing. **0** means no access at all.\n\nThe command **chmod 755 deploy.sh** means: the owner gets full access (7), the group can read and execute but not modify (5), and everyone else can also read and execute (5). This is the standard permission for scripts.\n\nType **chmod 755 deploy.sh** to make the deployment script executable.",
                expectedCommand: "chmod 755 deploy.sh",
                successOutput: "(permissions updated: -rwxr-xr-x deploy.sh)",
                hintData: {
                    question: "What command sets executable permissions on deploy.sh?",
                    options: ["exec deploy.sh", "run deploy.sh", "chmod 755 deploy.sh", "permit deploy.sh"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Make It Executable",
                content: "You have written a new deployment script called 'deploy.sh', but when you try to run it, you get 'Permission denied'. The script needs to be executable by the owner and readable by everyone else.\n\nSet the correct permissions (755) to make it work.",
                expectedCommand: "chmod 755 deploy.sh",
                successOutput: "(permissions updated: -rwxr-xr-x deploy.sh)",
                hintData: {
                    question: "How do you make a script executable with chmod?",
                    options: ["chmod +x deploy.sh", "chmod 755 deploy.sh", "chmod 777 deploy.sh", "chmod run deploy.sh"],
                    correctIndex: 1
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Permissions Mastered",
                content: "Permission management unlocked! Understanding **chmod** is critical for production systems. Misconfigured permissions cause more headaches than almost any other issue — both security breaches from too-open permissions and broken applications from too-restrictive ones."
            }
        ]
    },
    {
        id: 10,
        title: "User Privilege",
        category: "Systems",
        description: "Elevate access with sudo",
        icon: "KeyRound",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Superuser",
                content: "On every Linux system, there is a special account called **root** — the superuser. Root has unlimited power: it can read any file, modify any setting, install software, delete critical system files, and even shut down the entire server.\n\nFor security, you should almost never log in as root directly. If you make a typo while logged in as root, you could accidentally destroy the entire system. Instead, Linux provides **sudo** — a command that lets you temporarily borrow root's powers for a single command.\n\nThink of **sudo** as a security keycard. You do not live in the vault — you swipe your card, do what you need, and the door locks behind you automatically."
            },
            {
                id: 2,
                type: "learn",
                title: "Borrowing Root Power",
                content: "The command **sudo** stands for **Superuser Do**. You place it before any command that requires elevated privileges:\n\n**sudo command-you-want-to-run**\n\nFor example, the file /etc/shadow contains encrypted password data for every user on the system. Normal users cannot read it — the permissions block you. But **sudo cat /etc/shadow** tells the system: 'I need to read this with administrator privileges.'\n\nIn daily DevOps work, **sudo** is required for installing software, restarting services, changing network settings, and managing user accounts. You will use it constantly.\n\nThe golden rule: always think twice before typing **sudo**. You have the power to change anything, and mistakes at this level can take down entire production systems.\n\nType **sudo cat /etc/shadow** to read the protected password file.",
                expectedCommand: "sudo cat /etc/shadow",
                successOutput: "root:!:19062:0:99999:7:::\noperator:*:19062:0:99999:7:::",
                hintData: {
                    question: "How do you read /etc/shadow with elevated privileges?",
                    options: ["cat /etc/shadow", "root cat /etc/shadow", "sudo cat /etc/shadow", "admin cat /etc/shadow"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Security Audit",
                content: "A security audit requires you to verify the user accounts configured on this server. The password file at '/etc/shadow' is protected and cannot be read by normal users.\n\nUse elevated privileges to read the file and check the accounts.",
                expectedCommand: "sudo cat /etc/shadow",
                successOutput: "root:!:19062:0:99999:7:::\noperator:*:19062:0:99999:7:::",
                hintData: {
                    question: "What do you prefix a command with to run it as root?",
                    options: ["admin", "root", "elevate", "sudo"],
                    correctIndex: 3
                }
            },
            {
                id: 4,
                type: "reward",
                title: "With Great Power...",
                content: "You now understand privilege escalation — one of the most important concepts in Linux. **sudo** access is a responsibility. In production environments, every sudo command is logged and audited. Use it wisely."
            }
        ]
    },
    {
        id: 11,
        title: "Process Monitoring",
        category: "Systems",
        description: "See what is running with ps",
        icon: "Activity",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "What Is Running?",
                content: "Every program running on a Linux system — from the web server handling thousands of requests to the tiny background service checking for updates — is called a **process**. Each process has a unique ID number and consumes system resources like CPU time and memory.\n\nWhen a server slows down or a service crashes, the first question is always: 'What is actually running right now?' You need to see a list of every active process to find the one that is misbehaving.\n\nThe **ps** command gives you a snapshot of all processes on the system, like a photograph of everything that is happening at this exact moment."
            },
            {
                id: 2,
                type: "learn",
                title: "Process Snapshot",
                content: "The command **ps** stands for **Process Status**. On its own, it only shows processes in your current terminal, which is not very useful. The real power comes from the **aux** flags:\n\n**ps aux**\n\nHere is what each flag does: **a** shows processes from ALL users, not just you. **u** shows detailed information including who started each process. **x** includes background processes that are not attached to any terminal.\n\nThe output has columns you need to learn: **USER** (who started it), **PID** (the process ID number), **%CPU** (how much processor it is using), **%MEM** (how much memory), and **COMMAND** (what program it is).\n\nWhen troubleshooting, scan for processes with unusually high CPU or memory. A process using 99% CPU is almost certainly causing the slowness users are complaining about.\n\nType **ps aux** to see everything running on this system.",
                expectedCommand: "ps aux",
                successOutput: "USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot           1  0.0  0.1 168012 11372 ?        Ss   Oct17   0:06 /sbin/init\noperator    1337 99.9  8.4 245600 84000 ?        R    12:00  45:00 node massive_leak.js",
                hintData: {
                    question: "What command shows ALL running processes with details?",
                    options: ["jobs", "tasks all", "ps aux", "top -all"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Find the Resource Hog",
                content: "Users are reporting the application is extremely slow. The monitoring dashboard shows CPU at 100%. Something is consuming all the server's processing power.\n\nTake a snapshot of all running processes to identify which one is causing the problem.",
                expectedCommand: "ps aux",
                successOutput: "USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot           1  0.0  0.1 168012 11372 ?        Ss   Oct17   0:06 /sbin/init\noperator    1337 99.9  8.4 245600 84000 ?        R    12:00  45:00 node massive_leak.js",
                hintData: {
                    question: "Which command gives you a list of all processes?",
                    options: ["ps aux", "list processes", "show running", "task manager"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Diagnostic Complete",
                content: "You spotted it — process 1337 is running 'massive_leak.js' at 99.9% CPU. That is a memory leak in a Node.js application. In the real world, your next step would be **kill 1337** to stop it. This is exactly how production incidents get resolved."
            }
        ]
    },
    {
        id: 12,
        title: "System Health",
        category: "Systems",
        description: "Check memory with free",
        icon: "HeartPulse",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Is the Server Okay?",
                content: "When someone says 'the server is slow,' there are only a handful of things that could be wrong: CPU overload, memory exhaustion, full disk, or network problems. Being able to quickly check each one is what separates a capable operator from someone who just stares at the screen.\n\nChecking memory is one of the fastest ways to diagnose performance issues. The **free** command gives you an instant snapshot of how much RAM your system has, how much is being used, and how much is still available.\n\nIt takes less than a second to run and immediately tells you if memory is the bottleneck causing the slowness."
            },
            {
                id: 2,
                type: "learn",
                title: "Memory Check",
                content: "The command **free** shows memory usage statistics. The **-m** flag displays numbers in **megabytes**, which is much easier to read than raw byte counts in the millions.\n\n**free -m**\n\nThe output has two important rows: **Mem** (your physical RAM sticks) and **Swap** (emergency overflow space on disk, which is much slower).\n\nFocus on the **Mem** row. The key columns are: **total** (how much RAM is installed), **used** (actively in use), **free** (completely untouched), and **available** (how much can actually be used, including memory held as cache that can be freed).\n\nA healthy server should have at least 10-20% of RAM available. If the 'available' column is very low and swap usage is high, your server is struggling and performance will suffer badly.\n\nType **free -m** to check this system's memory.",
                expectedCommand: "free -m",
                successOutput: "              total        used        free      shared  buff/cache   available\nMem:           7963        4210         105          54        3647        3412\nSwap:          2047           0        2047",
                hintData: {
                    question: "What command shows memory usage in megabytes?",
                    options: ["ram -check", "memory show", "free -m", "sysctl mem"],
                    correctIndex: 2
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Memory Diagnosis",
                content: "A monitoring alert fired saying memory usage is high on this server. Applications are starting to respond slowly. You need to check how much memory is currently available to determine if action is needed.\n\nCheck the system memory status in megabytes.",
                expectedCommand: "free -m",
                successOutput: "              total        used        free      shared  buff/cache   available\nMem:           7963        4210         105          54        3647        3412\nSwap:          2047           0        2047",
                hintData: {
                    question: "How do you check RAM in human-readable megabytes?",
                    options: ["free -m", "mem status", "ram -usage", "top -memory"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Health Check Passed",
                content: "This server has 7963 MB total with 3412 MB available — it is working hard but not critical. No swap is being used, which is good. In production, you would set up alerts for when available memory drops below 500 MB."
            }
        ]
    },
    {
        id: 13,
        title: "Storage & Disks",
        category: "Systems",
        description: "Check disk space with df",
        icon: "HardDrive",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Running Out of Room",
                content: "One of the most common server outages is shockingly simple: the disk fills up. Application logs grow every second, temporary files accumulate, old backups pile up, and one day the server simply runs out of space.\n\nWhen there is no room left to write, databases crash, applications cannot save state, and services silently fail. The error message 'No space left on device' has caused more emergency pages at 3 AM than almost any other issue.\n\nThe **df** command is your early warning system. It shows you exactly how much space is left on every drive, so you can take action before disaster strikes."
            },
            {
                id: 2,
                type: "learn",
                title: "Disk Free Space",
                content: "The command **df** stands for **Disk Free**. The **-h** flag means **human-readable**, which displays sizes in familiar units like GB and MB instead of raw byte numbers.\n\n**df -h**\n\nThe output shows each mounted filesystem (think of these as drives or partitions), their total size, how much space is used, how much is available, and the usage percentage.\n\nThe most critical column is **Use%**. Here is the rule of thumb every operator follows: below 70% is healthy, 70-85% deserves attention, 85-95% is a warning, and above 95% is an emergency requiring immediate cleanup.\n\nThe main filesystem is almost always mounted at **/** (the root). This is where most of your attention should go. Other entries like 'tmpfs' are memory-based temporary filesystems that clear on reboot.\n\nType **df -h** to check all disks on this system.",
                expectedCommand: "df -h",
                successOutput: "Filesystem      Size  Used Avail Use% Mounted on\ntmpfs           797M  1.1M  796M   1% /run\n/dev/nvme0n1p1   49G   40G  6.8G  86% /\ntmpfs           3.9G     0  3.9G   0% /dev/shm",
                hintData: {
                    question: "What command shows disk space in human-readable format?",
                    options: ["disk -free", "df -h", "du -all", "storage check"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Storage Audit",
                content: "You received an automated alert saying a disk is approaching capacity. If it fills completely, the application will crash and data could be lost.\n\nCheck all mounted drives to see which filesystem is running low and how much space remains.",
                expectedCommand: "df -h",
                successOutput: "Filesystem      Size  Used Avail Use% Mounted on\ntmpfs           797M  1.1M  796M   1% /run\n/dev/nvme0n1p1   49G   40G  6.8G  86% /\ntmpfs           3.9G     0  3.9G   0% /dev/shm",
                hintData: {
                    question: "How do you check disk usage across all drives?",
                    options: ["df -h", "du -sh /", "ls -disk", "free -d"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Storage Awareness",
                content: "The root drive is at 86% — heading toward the danger zone with only 6.8 GB remaining. In production, you would investigate /var/log for oversized log files and clean up old data before it reaches 95%."
            }
        ]
    },
    {
        id: 14,
        title: "Services & Logs",
        category: "Admin",
        description: "Check services with systemctl",
        icon: "Settings",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Background Services",
                content: "Modern Linux systems run dozens of invisible programs called **services** or **daemons**. Your web server, your database, your SSH access, your firewall — these all run silently in the background with no visible window, handling requests 24 hours a day.\n\nThe tool that manages all these background services is called **systemd**, and you interact with it through the **systemctl** command. When a website goes down, when a database stops accepting connections, or when SSH access fails — **systemctl status** is how you find out what happened.\n\nThis is the bread and butter of system administration."
            },
            {
                id: 2,
                type: "learn",
                title: "Checking Service Status",
                content: "The command **systemctl** is your control panel for background services. The most common operation is checking if a service is running:\n\n**systemctl status service-name**\n\nFor example, **systemctl status nginx** asks: 'Is the nginx web server running? How long has it been up? Were there any errors?'\n\nThe output tells you several important things: **Active** shows whether the service is running ('active') or stopped ('inactive' or 'failed'). **Loaded** confirms it is properly installed. And recent log lines at the bottom help you understand what happened if something went wrong.\n\nYou will also use **systemctl start**, **stop**, and **restart** to control services, but always check **status** first to understand the situation before making changes.\n\nType **systemctl status nginx** to check if the web server is running.",
                expectedCommand: "systemctl status nginx",
                successOutput: "● nginx.service - A high performance web server and a reverse proxy server\n   Loaded: loaded (/lib/systemd/system/nginx.service; enabled)\n   Active: active (running) since Tue 2024-10-17 10:00:00 UTC",
                hintData: {
                    question: "How do you check the status of the nginx service?",
                    options: ["service nginx check", "systemctl status nginx", "nginx --status", "ps nginx"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Is It Running?",
                content: "Users report the website is not loading. The site runs on the nginx web server. Before you start debugging code or checking DNS, you need to answer the most basic question: is nginx even running?\n\nCheck the status of the nginx service.",
                expectedCommand: "systemctl status nginx",
                successOutput: "● nginx.service - A high performance web server and a reverse proxy server\n   Loaded: loaded (/lib/systemd/system/nginx.service; enabled)\n   Active: active (running) since Tue 2024-10-17 10:00:00 UTC",
                hintData: {
                    question: "What tool manages background services on modern Linux?",
                    options: ["systemctl status nginx", "service-manager nginx", "init.d check nginx", "daemon nginx status"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Service Management Unlocked",
                content: "Good news — nginx is active and running since Oct 17! The problem must be somewhere else (DNS, network, or application code). But you have eliminated the most obvious suspect in under 5 seconds. That is efficient troubleshooting."
            }
        ]
    },
    {
        id: 15,
        title: "Networking",
        category: "Admin",
        description: "View your IP with ip a",
        icon: "Globe",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Talking to the World",
                content: "A server without networking is just an expensive space heater. Every server needs at least one IP address to communicate — to serve web pages, accept SSH connections, talk to databases, and interact with the outside world.\n\nKnowing your server's IP address is fundamental. When setting up DNS records, configuring firewalls, troubleshooting connection issues, or simply telling a colleague which server you are working on, the first thing you need is the IP.\n\nThe **ip** command is the modern standard for viewing and managing network configuration on Linux."
            },
            {
                id: 2,
                type: "learn",
                title: "Your Network Identity",
                content: "The command **ip a** (short for **ip address**) displays all network interfaces on the system and their assigned IP addresses.\n\nIn the output, you will see entries like 'lo' (the loopback interface, which is the machine talking to itself at 127.0.0.1) and 'eth0' or 'ens' (the actual network connection to the outside world).\n\nThe important line contains **inet** followed by an IP address like **10.0.0.5/24**. The number before the slash is your IP address. The /24 is the subnet mask, which defines which other machines are on your same network.\n\nYou may also see an older command called **ifconfig** in tutorials, but it is deprecated. The modern replacement is **ip a** and this is what you should use.\n\nType **ip a** to see this server's network configuration.",
                expectedCommand: "ip a",
                successOutput: "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    inet 10.0.0.5/24 brd 10.0.0.255 scope global eth0",
                hintData: {
                    question: "What is the modern command to view IP addresses?",
                    options: ["ifconfig", "ipconfig", "netstat", "ip a"],
                    correctIndex: 3
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Find Your Address",
                content: "You have been asked to add a DNS record pointing to this server, but you need the server's IP address first. The old sysadmin who set up this machine did not document it anywhere.\n\nFind the IP address of this server.",
                expectedCommand: "ip a",
                successOutput: "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    inet 10.0.0.5/24 brd 10.0.0.255 scope global eth0",
                hintData: {
                    question: "How do you display network interface details?",
                    options: ["ip a", "network show", "ifconfig -all", "dns lookup self"],
                    correctIndex: 0
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Network Connected",
                content: "The server's IP is 10.0.0.5 on interface eth0, and the network link is UP. You now have the address you need for DNS setup and can confirm the server is properly connected to the network."
            }
        ]
    },
    {
        id: 16,
        title: "Security & Firewall",
        category: "Admin",
        description: "Audit firewall with ufw",
        icon: "ShieldAlert",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "Locking the Doors",
                content: "Every server connected to the internet is constantly being probed by automated bots and attackers looking for open ports and vulnerabilities. Without a firewall, every service on your server is exposed to the entire internet.\n\nA firewall acts as a security gate, controlling which network traffic is allowed in and which is blocked. It is like having a bouncer at every door of your building who checks if each visitor is on the approved list.\n\n**UFW** (Uncomplicated Firewall) is Ubuntu's user-friendly firewall tool. It makes it simple to allow or deny traffic on specific ports, and checking its status tells you exactly what doors are open."
            },
            {
                id: 2,
                type: "learn",
                title: "Checking Firewall Rules",
                content: "To see what your firewall is currently allowing, you run:\n\n**sudo ufw status**\n\nThis requires **sudo** because firewall configuration is a security-sensitive operation that only administrators should access.\n\nThe output shows you a list of rules: which ports are open (ALLOW), which are blocked (DENY), and where the traffic can come from. A well-configured server typically allows only the ports it absolutely needs — usually port 22 for SSH access and port 80/443 for web traffic.\n\nIf you see unexpected ports open (like port 3306 for MySQL open to the entire internet), that is a serious security risk that needs to be closed immediately.\n\nAuditing your firewall rules should be a regular habit — ideally checked after every change to the server.\n\nType **sudo ufw status** to see the current firewall rules.",
                expectedCommand: "sudo ufw status",
                successOutput: "Status: active\n\nTo                         Action      From\n--                         ------      ----\n22/tcp                     ALLOW       Anywhere\n80/tcp                     ALLOW       Anywhere",
                hintData: {
                    question: "How do you check the UFW firewall status?",
                    options: ["ufw status", "sudo ufw status", "firewall check", "iptables -list"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "challenge",
                title: "Mission: Security Audit",
                content: "The security team has requested a firewall audit on all production servers. They need to know which ports are currently open to ensure no unauthorized services are exposed to the internet.\n\nCheck the firewall status using elevated privileges.",
                expectedCommand: "sudo ufw status",
                successOutput: "Status: active\n\nTo                         Action      From\n--                         ------      ----\n22/tcp                     ALLOW       Anywhere\n80/tcp                     ALLOW       Anywhere",
                hintData: {
                    question: "What command shows the firewall rules? (Hint: requires sudo)",
                    options: ["sudo iptables -L", "firewall-cmd --list-all", "sudo ufw status", "netstat -firewall"],
                    correctIndex: 2
                }
            },
            {
                id: 4,
                type: "reward",
                title: "Security Posture Verified",
                content: "Firewall is active with only SSH (22) and HTTP (80) open. That is a clean, minimal attack surface. In a real audit, you might also want HTTPS (443) open and consider restricting SSH to specific IP addresses for even tighter security."
            }
        ]
    },
    {
        id: 17,
        title: "FINAL EXAM",
        category: "Admin",
        description: "Prove your skills",
        icon: "Trophy",
        slides: [
            {
                id: 1,
                type: "intro",
                title: "The Gauntlet",
                content: "This is it. You have learned 16 essential Linux commands across four categories: file navigation, text processing, system monitoring, and administration.\n\nThis final challenge tests whether you can apply what you have learned without hand-holding. There are no detailed explanations here — just a scenario and a task. You have the skills. Trust your training.\n\nComplete this mission to earn your Linux SysOps certification from the DevOps Dojo."
            },
            {
                id: 2,
                type: "challenge",
                title: "Mission: Identify the Server",
                content: "You have been dropped into a new server with no documentation. The first thing your team needs is the server's network identity so they can update the DNS records.\n\nFind the IP address of this machine.",
                expectedCommand: "ip a",
                successOutput: "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    inet 10.0.0.5/24 brd 10.0.0.255 scope global eth0",
                hintData: {
                    question: "What command reveals this server's IP addresses?",
                    options: ["hostname -i", "ip a", "ifconfig", "curl ifconfig.me"],
                    correctIndex: 1
                }
            },
            {
                id: 3,
                type: "reward",
                title: "LINUX SYSOPS CERTIFIED",
                content: "Congratulations, Operator. You have completed the DevOps Dojo Linux Path.\n\nYou started as someone who had never opened a terminal. Now you can navigate filesystems, read and transform files, search through logs, manage permissions, monitor processes, check system health, manage services, and audit security.\n\nThese are the exact skills used by DevOps engineers, system administrators, and cloud architects every single day. Welcome to the profession."
            }
        ]
    }
];
