import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DockerSidebar from '../../../components/navigation/DockerSidebar';
import TeachingPane from '../../../components/layout/TeachingPane';
import WorkspaceFactory from '../../../components/workspace/WorkspaceFactory';
import { dockerCurriculum } from '../../../data/dockerCurriculum';
import { Menu } from 'lucide-react';

export default function DockerLessonShell() {
    const { moduleId, slideIndex } = useParams();
    const navigate = useNavigate();
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    // Parse route params
    const mId = parseInt(moduleId || '1', 10);
    const sIdx = parseInt(slideIndex || '1', 10) - 1; 

    // Find current module and slide data
    const currentModule = dockerCurriculum.find(m => m.id === mId) || dockerCurriculum[0];
    const currentSlide = currentModule.slides[sIdx] || currentModule.slides[0];

    const isLastSlide = sIdx === currentModule.slides.length - 1;

    // Determine the workspace props. We are creating a Docker course so all workspace modes are 'docker'
    // except if we wanted to change it per slide, but for Docker, we stay in the editor view usually.
    const workspaceMode = 'docker'; 
    
    // For slides that require interaction
    const [taskCompleted, setTaskCompleted] = useState(false);

    useEffect(() => {
        // Reset task completed state when slide changes
        setTaskCompleted(currentSlide.type === 'intro' || currentSlide.type === 'reward');
    }, [currentSlide.id]);

    const handleNext = () => {
        if (!isLastSlide) {
            navigate(`/containers/docker/module/${mId}/slide/${sIdx + 2}`);
        } else {
            // Find next module in curriculum array
            const currentModIndex = dockerCurriculum.findIndex(m => m.id === mId);
            if (currentModIndex < dockerCurriculum.length - 1) {
                const nextModId = dockerCurriculum[currentModIndex + 1].id;
                navigate(`/containers/docker/module/${nextModId}/slide/1`);
            } else {
                // End of course
                navigate('/containers/docker/map');
            }
        }
    };



    // Prepare workspace props based on the current slide requirement
    // In our curriculum, learn and challenge slides have expectedCommand & successOutput
    const needsTerminalValidation = currentSlide.type === 'learn' || currentSlide.type === 'challenge';
    const expectedCmd = needsTerminalValidation ? (currentSlide as any).expectedCommand : '';
    const successMsg = needsTerminalValidation ? (currentSlide as any).successOutput : '';

    return (
        <div className="flex h-screen w-full bg-[#0B1020] text-white overflow-hidden relative">
            
            {/* Mobile Sidebar Overlay */}
            {isMobileSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setIsMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <DockerSidebar 
                activeModuleId={mId} 
                isMobile={true} 
                onCloseMobile={() => setIsMobileSidebarOpen(false)}
            />
            
            {/* Main Lesson Area */}
            <div className={`flex-1 flex flex-col h-full transition-all duration-300 ${isMobileSidebarOpen ? 'lg:ml-64' : ''}`}>
                
                {/* Mobile Header */}
                <div className="lg:hidden h-14 bg-[#161B22] border-b border-[#30363D] flex items-center px-4 shrink-0">
                    <button 
                        onClick={() => setIsMobileSidebarOpen(true)}
                        className="p-2 -ml-2 text-[#8B949E] hover:text-white"
                        aria-label="Open menu"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                    <span className="ml-2 font-semibold text-sm truncate">{currentModule.title}</span>
                </div>

                {/* Desktop Responsive Split */}
                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                    
                    {/* Left/Center: Workspace Area */}
                    <div className="flex-1 flex flex-col border-r border-[#30363D] relative bg-[#0B1020] min-h-[50vh] lg:min-h-0">
                        {/* Workspace Top Bar */}
                        <div className="h-12 bg-[#0D1117] border-b border-[#30363D] flex items-center justify-between px-4 shrink-0">
                             <div className="text-xs font-mono text-[#8B949E]">
                                {currentModule.title} <span className="opacity-50">/</span> Slide {sIdx + 1} of {currentModule.slides.length}
                             </div>
                             
                             {/* Optional Workspace controls (reset, etc) could go here */}
                             <div className="flex gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]" />
                             </div>
                        </div>

                        {/* Workspace Content */}
                        <div className="flex-1 relative overflow-hidden flex">
                            <WorkspaceFactory 
                                mode={workspaceMode}
                                dockerProps={{
                                    expectedCommand: expectedCmd,
                                    successOutput: successMsg,
                                    onSuccess: () => setTaskCompleted(true),
                                }} 
                            />
                        </div>
                    </div>

                    {/* Right: Teaching Pane */}
                    <TeachingPane 
                        lessonData={currentSlide}
                        isSuccess={taskCompleted}
                        onNext={handleNext}
                    />

                </div>
            </div>
        </div>
    );
}
