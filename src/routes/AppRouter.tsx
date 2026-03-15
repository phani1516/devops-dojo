import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HubLayout from '../components/layout/HubLayout';
import WorkspaceLayout from '../components/layout/WorkspaceLayout';
import Home from '../pages/platform/Home';
import LinuxLanding from '../pages/courses/linux/Landing';
import ModuleMap from '../pages/courses/linux/ModuleMap';
import LessonShell from '../pages/courses/linux/LessonShell';
import Challenge from '../pages/courses/linux/Challenge';
import Quiz from '../pages/courses/linux/Quiz';
import LinuxProgress from '../pages/courses/linux/Progress';

import GitLanding from '../pages/courses/git/GitLanding';
import GitModuleMap from '../pages/courses/git/GitModuleMap';
import GitLessonShell from '../pages/courses/git/GitLessonShell';

import DockerLanding from '../pages/courses/docker/DockerLanding';
import DockerModuleMap from '../pages/courses/docker/DockerModuleMap';
import DockerLessonShell from '../pages/courses/docker/DockerLessonShell';
import KubernetesModuleMap from '../pages/courses/kubernetes/KubernetesModuleMap';
import KubernetesLessonShell from '../pages/courses/kubernetes/KubernetesLessonShell';
import KubernetesLanding from '../pages/courses/kubernetes/KubernetesLanding';

import GitHubActionsLanding from '../pages/courses/github-actions/GitHubActionsLanding';
import GitHubActionsModuleMap from '../pages/courses/github-actions/GitHubActionsModuleMap';
import GitHubActionsLessonShell from '../pages/courses/github-actions/GitHubActionsLessonShell';

import JenkinsLanding from '../pages/courses/jenkins/JenkinsLanding';
import JenkinsModuleMap from '../pages/courses/jenkins/JenkinsModuleMap';
import JenkinsLessonShell from '../pages/courses/jenkins/JenkinsLessonShell';

// Global Pages
import Labs from '../pages/platform/Labs';
import AudioLessons from '../pages/platform/AudioLessons';
import Community from '../pages/platform/Community';
import Account from '../pages/platform/Account';

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Hub Pages: Discovery, Dashboard, Community */}
                <Route element={<HubLayout />}>
                    <Route index element={<Home />} />
                    <Route path="labs" element={<Labs />} />
                    <Route path="audio" element={<AudioLessons />} />
                    <Route path="community" element={<Community />} />
                    <Route path="account" element={<Account />} />
                    <Route path="*" element={<div className="p-12 text-center text-dojo-error">404 - Module Not Valid</div>} />
                </Route>

                {/* Workspace Pages: Immersive DevOps Simulations */}
                <Route element={<WorkspaceLayout />}>
                    {/* Foundations */}
                    <Route path="foundations/linux" element={<LinuxLanding />} />
                    <Route path="foundations/linux/map" element={<ModuleMap />} />
                    <Route path="foundations/linux/module/:moduleId/slide/:slideIndex" element={<LessonShell />} />
                    <Route path="foundations/linux/challenge/:id" element={<Challenge />} />
                    <Route path="foundations/linux/quiz/:id" element={<Quiz />} />
                    <Route path="foundations/linux/progress" element={<LinuxProgress />} />
                    <Route path="foundations/git" element={<GitLanding />} />
                    <Route path="foundations/git/map" element={<GitModuleMap />} />
                    <Route path="foundations/git/module/:moduleId/slide/:slideIndex" element={<GitLessonShell />} />
                    
                    {/* Containers */}
                    <Route path="containers/docker" element={<DockerLanding />} />
                    <Route path="containers/docker/map" element={<DockerModuleMap />} />
                    <Route path="containers/docker/module/:moduleId/slide/:slideIndex" element={<DockerLessonShell />} />
                    
                    {/* Infrastructure */}
                    <Route path="infrastructure/terraform" element={<div className="p-12 text-center text-dojo-neon-cyan">Terraform Lab Coming Soon</div>} />
                    
                    <Route path="orchestration/kubernetes" element={<KubernetesLanding />} />
                    <Route path="orchestration/kubernetes/map" element={<KubernetesModuleMap />} />
                    <Route path="orchestration/kubernetes/module/:moduleId/slide/:slideIndex" element={<KubernetesLessonShell />} />
                    <Route path="orchestration/helm" element={<div className="p-12 text-center text-white">Helm Charts Coming Soon</div>} />
                    
                    {/* CI/CD */}
                    <Route path="cicd/github-actions" element={<GitHubActionsLanding />} />
                    <Route path="cicd/github-actions/map" element={<GitHubActionsModuleMap />} />
                    <Route path="cicd/github-actions/module/:moduleId/slide/:slideIndex" element={<GitHubActionsLessonShell />} />
                    
                    <Route path="cicd/jenkins" element={<JenkinsLanding />} />
                    <Route path="cicd/jenkins/map" element={<JenkinsModuleMap />} />
                    <Route path="cicd/jenkins/module/:moduleId/slide/:slideIndex" element={<JenkinsLessonShell />} />
                    
                    <Route path="cicd/azure-devops" element={<div className="p-12 text-center text-dojo-neon-cyan">Azure DevOps Pipelines Coming Soon</div>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
