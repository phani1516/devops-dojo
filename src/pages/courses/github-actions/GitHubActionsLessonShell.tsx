import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import GitHubActionsSidebar from '../../../components/navigation/GitHubActionsSidebar';
import GitHubActionsWorkspace from '../../../components/workspace/GitHubActionsWorkspace';
import TeachingPane from '../../../components/layout/TeachingPane';
import { githubActionsCurriculum } from '../../../data/githubActionsCurriculum';

// Mock Progress Hook
const useProgress = () => {
    const [progress, setProgress] = useState({
        completedModules: [] as number[],
        unlockedModules: [1],
    });

    const completeModule = (moduleId: number) => {
        setProgress(prev => ({
            completedModules: [...new Set([...prev.completedModules, moduleId])],
            unlockedModules: [...new Set([...prev.unlockedModules, moduleId, moduleId + 1])]
        }));
    };

    return { progress, completeModule };
};

export default function GitHubActionsLessonShell() {
    const { moduleId, slideId } = useParams();
    const navigate = useNavigate();
    const { progress, completeModule } = useProgress();
    
    const mId = moduleId ? parseInt(moduleId) : 1;
    const sIdx = slideId ? parseInt(slideId) - 1 : 0;

    const currentModule = githubActionsCurriculum.find(m => m.id === mId) || githubActionsCurriculum[0];
    const currentSlide = currentModule.slides[sIdx] || currentModule.slides[0];

    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        setIsSuccess(false);
    }, [mId, sIdx]);

    const handleSuccess = () => {
        setIsSuccess(true);
    };

    const handleNext = () => {
        if (sIdx < currentModule.slides.length - 1) {
            navigate(`/cicd/github-actions/module/${mId}/slide/${sIdx + 2}`);
        } else {
            completeModule(mId);
            const currentModIndex = githubActionsCurriculum.findIndex(m => m.id === mId);
            if (currentModIndex < githubActionsCurriculum.length - 1) {
                const nextModId = githubActionsCurriculum[currentModIndex + 1].id;
                navigate(`/cicd/github-actions/module/${nextModId}/slide/1`);
            } else {
                navigate('/cicd/github-actions/map');
            }
        }
    };

    // Prepare workspace props based on the current slide requirement
    const workspaceProps = {
        expectedCommand: currentSlide.expectedCommand,
        successOutput: currentSlide.successOutput,
        onSuccess: handleSuccess,
    };

    return (
        <div className="flex h-screen w-full bg-[#0D1117] overflow-hidden text-[#C9D1D9]">
            
            {/* Sidebar Overlay for Mobile */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Collapsible Sidebar */}
            <GitHubActionsSidebar 
                isOpen={isSidebarOpen} 
                onClose={() => setSidebarOpen(false)} 
                modules={githubActionsCurriculum}
                completedModules={progress.completedModules}
                unlockedModules={progress.unlockedModules}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-full"> 
                {/* Horizontal Split: Workspace (Top) & Teaching Pane (Bottom) on Mobile. Side-by-Side on Desktop */}
                <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden">
                    
                    {/* Interactive Workspace Area - 60% Width on Desktop */}
                    <div className="flex-[3] md:flex-[6] h-full flex flex-col overflow-hidden border-b md:border-b-0 md:border-r border-[#30363D]">
                        <GitHubActionsWorkspace {...workspaceProps} />
                    </div>

                    {/* V3 Teaching Pane - 40% Width on Desktop */}
                    <div className="flex-[2] md:flex-[4] h-full overflow-hidden bg-[#161B22]">
                        <TeachingPane 
                            lessonData={{
                                title: currentSlide.title || currentModule.title,
                                content: currentSlide.explanation || ''
                            } as any}
                            onNext={handleNext}
                            isSuccess={isSuccess}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
