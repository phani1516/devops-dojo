import React from 'react';
import TerminalWorkspace, { TerminalWorkspaceProps } from './TerminalWorkspace';
import GitWorkspace, { GitWorkspaceProps } from './GitWorkspace';
import DockerWorkspace, { DockerWorkspaceProps } from './DockerWorkspace';
import KubernetesWorkspace from './KubernetesWorkspace';
import JenkinsWorkspace from './JenkinsWorkspace';

export type WorkspaceMode = 'terminal' | 'editor' | 'visual' | 'simulation' | 'git-terminal' | 'docker' | 'kubernetes' | 'jenkins';

interface WorkspaceFactoryProps {
  mode: WorkspaceMode;
  terminalProps?: TerminalWorkspaceProps;
  // Future mode props
  editorContent?: string;
  simulationType?: string;
  gitProps?: GitWorkspaceProps;
  dockerProps?: DockerWorkspaceProps;
  kubernetesProps?: any;
  jenkinsProps?: any;
}

/**
 * WorkspaceFactory dynamically switches the center arena based on the course/lesson type.
 * It's built to wrap existing components while providing placeholders for next-gen modes.
 */
const WorkspaceFactory: React.FC<WorkspaceFactoryProps> = ({ 
  mode, 
  terminalProps, 
  gitProps,
  dockerProps,
  kubernetesProps,
  jenkinsProps,
}) => {
  switch (mode) {
    case 'terminal':
      return terminalProps ? <TerminalWorkspace {...terminalProps} /> : null;

    case 'git-terminal':
      return gitProps ? <GitWorkspace {...gitProps} /> : null;
      
    case 'docker':
      return dockerProps ? <DockerWorkspace {...dockerProps} /> : null;

    case 'kubernetes':
      return kubernetesProps ? <KubernetesWorkspace {...kubernetesProps} /> : <KubernetesWorkspace />;

    case 'jenkins':
      return jenkinsProps ? <JenkinsWorkspace {...jenkinsProps} /> : <JenkinsWorkspace />;
    
    case 'editor':
      return (
        <div className="flex-1 flex flex-col items-center justify-center bg-[#0F1724] border border-dojo-border-soft rounded-xl m-4 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-10 bg-[#161F2E] flex items-center px-4 border-b border-white/5">
             <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-[#FF6B6B]/40" />
                <div className="w-3 h-3 rounded-full bg-[#F5B942]/40" />
                <div className="w-3 h-3 rounded-full bg-[#22E67A]/40" />
             </div>
             <span className="ml-6 text-xs text-dojo-text-secondary font-mono">Dockerfile — VS Code Preview</span>
          </div>
          <p className="text-dojo-neon-cyan font-mono animate-pulse">Editor Mode: VS Code-inspired workspace coming soon</p>
          <div className="mt-4 text-xs text-dojo-text-secondary/60 max-w-md text-center italic">
             This workspace will support multi-tab editing, file trees, and build loops for Docker and Terraform paths.
          </div>
        </div>
      );

    case 'visual':
      return (
        <div className="flex-1 flex flex-col items-center justify-center bg-dojo-bg-secondary border border-dojo-border-soft rounded-xl m-4 overflow-hidden">
          <p className="text-dojo-neon-emerald font-mono animate-pulse">Visual mode: Cluster Orchestration view coming soon</p>
        </div>
      );

    case 'simulation':
      return (
        <div className="flex-1 flex flex-col items-center justify-center bg-dojo-bg-secondary border border-dojo-border-soft rounded-xl m-4 overflow-hidden">
          <p className="text-white font-mono animate-pulse">Simulation mode: Product-fidelity UI (Jenkins/GitHub) coming soon</p>
        </div>
      );

    default:
      return (
        <div className="flex-1 flex items-center justify-center text-dojo-error">
          Unknown Workspace Mode: {mode}
        </div>
      );
  }
};

export default WorkspaceFactory;
