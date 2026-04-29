import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LessonTopBar from '../../../components/navigation/LessonTopBar';
import GitSidebar from '../../../components/navigation/GitSidebar';
import TeachingPane from '../../../components/layout/TeachingPane';
import WorkspaceFactory from '../../../components/workspace/WorkspaceFactory';
import { gitCurriculum } from '../../../data/gitCurriculum';
import { useDojoStore } from '../../../store/useDojoStore';

export default function GitLessonShell() {
    const { moduleId, slideIndex } = useParams();
    const navigate = useNavigate();
    
    const mId = moduleId ? parseInt(moduleId, 10) : 1;
    const sId = slideIndex ? parseInt(slideIndex, 10) : 1;
    
    const moduleData = gitCurriculum.find(m => m.id === mId) || gitCurriculum[0];
    const activeSlide = moduleData.slides.find(s => s.id === sId) || moduleData.slides[0];
    
    // === Global State ===
    const { addXp, isSidebarOpen, setSidebarOpen, completeModule, unlockModule } = useDojoStore();

    // === Progression State ===
    const [isSuccess, setIsSuccess] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    // Reset success state whenever the slide or module changes
    useEffect(() => {
        setIsSuccess(false);
    }, [mId, sId]);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

    // Called by TerminalPane when the user types the correct command
    const handleTerminalSuccess = useCallback(() => {
        if (!isSuccess) {
            setIsSuccess(true);
            addXp(50); // Reward 50 XP for completing a task
        }
    }, [isSuccess, addXp]);

    // Smart navigation: handles slide-to-slide AND module-to-module transitions
    const handleNext = useCallback(() => {
        const isLastSlide = sId >= moduleData.slides.length;

        if (isLastSlide) {
            completeModule('git', mId);
            const currentIdx = gitCurriculum.findIndex(m => m.id === mId);
            const nextModule = currentIdx >= 0 ? gitCurriculum[currentIdx + 1] : null;
            if (nextModule) {
                unlockModule('git', nextModule.id);
                navigate(`/foundations/git/module/${nextModule.id}/slide/1`);
            } else {
                navigate('/foundations/git/map');
            }
        } else {
            navigate(`/foundations/git/module/${mId}/slide/${sId + 1}`);
        }
    }, [mId, sId, moduleData.slides.length, navigate, completeModule, unlockModule]);

    // Slides with expectedCommand require terminal success before advancing
    const slideRequiresCommand = (activeSlide.type === 'learn' || activeSlide.type === 'challenge') && !!activeSlide.expectedCommand;
    const canAdvance = slideRequiresCommand ? isSuccess : true;

    return (
        <div className="flex h-full w-full bg-[#0D1117] overflow-hidden relative font-sans">
            
            {/* Desktop Sidebar */}
            <div className={`
                absolute lg:relative z-40 h-full transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                ${isMobile ? 'w-64 border-r border-[#30363D] bg-[#161B22] shadow-2xl' : ''}
            `}>
                <GitSidebar
                    activeModuleId={mId}
                    isMobile={isMobile}
                    onCloseMobile={() => setSidebarOpen(false)}
                />
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobile && isSidebarOpen && (
                <div 
                    className="absolute inset-0 bg-black/60 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Learning Arena */}
            <div className="flex-1 flex flex-col h-full min-w-0">
                <LessonTopBar
                    moduleTitle={moduleData.title}
                    lessonTitle={`Slide ${sId}`}
                    progressPercent={Math.round((sId / moduleData.slides.length) * 100)}
                    onMenuClick={toggleSidebar}
                    isMobile={isMobile}
                    onNext={handleNext}
                    canAdvance={canAdvance}
                    mapPath="/foundations/git/map"
                    mapLabel="Git Map"
                />
                
                {/* Split-Screen responsive layout: col on mobile, row on desktop */}
                <div className="flex-1 flex flex-col lg:flex-row min-h-0">
                    
                    {/* Left: Git Adaptive Workspace */}
                    <div className="flex-1 min-h-[50vh] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-[#30363D] relative order-2 lg:order-1">
                        <WorkspaceFactory 
                            key={`${mId}-${sId}`}
                            mode="git-terminal"
                            gitProps={{
                                expectedCommand: activeSlide.expectedCommand || "test",
                                successOutput: activeSlide.successOutput || "Success",
                                onSuccess: handleTerminalSuccess
                            }}
                        />
                    </div>
                    
                    {/* Right: Teaching Material */}
                    <div className="w-full lg:w-[450px] xl:w-[500px] flex shrink-0 min-h-[50vh] lg:min-h-0 order-1 lg:order-2 bg-[#0D1117] overflow-y-auto border-l border-[#30363D]">
                        <TeachingPane 
                            lessonData={activeSlide} 
                            isSuccess={isSuccess} 
                            onNext={handleNext} 
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}
