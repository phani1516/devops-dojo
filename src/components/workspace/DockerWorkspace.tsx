import React, { useState, useRef, useEffect } from 'react';
import { FileCode, FileText, ChevronRight, ChevronDown, FlaskConical } from 'lucide-react';

export interface DockerWorkspaceProps {
    expectedCommand: string;
    successOutput: string;
    onSuccess: () => void;
}

type FileNodes = {
    [key: string]: string;
};

// Initial state of the fake file system
const initialFiles: FileNodes = {
    'Dockerfile': `FROM python:3.9-slim\n\nWORKDIR /app\n\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY src/ .\n\nCMD ["python", "app.py"]`,
    '.dockerignore': `__pycache__/\n*.pyc\n.pytest_cache/\n.env\nvenv/`,
    'requirements.txt': `flask==2.3.2\nrequests==2.31.0\nredis==4.5.5`,
    'src/app.py': `import os\nfrom flask import Flask\n\napp = Flask(__name__)\n\n@app.route('/')\ndef hello():\n    return "Hello from the DevOps Dojo Container!"\n\nif __name__ == '__main__':\n    app.run(host='0.0.0.0', port=5000)`,
    'README.md': `# Dojo Python App\nThis is a simple containerized application used for the Docker learning path.`
};

export default function DockerWorkspace({ expectedCommand, successOutput, onSuccess }: DockerWorkspaceProps) {
    const [activeFile, setActiveFile] = useState<string>('Dockerfile');
    const [fileContents, setFileContents] = useState<FileNodes>(initialFiles);
    const [terminalHistory, setTerminalHistory] = useState<{ cmd: string; out: string; isErr: boolean }[]>([]);
    const [terminalInput, setTerminalInput] = useState('');
    const [failedAttempts, setFailedAttempts] = useState(0);
    const [explorerOpen, setExplorerOpen] = useState(true);
    
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [terminalHistory]);

    const handleExecute = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = terminalInput.trim();
        if (!cmd) return;

        let out = '';
        let isErr = false;

        if (cmd === expectedCommand) {
            out = out || successOutput;
            setFailedAttempts(0);
            onSuccess();
        } else if (cmd === 'clear') {
            setTerminalHistory([]);
            setTerminalInput('');
            return;
        } else {
            isErr = true;
            if (cmd.startsWith('docker build')) {
                out = `[+] Building 0.1s (1/1) FINISHED\n => ERROR [internal] load build context\n => => transferring context: 2B\nError: failed to solve: failed to create build instruction... (Mock Error: Did you type the exact command?)`;
            } else if (cmd.startsWith('docker run')) {
                out = `docker: Error response from daemon: OCI runtime create failed. (Mock Error: Command mismatch)`;
            } else if (cmd.startsWith('docker')) {
                 out = `Error response from daemon: Unrecognized docker command. See 'docker --help'.`;
            } else {
                out = `bash: ${cmd.split(' ')[0]}: command not found`;
            }
        }

        if (isErr || (!out && cmd !== expectedCommand)) {
            setFailedAttempts(prev => prev + 1);
        }

        setTerminalHistory(prev => [...prev, { cmd, out, isErr }]);
        setTerminalInput('');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFileContents(prev => ({
            ...prev,
            [activeFile]: e.target.value
        }));
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-[#1e1e1e] font-sans text-sm overflow-hidden border-r border-[#333333]">
            {/* Top Editor Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Explorer Sidebar */}
                <div className="w-56 bg-[#252526] flex flex-col border-r border-[#333333] shrink-0">
                    <div className="px-4 py-2 text-[11px] font-semibold text-[#CCCCCC] tracking-wider uppercase flex items-center gap-1 cursor-pointer" onClick={() => setExplorerOpen(!explorerOpen)}>
                        {explorerOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Explorer
                    </div>
                    {explorerOpen && (
                        <div className="flex flex-col py-1">
                            <div className="px-6 py-1 text-xs text-[#CCCCCC] font-semibold uppercase opacity-70 mb-1">Dojo-Project</div>
                            {Object.keys(fileContents).map(file => {
                                const isSelected = activeFile === file;
                                return (
                                    <div 
                                        key={file}
                                        onClick={() => setActiveFile(file)}
                                        className={`flex items-center gap-2 px-6 py-1 cursor-pointer transition-colors ${isSelected ? 'bg-[#37373D] text-white' : 'text-[#CCCCCC] hover:bg-[#2A2D2E]'}`}
                                    >
                                        {file === 'Dockerfile' || file === '.dockerignore' ? (
                                            <FileCode className={`w-4 h-4 ${isSelected ? 'text-[#38bdf8]' : 'text-[#858585]'}`} />
                                        ) : file.includes('.py') ? (
                                            <FlaskConical className={`w-4 h-4 ${isSelected ? 'text-[#facc15]' : 'text-[#858585]'}`} />
                                        ) : (
                                            <FileText className={`w-4 h-4 ${isSelected ? 'text-[#a3e635]' : 'text-[#858585]'}`} />
                                        )}
                                        <span className="text-sm font-mono truncate">{file}</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Main Code Editor */}
                <div className="flex-1 flex flex-col bg-[#1e1e1e] overflow-hidden">
                    {/* Editor Tabs */}
                    <div className="flex bg-[#2d2d2d] overflow-x-auto scrollbar-hide">
                        <div className="flex items-center gap-2 px-4 py-2 bg-[#1e1e1e] text-[#38bdf8] border-t-2 border-[#38bdf8]">
                             {activeFile === 'Dockerfile' || activeFile === '.dockerignore' ? (
                                <FileCode className="w-4 h-4" />
                            ) : activeFile.includes('.py') ? (
                                <FlaskConical className="w-4 h-4 text-[#facc15]" />
                            ) : (
                                <FileText className="w-4 h-4 text-[#a3e635]" />
                            )}
                            <span className="text-sm font-mono">{activeFile}</span>
                        </div>
                    </div>
                    
                    {/* Textarea disguised as editor */}
                    <div className="flex-1 relative overflow-hidden group">
                        {/* Fake Line Numbers */}
                        <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#1e1e1e] border-r border-[#333333] text-right pr-3 pt-4 text-[#858585] font-mono text-sm leading-6 select-none opacity-50">
                            {fileContents[activeFile].split('\\n').map((_, i) => (
                                <div key={i}>{i + 1}</div>
                            ))}
                        </div>
                        <textarea
                            value={fileContents[activeFile]}
                            onChange={handleFileChange}
                            className="w-full h-full bg-transparent text-[#d4d4d4] font-mono text-sm leading-6 p-4 pl-16 outline-none resize-none caret-white z-10 relative scrollbar"
                            spellCheck={false}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Integrated Terminal */}
            <div className="h-[40%] bg-[#1e1e1e] flex flex-col border-t border-[#333333]">
                <div className="flex items-center gap-6 px-4 py-1 border-b border-[#333333] text-xs font-semibold text-[#CCCCCC] uppercase tracking-wider">
                    <span className="border-b-2 border-transparent pb-1 cursor-pointer opacity-50 hover:opacity-100 transition-opacity">Problems</span>
                    <span className="border-b-2 border-transparent pb-1 cursor-pointer opacity-50 hover:opacity-100 transition-opacity">Output</span>
                    <span className="border-b-2 border-[#38bdf8] text-[#38bdf8] pb-1 cursor-pointer">Terminal</span>
                </div>
                
                <div 
                    className="flex-1 p-4 overflow-y-auto font-mono text-sm scrollbar relative"
                    onClick={() => inputRef.current?.focus()}
                    ref={scrollRef}
                >
                    <div className="text-[#858585] mb-4">
                        Docker daemon connected. Build context ready.
                    </div>

                    {terminalHistory.map((entry, idx) => (
                        <div key={idx} className="space-y-1 mb-2">
                            <div className="flex items-center gap-2">
                                <span className="text-[#a3e635]">operator@vscode</span>
                                <span className="text-[#cccccc]">:</span>
                                <span className="text-[#38bdf8]">~/dojo-project</span>
                                <span className="text-[#cccccc]">$ {entry.cmd}</span>
                            </div>
                            {entry.out && (
                                <div className={`pl-2 whitespace-pre-wrap ${entry.isErr ? 'text-[#f43f5e]' : 'text-[#cccccc]'}`}>
                                    {entry.out}
                                </div>
                            )}
                        </div>
                    ))}

                    <form onSubmit={handleExecute} className="flex items-center gap-2 mt-2">
                        <span className="text-[#a3e635] shrink-0">operator@vscode</span>
                        <span className="text-[#cccccc] shrink-0">:</span>
                        <span className="text-[#38bdf8] shrink-0">~/dojo-project</span>
                        <span className="text-[#cccccc] shrink-0">$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={terminalInput}
                            onChange={(e) => setTerminalInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-[#cccccc] border-none caret-white placeholder:text-[#f43f5e]/50 placeholder:font-sans"
                            placeholder={failedAttempts >= 3 ? `Hint: type '${expectedCommand}'` : ''}
                            autoComplete="off"
                            spellCheck="false"
                        />
                    </form>
                </div>
            </div>
        </div>
    );
}
