import { Outlet } from 'react-router-dom';
import DojoSwitcher from '../navigation/DojoSwitcher';

export default function WorkspaceLayout() {
    return (
        <div className="flex flex-col h-screen bg-dojo-bg-primary text-dojo-text-primary font-sans overflow-hidden relative selection:bg-dojo-neon-emerald/30 selection:text-white">
            
            {/* Ambient Background for Workspaces - kept slightly darker for code readability */}
            <div className="absolute top-0 right-[15%] w-[30vw] h-[30vw] min-w-[400px] bg-dojo-neon-emerald/5 rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] min-w-[400px] bg-dojo-neon-cyan/5 rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />

            {/* Universal Escape Hatch for Immersive Workspaces */}
            <DojoSwitcher />

            {/* Main Content Area - Workspaces own 100% of the viewport (minus the switcher) */}
            <main className="flex-1 overflow-hidden relative z-10 flex flex-col">
                <Outlet />
            </main>
        </div>
    );
}
