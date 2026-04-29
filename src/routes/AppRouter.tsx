import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HubLayout from '../components/layout/HubLayout';
import WorkspaceLayout from '../components/layout/WorkspaceLayout';

// Hub pages (loaded eagerly — small surface, hit on first load)
import Home from '../pages/platform/Home';

// Lazy-loaded route chunks — each course splits into its own chunk
const Labs = lazy(() => import('../pages/platform/Labs'));
const AudioLessons = lazy(() => import('../pages/platform/AudioLessons'));
const Community = lazy(() => import('../pages/platform/Community'));
const Account = lazy(() => import('../pages/platform/Account'));

const LinuxLanding = lazy(() => import('../pages/courses/linux/Landing'));
const ModuleMap = lazy(() => import('../pages/courses/linux/ModuleMap'));
const LessonShell = lazy(() => import('../pages/courses/linux/LessonShell'));
const Challenge = lazy(() => import('../pages/courses/linux/Challenge'));
const Quiz = lazy(() => import('../pages/courses/linux/Quiz'));
const LinuxProgress = lazy(() => import('../pages/courses/linux/Progress'));

const GitLanding = lazy(() => import('../pages/courses/git/GitLanding'));
const GitModuleMap = lazy(() => import('../pages/courses/git/GitModuleMap'));
const GitLessonShell = lazy(() => import('../pages/courses/git/GitLessonShell'));

const DockerLanding = lazy(() => import('../pages/courses/docker/DockerLanding'));
const DockerModuleMap = lazy(() => import('../pages/courses/docker/DockerModuleMap'));
const DockerLessonShell = lazy(() => import('../pages/courses/docker/DockerLessonShell'));

const KubernetesLanding = lazy(() => import('../pages/courses/kubernetes/KubernetesLanding'));
const KubernetesModuleMap = lazy(() => import('../pages/courses/kubernetes/KubernetesModuleMap'));
const KubernetesLessonShell = lazy(() => import('../pages/courses/kubernetes/KubernetesLessonShell'));

const GitHubActionsLanding = lazy(() => import('../pages/courses/github-actions/GitHubActionsLanding'));
const GitHubActionsModuleMap = lazy(() => import('../pages/courses/github-actions/GitHubActionsModuleMap'));
const GitHubActionsLessonShell = lazy(() => import('../pages/courses/github-actions/GitHubActionsLessonShell'));

const JenkinsLanding = lazy(() => import('../pages/courses/jenkins/JenkinsLanding'));
const JenkinsModuleMap = lazy(() => import('../pages/courses/jenkins/JenkinsModuleMap'));
const JenkinsLessonShell = lazy(() => import('../pages/courses/jenkins/JenkinsLessonShell'));

function RouteFallback() {
    return (
        <div className="flex-1 flex items-center justify-center text-dojo-text-secondary">
            <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-dojo-neon-emerald animate-pulse" />
                <span className="text-sm font-mono uppercase tracking-widest">Loading…</span>
            </div>
        </div>
    );
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Suspense fallback={<RouteFallback />}>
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
            </Suspense>
        </BrowserRouter>
    );
}
