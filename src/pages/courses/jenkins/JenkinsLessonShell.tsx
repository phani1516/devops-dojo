import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DojoSwitcher from '../../../components/navigation/DojoSwitcher';
import JenkinsSidebar from '../../../components/navigation/JenkinsSidebar';
import TeachingPane from '../../../components/layout/TeachingPane';
import WorkspaceFactory from '../../../components/workspace/WorkspaceFactory';
import { jenkinsCurriculum } from '../../../data/jenkinsCurriculum';
import { useDojoStore } from '../../../store/useDojoStore';
import { Menu } from 'lucide-react';

export default function JenkinsLessonShell() {
    const { moduleId, slideId } = useParams();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const progress = useDojoStore((s) => s.courseProgress.jenkins);
    const completeModule = useDojoStore((s) => s.completeModule);
    const unlockModule = useDojoStore((s) => s.unlockModule);

    const mId = moduleId ? parseInt(moduleId) : 1;
    const sId = slideId ? parseInt(slideId) : 1;

    const currentModule = jenkinsCurriculum.find(m => m.id === mId) || jenkinsCurriculum[0];
    const sIdx = Math.min(Math.max(0, sId - 1), currentModule.slides.length - 1);
    const currentSlide = currentModule.slides[sIdx];

    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        setIsSuccess(false);
    }, [mId, sId]);

    const handleNext = () => {
        if (sIdx < currentModule.slides.length - 1) {
            navigate(`/cicd/jenkins/module/${mId}/slide/${sId + 1}`);
        } else {
            completeModule('jenkins', mId);
            const currentModuleIndex = jenkinsCurriculum.findIndex(m => m.id === mId);
            if (currentModuleIndex >= 0 && currentModuleIndex < jenkinsCurriculum.length - 1) {
                const next = jenkinsCurriculum[currentModuleIndex + 1];
                unlockModule('jenkins', next.id);
                navigate(`/cicd/jenkins/module/${next.id}/slide/1`);
            } else {
                navigate('/cicd/jenkins/map');
            }
        }
    };

    return (
        <div className="flex h-screen w-full bg-[#111827] overflow-hidden font-sans">
            
            <JenkinsSidebar 
                isOpen={sidebarOpen} 
                onClose={() => setSidebarOpen(false)} 
                modules={jenkinsCurriculum}
                completedModules={progress.completedModules}
                unlockedModules={progress.unlockedModules}
            />

            <div className="flex-1 flex flex-col relative min-w-0 h-full">
                
                <div className="h-14 bg-[#1e272e] border-b border-[#2d3436] flex items-center justify-between px-4 shrink-0 shadow-sm z-20">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setSidebarOpen(true)}
                            className="md:hidden p-2 -ml-2 text-[#b2bec3] hover:text-white transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <DojoSwitcher />
                    </div>
                </div>

                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden absolute inset-0 top-14">
                    
                    <div className="flex-1 flex flex-col min-w-0 bg-black relative">
                        <WorkspaceFactory 
                            mode="jenkins"
                            jenkinsProps={{
                                expectedCommand: currentSlide.expectedCommand,
                                successOutput: currentSlide.successOutput,
                                onSuccess: () => setIsSuccess(true)
                            }}
                        />
                    </div>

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
            
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
