import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import KubernetesSidebar from '../../../components/navigation/KubernetesSidebar';
import TeachingPane from '../../../components/layout/TeachingPane';
import WorkspaceFactory from '../../../components/workspace/WorkspaceFactory';
import { kubernetesCurriculum } from '../../../data/kubernetesCurriculum';
import { useDojoStore } from '../../../store/useDojoStore';
import LessonTopBar from '../../../components/navigation/LessonTopBar';

export default function KubernetesLessonShell() {
    const { moduleId, slideIndex } = useParams();
    const navigate = useNavigate();

    const mId = parseInt(moduleId || '1', 10);
    const sIdx = parseInt(slideIndex || '1', 10) - 1;

    const currentModule = kubernetesCurriculum.find(m => m.id === mId) || kubernetesCurriculum[0];
    const currentSlide = currentModule.slides[sIdx] || currentModule.slides[0];
    const isLastSlide = sIdx === currentModule.slides.length - 1;

    const { addXp, isSidebarOpen, setSidebarOpen, completeModule, unlockModule } = useDojoStore();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
    const [taskCompleted, setTaskCompleted] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        setTaskCompleted(currentSlide.type === 'intro' || currentSlide.type === 'reward');
    }, [currentSlide.id]);

    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

    const handleSuccess = useCallback(() => {
        setTaskCompleted(true);
        addXp(50);
    }, [addXp]);

    const handleNext = useCallback(() => {
        if (!isLastSlide) {
            navigate(`/orchestration/kubernetes/module/${mId}/slide/${sIdx + 2}`);
        } else {
            completeModule('kubernetes', mId);
            const currentModIndex = kubernetesCurriculum.findIndex(m => m.id === mId);
            if (currentModIndex >= 0 && currentModIndex < kubernetesCurriculum.length - 1) {
                const next = kubernetesCurriculum[currentModIndex + 1];
                unlockModule('kubernetes', next.id);
                navigate(`/orchestration/kubernetes/module/${next.id}/slide/1`);
            } else {
                navigate('/orchestration/kubernetes/map');
            }
        }
    }, [mId, sIdx, isLastSlide, navigate, completeModule, unlockModule]);

    const needsValidation = currentSlide.type === 'learn' || currentSlide.type === 'challenge';
    const expectedCmd = needsValidation ? (currentSlide as any).expectedCommand : '';
    const successMsg = needsValidation ? (currentSlide as any).successOutput : '';
    const canAdvance = needsValidation && !!expectedCmd ? taskCompleted : true;

    return (
        <div className="flex h-full w-full bg-[#0B1020] overflow-hidden relative">

            {/* Sidebar wrapper */}
            <div className={`
                absolute lg:relative z-40 h-full transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                ${isMobile ? 'w-64 border-r border-[#30363D] bg-[#161B22] shadow-2xl' : ''}
            `}>
                <KubernetesSidebar
                    activeModuleId={mId}
                    isMobile={isMobile}
                    onCloseMobile={() => setSidebarOpen(false)}
                />
            </div>

            {/* Mobile overlay */}
            {isMobile && isSidebarOpen && (
                <div
                    className="absolute inset-0 bg-black/60 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main area */}
            <div className="flex-1 flex flex-col h-full min-w-0">
                <LessonTopBar
                    moduleTitle={currentModule.title}
                    lessonTitle={`Slide ${sIdx + 1}`}
                    progressPercent={Math.round(((sIdx + 1) / currentModule.slides.length) * 100)}
                    onMenuClick={toggleSidebar}
                    isMobile={isMobile}
                    onNext={handleNext}
                    canAdvance={canAdvance}
                    mapPath="/orchestration/kubernetes/map"
                    mapLabel="Kubernetes Map"
                />

                <div className="flex-1 flex flex-col lg:flex-row min-h-0">
                    <div className="flex-1 min-h-[50vh] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-[#30363D] relative order-2 lg:order-1">
                        <WorkspaceFactory
                            key={`${mId}-${sIdx}`}
                            mode="kubernetes"
                            kubernetesProps={{
                                expectedCommand: expectedCmd,
                                successOutput: successMsg,
                                onSuccess: handleSuccess,
                            }}
                        />
                    </div>
                    <div className="w-full lg:w-[450px] xl:w-[500px] flex shrink-0 min-h-[50vh] lg:min-h-0 order-1 lg:order-2 bg-dojo-surface overflow-y-auto">
                        <TeachingPane
                            lessonData={currentSlide}
                            isSuccess={taskCompleted}
                            onNext={handleNext}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
