import { useState } from 'react';
import { Terminal as TerminalIcon, FileCode, CheckCircle2, LayoutGrid } from 'lucide-react';

export interface JenkinsWorkspaceProps {
    expectedCommand?: string;
    successOutput?: string;
    onSuccess?: () => void;
}

const INITIAL_JENKINSFILE = `pipeline {
    agent any
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
            }
        }
        stage('Build') {
            steps {
                echo 'Building python application...'
            }
        }
        stage('Test') {
            steps {
                echo 'Running pytest...'
            }
        }
    }
}`;

export default function JenkinsWorkspace({ expectedCommand, successOutput, onSuccess }: JenkinsWorkspaceProps) {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'editor' | 'console'>('editor');
    const [editorContent, setEditorContent] = useState(INITIAL_JENKINSFILE);
    const [terminalInput, setTerminalInput] = useState('');
    const [terminalHistory, setTerminalHistory] = useState<{type: 'cmd' | 'out' | 'err' | 'sys', text: string}[]>([
        { type: 'sys', text: 'Jenkins CLI environment initialized.' },
        { type: 'sys', text: 'Workspace: /var/jenkins_home/workspace/devops-dojo-app' }
    ]);
    const [failedAttempts, setFailedAttempts] = useState(0);

    const handleTerminalSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && terminalInput.trim()) {
            const cmd = terminalInput.trim();
            setTerminalHistory(prev => [...prev, { type: 'cmd', text: cmd }]);
            setTerminalInput('');

            if (expectedCommand && cmd === expectedCommand) {
                setTimeout(() => {
                    setTerminalHistory(prev => [...prev, { type: 'out', text: successOutput || 'Command successful' }]);
                    setTimeout(() => {
                        if (onSuccess) onSuccess();
                    }, 500);
                }, 300);
            } else if (cmd === 'cat Jenkinsfile') {
                setTerminalHistory(prev => [...prev, { type: 'out', text: editorContent }]);
            } else if (cmd === 'clear') {
                setTerminalHistory([]);
            } else if (cmd.startsWith('jenkins-cli')) {
                setFailedAttempts(prev => prev + 1);
                setTerminalHistory(prev => [...prev, { type: 'err', text: `jenkins-cli: command failed or invalid options provided.` }]);
            } else {
                setFailedAttempts(prev => prev + 1);
                setTerminalHistory(prev => [...prev, { type: 'err', text: `bash: ${cmd}: command not found` }]);
            }
        }
    };

    return (
        <div className="flex-1 flex flex-col bg-[#F3F4F6] overflow-hidden text-[#111827]">
            {/* Jenkins Header */}
            <div className="h-14 bg-[#1e272e] flex items-center px-4 shrink-0 shadow-sm z-10">
                <div className="flex items-center gap-3">
                    <div className="text-white font-bold text-xl tracking-wide flex items-center gap-2">
                        <span className="text-[#d82a29]">Jenkins</span>
                    </div>
                    <div className="text-[#8395a7] text-sm ml-4 border-l border-[#8395a7]/30 pl-4 hidden md:block">
                        devops-dojo-app
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center px-4 bg-white border-b border-[#e5e7eb] shrink-0">
                <button
                    onClick={() => setActiveTab('editor')}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'editor' 
                            ? 'border-[#0a66c2] text-[#0a66c2]' 
                            : 'border-transparent text-[#4b5563] hover:text-[#111827] hover:border-[#d1d5db]'
                    }`}
                >
                    <FileCode className="w-4 h-4" /> Pipeline Script
                </button>
                <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'dashboard' 
                            ? 'border-[#0a66c2] text-[#0a66c2]' 
                            : 'border-transparent text-[#4b5563] hover:text-[#111827] hover:border-[#d1d5db]'
                    }`}
                >
                    <LayoutGrid className="w-4 h-4" /> Stage View
                </button>
                <button
                    onClick={() => setActiveTab('console')}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 'console' 
                            ? 'border-[#0a66c2] text-[#0a66c2]' 
                            : 'border-transparent text-[#4b5563] hover:text-[#111827] hover:border-[#d1d5db]'
                    }`}
                >
                    <TerminalIcon className="w-4 h-4" /> CLI & Console
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 relative overflow-hidden bg-white">
                
                {/* EDITOR VIEW */}
                {activeTab === 'editor' && (
                    <div className="absolute inset-0 flex flex-col p-4 md:p-6 bg-[#f8f9fa]">
                        <div className="bg-white border border-[#dee2e6] rounded shadow-sm flex-1 flex flex-col overflow-hidden">
                            <div className="bg-[#f1f3f5] border-b border-[#dee2e6] p-2 flex items-center justify-between text-xs text-[#495057] font-mono font-semibold">
                                <span>Jenkinsfile</span>
                            </div>
                            <div className="flex-1 flex overflow-hidden bg-[#1e1e1e]">
                                <div className="hidden md:flex flex-col items-end py-4 pr-3 pl-2 border-r border-[#333] text-[#858585] text-xs font-mono select-none bg-[#1e1e1e]">
                                    {editorContent.split('\\n').map((_, i) => <div key={i}>{i + 1}</div>)}
                                </div>
                                <textarea
                                    value={editorContent}
                                    onChange={(e) => setEditorContent(e.target.value)}
                                    spellCheck={false}
                                    className="flex-1 bg-transparent text-[#d4d4d4] resize-none outline-none p-4 font-mono text-sm leading-relaxed whitespace-pre"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* DASHBOARD VIEW */}
                {activeTab === 'dashboard' && (
                    <div className="absolute inset-0 p-4 md:p-8 overflow-y-auto bg-white">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-xl font-bold text-[#111827] mb-6 flex items-center gap-2">
                                Stage View <span className="text-[#6b7280] font-normal text-sm">#42</span>
                            </h2>
                            <div className="bg-white border border-[#e5e7eb] p-6 rounded shadow-sm">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-[#10b981]/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-6 h-6 text-[#10b981]" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-lg flex items-center gap-2">
                                            Success <span className="text-sm font-normal text-[#6b7280]">in 2m 14s</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2 w-full justify-between items-start">
                                    {['Checkout', 'Build', 'Test'].map((stage, i) => (
                                        <div key={stage} className="flex-1 flex flex-col items-center group cursor-pointer">
                                            <div className="text-sm font-semibold mb-2 group-hover:text-[#0a66c2] transition-colors">{stage}</div>
                                            <div className="h-10 w-full bg-[#e5e7eb] rounded overflow-hidden relative border border-[#d1d5db]">
                                                <div className="absolute inset-0 bg-[#10b981]" />
                                                <div className="absolute inset-0 flex items-center justify-center text-white font-semibold">
                                                    {i === 0 ? '4s' : i === 1 ? '1m 20s' : '50s'}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* TERMINAL VIEW */}
                {activeTab === 'console' && (
                    <div className="absolute inset-0 flex flex-col bg-[#1e1e1e] p-4 font-mono text-[13px]">
                        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-1 text-sm pb-4">
                            {terminalHistory.map((entry, i) => (
                                <div key={i} className="flex">
                                    {entry.type === 'sys' && <div className="text-[#4ec9b0] font-semibold">{entry.text}</div>}
                                    {entry.type === 'cmd' && (
                                        <div className="text-white flex gap-2">
                                            <span className="text-[#569cd6]">$</span>
                                            <span>{entry.text}</span>
                                        </div>
                                    )}
                                    {entry.type === 'out' && <div className="text-[#cccccc] whitespace-pre-wrap">{entry.text}</div>}
                                    {entry.type === 'err' && <div className="text-[#f48771]">{entry.text}</div>}
                                </div>
                            ))}

                            {failedAttempts >= 3 && expectedCommand && (
                                <div className="text-[#dcdcaa] border border-[#dcdcaa]/30 bg-[#dcdcaa]/5 p-2 rounded mt-2 inline-block">
                                    Hint: Try running \`{expectedCommand}\`
                                </div>
                            )}
                        </div>
                        
                        <div className="flex items-center gap-2 text-white bg-black/30 p-2 border border-[#333] shrink-0">
                            <span className="text-[#569cd6] font-bold">$</span>
                            <input
                                type="text"
                                value={terminalInput}
                                onChange={(e) => setTerminalInput(e.target.value)}
                                onKeyDown={handleTerminalSubmit}
                                className="flex-1 bg-transparent outline-none border-none focus:ring-0"
                                placeholder={failedAttempts >= 3 ? expectedCommand : "jenkins-cli build..."}
                                autoFocus
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
