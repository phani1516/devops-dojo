import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GlobalLayout from './components/layout/GlobalLayout';
import Home from './pages/Home';
import LinuxLanding from './pages/linux/Landing';
import ModuleMap from './pages/linux/ModuleMap';
import LessonShell from './pages/linux/LessonShell';
import Challenge from './pages/linux/Challenge';
import Quiz from './pages/linux/Quiz';
import LinuxProgress from './pages/linux/Progress';

// Global Pages
import Labs from './pages/Labs';
import AudioLessons from './pages/AudioLessons';
import Community from './pages/Community';
import Account from './pages/Account';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Global Wrapper handles navigation and aesthetic backgrounds */}
                <Route path="/" element={<GlobalLayout />}>
                    
                    {/* Dashboard Home */}
                    <Route index element={<Home />} />
                    
                    {/* Phase 2: The Learning Shell */}
                    <Route path="cli/linux" element={<LinuxLanding />} />
                    <Route path="cli/linux/map" element={<ModuleMap />} />
                    <Route path="cli/linux/module/:moduleId/slide/:slideIndex" element={<LessonShell />} />
                    
                    {/* Phase 3: Advanced Checkpoints */}
                    <Route path="cli/linux/challenge/:id" element={<Challenge />} />
                    <Route path="cli/linux/quiz/:id" element={<Quiz />} />
                    <Route path="cli/linux/progress" element={<LinuxProgress />} />
                    
                    <Route path="cli/git" element={<div className="p-12 text-center text-dojo-neon-cyan">Git Learning Shell Coming Soon</div>} />
                    <Route path="cicd/jenkins" element={<div className="p-12 text-center text-white">Jenkins Builder Coming Soon</div>} />
                    
                    {/* Global Pages */}
                    <Route path="labs" element={<Labs />} />
                    <Route path="audio" element={<AudioLessons />} />
                    <Route path="community" element={<Community />} />
                    <Route path="account" element={<Account />} />
                    
                    {/* Fallback */}
                    <Route path="*" element={<div className="p-12 text-center text-dojo-error">404 - Module Not Valid</div>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}