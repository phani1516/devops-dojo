import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SlimTopBar from '../../components/shell/SlimTopBar';
import ContextSidebar from '../../components/shell/ContextSidebar';
import TerminalPane from '../../components/shell/TerminalPane';
import TeachingPane from '../../components/shell/TeachingPane';
import { linuxCurriculum } from '../../data/linuxCurriculum';

export default function LessonShell() {
    const { moduleId, slideIndex } = useParams();
    const navigate = useNavigate();
    
    const mId = moduleId ? parseInt(moduleId, 10) : 1;
    const sId = slideIndex ? parseInt(slideIndex, 10) : 1;
    
    const moduleData = linuxCurriculum.find(m => m.id === mId) || linuxCurriculum[0];
    const activeSlide = moduleData.slides.find(s => s.id === sId) || moduleData.slides[0];
    
    // === Progression State ===
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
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

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    // Called by TerminalPane when the user types the correct command
    const handleTerminalSuccess = useCallback(() => {
        setIsSuccess(true);
    }, []);

    // Smart navigation: handles slide-to-slide AND module-to-module transitions
    const handleNext = useCallback(() => {
        const isLastSlide = sId >= moduleData.slides.length;
        
        if (isLastSlide) {
            // Find the next module in the curriculum
            const nextModule = linuxCurriculum.find(m => m.id === mId + 1);
            if (nextModule) {
                navigate(`/cli/linux/module/${nextModule.id}/slide/1`);
            } else {
                // No more modules — go back to the map (curriculum complete!)
                navigate('/cli/linux/map');
            }
        } else {
            navigate(`/cli/linux/module/${mId}/slide/${sId + 1}`);
        }
    }, [mId, sId, moduleData.slides.length, navigate]);

    // Slides with expectedCommand require terminal success before advancing
    const slideRequiresCommand = (activeSlide.type === 'learn' || activeSlide.type === 'challenge') && !!activeSlide.expectedCommand;
    const canAdvance = slideRequiresCommand ? isSuccess : true;

    return (
        <div className="flex h-full w-full bg-dojo-bg-primary overflow-hidden relative">
            
            {/* Desktop Sidebar */}
            <div className={`
                absolute lg:relative z-40 h-full transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                ${isMobile ? 'w-64 border-r border-dojo-divider bg-dojo-bg-secondary shadow-2xl' : ''}
            `}>
                <ContextSidebar 
                    activeModuleId={mId} 
                    onCloseMobile={() => setIsSidebarOpen(false)}
                    isMobile={isMobile}
                />
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobile && isSidebarOpen && (
                <div 
                    className="absolute inset-0 bg-black/60 z-30"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Main Learning Arena */}
            <div className="flex-1 flex flex-col h-full min-w-0">
                <SlimTopBar 
                    moduleTitle={moduleData.title}
                    lessonTitle={`Slide ${sId}`}
                    progressPercent={Math.round((sId / moduleData.slides.length) * 100)}
                    onMenuClick={toggleSidebar}
                    isMobile={isMobile}
                    onNext={handleNext}
                    canAdvance={canAdvance}
                />
                
                {/* Split-Screen responsive layout: col on mobile, row on desktop */}
                <div className="flex-1 flex flex-col lg:flex-row min-h-0">
                    
                    {/* Left: Terminal — key resets internal state when slide changes */}
                    <div className="flex-1 min-h-[50vh] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-dojo-divider relative order-2 lg:order-1">
                        <TerminalPane
                            key={`${mId}-${sId}`}
                            expectedCommand={activeSlide.expectedCommand || "test"} 
                            successOutput={activeSlide.successOutput || "Success"}
                            onSuccess={handleTerminalSuccess}
                        />
                    </div>
                    
                    {/* Right: Teaching Material */}
                    <div className="w-full lg:w-[450px] xl:w-[500px] flex shrink-0 min-h-[50vh] lg:min-h-0 order-1 lg:order-2 bg-dojo-surface overflow-y-auto">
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
