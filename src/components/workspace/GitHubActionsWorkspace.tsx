import { useState } from 'react';
import { Play, CheckCircle2, CircleDashed, XCircle, FileCode, GitCommit, GitPullRequest, Settings, Terminal as TerminalIcon } from 'lucide-react';

export interface GitHubActionsWorkspaceProps {
    expectedCommand?: string;
    successOutput?: string;
    onSuccess?: () => void;
    initialWorkflow?: string;
}

const MOCK_RUNS = [
    { id: '#42', name: 'Deploy to Production', status: 'success', branch: 'main', time: '2m ago', duration: '1m 23s' },
    { id: '#41', name: 'Wait for CI', status: 'failure', branch: 'feature/new-login', time: '1h ago', duration: '45s' },
    { id: '#40', name: 'Run Tests', status: 'success', branch: 'main', time: '3h ago', duration: '2m 10s' },
];

export default function GitHubActionsWorkspace({
    expectedCommand = '',
    successOutput = 'Workflow dispatched successfully.',
    onSuccess,
    initialWorkflow = ''
}: GitHubActionsWorkspaceProps) {
    const [activeTab, setActiveTab] = useState<'runs' | 'editor' | 'logs'>('editor');
    const [editorContent, setEditorContent] = useState(
        initialWorkflow || 
`name: CI

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Run a one-line script
      run: echo Hello, world!`
    );
    
    const [runs, setRuns] = useState(MOCK_RUNS);
    const [failedAttempts, setFailedAttempts] = useState(0);
    const [terminalInput, setTerminalInput] = useState('');
    const [terminalHistory, setTerminalHistory] = useState<{type: 'cmd' | 'out' | 'err' | 'success', text: string}[]>([]);

    const handleTerminalSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && terminalInput.trim()) {
            const cmd = terminalInput.trim();
            setTerminalHistory(prev => [...prev, { type: 'cmd', text: cmd }]);
            setTerminalInput('');

            if (expectedCommand && cmd === expectedCommand) {
                setTerminalHistory(prev => [...prev, { type: 'success', text: successOutput }]);
                
                // Simulate workflow trigger if applicable
                if (cmd.includes('gh workflow run') || cmd.includes('git push')) {
                    const newRun = { 
                        id: `#${43 + runs.length}`, 
                        name: 'Triggered Workflow', 
                        status: 'in_progress', 
                        branch: 'main', 
                        time: 'Just now', 
                        duration: '-' 
                    };
                    setRuns([newRun, ...runs]);
                    
                    // Simulate completion
                    setTimeout(() => {
                        setRuns(prev => prev.map(r => r.id === newRun.id ? { ...r, status: 'success', duration: '12s' } : r));
                    }, 2000);
                }

                if (onSuccess) onSuccess();
                setFailedAttempts(0);
            } else {
                setTerminalHistory(prev => [...prev, { type: 'err', text: `Error: Command '${cmd}' is incorrect or not recognized in this context.` }]);
                setFailedAttempts(prev => prev + 1);
            }
        }
    };

    return (
        <div className="w-full h-full flex flex-col bg-[#0D1117] text-[#C9D1D9] font-sans">
            
            {/* GitHub Repo Header Mock */}
            <div className="h-14 border-b border-[#30363D] bg-[#161B22] flex items-center px-4 md:px-6 shrink-0 gap-4 overflow-x-auto scrollbar-hide">
                 <div className="flex items-center gap-2 text-[#58A6FF] font-semibold text-lg hover:underline cursor-pointer shrink-0">
                    <FileCode className="w-5 h-5 text-[#8B949E]" />
                    devops-dojo / python-app
                 </div>
                 
                 <div className="flex items-center gap-1 ml-auto shrink-0">
                    <div className="px-3 py-1 flex items-center gap-2 border border-[#30363D] rounded-md text-sm hover:bg-[#30363D] cursor-pointer">
                        <GitPullRequest className="w-4 h-4" /> Pull requests
                    </div>
                 </div>
            </div>

            {/* Actions Tab Nav */}
            <div className="flex items-center gap-6 px-6 pt-4 border-b border-[#30363D] bg-[#0D1117] text-sm font-semibold shrink-0">
                <button 
                    onClick={() => setActiveTab('runs')}
                    className={`pb-3 px-1 flex items-center gap-2 transition-colors border-b-2 ${activeTab === 'runs' ? 'border-[#F78166] text-white' : 'border-transparent text-[#8B949E] hover:text-[#C9D1D9]'}`}
                >
                    <Play className="w-4 h-4" /> All workflows
                </button>
                <button 
                    onClick={() => setActiveTab('editor')}
                    className={`pb-3 px-1 flex items-center gap-2 transition-colors border-b-2 ${activeTab === 'editor' ? 'border-[#F78166] text-white' : 'border-transparent text-[#8B949E] hover:text-[#C9D1D9]'}`}
                >
                    <FileCode className="w-4 h-4" /> workflow.yml
                </button>
                <button 
                    onClick={() => setActiveTab('logs')}
                    className={`pb-3 px-1 flex items-center gap-2 transition-colors border-b-2 ${activeTab === 'logs' ? 'border-[#F78166] text-white' : 'border-transparent text-[#8B949E] hover:text-[#C9D1D9]'}`}
                >
                    <TerminalIcon className="w-4 h-4" /> Gh CLI Shell
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden relative bg-[#0D1117]">
            
                    {activeTab === 'runs' && (
                        <div 
                            key="runs"
                            className="absolute inset-0 overflow-y-auto p-4 md:p-6"
                        >
                            <div className="border border-[#30363D] rounded-md bg-[#161B22] overflow-hidden">
                                <div className="bg-[#161B22] p-4 border-b border-[#30363D] flex items-center justify-between">
                                    <h3 className="font-semibold text-white">Workflow runs</h3>
                                </div>
                                <div className="divide-y divide-[#30363D]">
                                    {runs.map((run, i) => (
                                        <div key={i} className="p-4 flex items-center hover:bg-[#1C2128] transition-colors cursor-pointer group">
                                            <div className="w-8 shrink-0 flex justify-center">
                                                {run.status === 'success' ? <CheckCircle2 className="w-5 h-5 text-[#238636]" /> :
                                                 run.status === 'failure' ? <XCircle className="w-5 h-5 text-[#DA3633]" /> :
                                                 <CircleDashed className="w-5 h-5 text-[#D29922] animate-spin" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-semibold text-white group-hover:text-[#58A6FF] transition-colors">{run.name}</div>
                                                <div className="text-xs text-[#8B949E] mt-1 flex items-center gap-2">
                                                    <span className="font-mono">{run.id}</span>
                                                    <span>•</span>
                                                    <span>{run.time}</span>
                                                </div>
                                            </div>
                                            <div className="shrink-0 flex items-center gap-6 ml-4">
                                                <div className="flex items-center gap-2 text-xs text-[#8B949E] bg-[#21262D] px-2 py-0.5 rounded-full">
                                                    <GitCommit className="w-3 h-3" /> {run.branch}
                                                </div>
                                                <div className="text-xs text-[#8B949E] w-16 text-right">
                                                    {run.duration}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* EDITOR VIEW */}
                    {activeTab === 'editor' && (
                        <div 
                            key="editor"
                            className="absolute inset-0 flex flex-col p-4 md:p-6"
                        >
                            <div className="border border-[#30363D] rounded-md overflow-hidden flex-1 flex flex-col bg-[#0D1117]">
                                <div className="bg-[#161B22] border-b border-[#30363D] p-3 flex items-center gap-2 text-sm text-[#8B949E] font-mono">
                                    <Settings className="w-4 h-4" /> .github/workflows/main.yml
                                </div>
                                <div className="flex-1 flex overflow-hidden">
                                     <div className="hidden md:flex flex-col items-end py-4 pr-3 pl-2 border-r border-[#30363D] text-[#6E7681] text-xs font-mono select-none bg-[#161B22]">
                                        {editorContent.split('\\n').map((_, i) => <div key={i}>{i + 1}</div>)}
                                    </div>
                                    <textarea
                                        value={editorContent}
                                        onChange={(e) => setEditorContent(e.target.value)}
                                        spellCheck={false}
                                        className="flex-1 bg-transparent text-[#E6EDF3] resize-none outline-none p-4 font-mono text-sm leading-relaxed whitespace-pre"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TERMINAL VIEW */}
                    {activeTab === 'logs' && (
                        <div 
                            key="logs"
                            className="absolute inset-0 flex flex-col bg-[#0B1020] p-4 font-mono"
                        >
                            <div className="flex-1 overflow-y-auto scrollbar-hide space-y-2 text-sm pb-4">
                                <div className="text-[#8B949E] mb-4">GitHub CLI Interactive Shell connected. Workspace: devops-dojo/python-app</div>
                                
                                {terminalHistory.map((entry, i) => (
                                    <div key={i}>
                                        {entry.type === 'cmd' && (
                                            <div className="flex items-center gap-2 text-white">
                                                <span className="text-[#A371F7] font-bold">$</span>
                                                <span>{entry.text}</span>
                                            </div>
                                        )}
                                        {entry.type === 'out' && <div className="text-[#C9D1D9] pl-4">{entry.text}</div>}
                                        {entry.type === 'err' && <div className="text-[#F85149] pl-4">{entry.text}</div>}
                                        {entry.type === 'success' && <div className="text-[#3FB950] pl-4 font-bold">{entry.text}</div>}
                                    </div>
                                ))}

                                {failedAttempts >= 3 && expectedCommand && (
                                    <div className="text-[#D29922] pl-4 bg-[#D29922]/10 py-1 px-2 rounded border border-[#D29922]/30 mt-2 mb-2 inline-block">
                                        💡 Hint: Try running \`{expectedCommand}\`
                                    </div>
                                )}
                            </div>
                            
                            <div className="flex items-center gap-2 text-white bg-black/20 p-2 rounded shrink-0">
                                <span className="text-[#A371F7] font-bold">$</span>
                                <input
                                    type="text"
                                    value={terminalInput}
                                    onChange={(e) => setTerminalInput(e.target.value)}
                                    onKeyDown={handleTerminalSubmit}
                                    className="flex-1 bg-transparent outline-none border-none focus:ring-0 text-sm md:text-base font-mono"
                                    placeholder={failedAttempts >= 3 ? expectedCommand : "gh workflow run..."}
                                    autoFocus
                                />
                            </div>
                        </div>
                    )}
            </div>
        </div>
    );
}
