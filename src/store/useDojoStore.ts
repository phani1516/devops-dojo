import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type WorkspaceMode = 'terminal' | 'editor' | 'visual' | 'simulation';

interface UserProfile {
  xp: number;
  level: number;
  streak: number;
  lastActive: string | null;
}

interface DojoState {
  // User Stats
  userProfile: UserProfile;
  addXp: (amount: number) => void;
  incrementStreak: () => void;

  // Progress Tracking
  completedModules: string[]; // array of moduleIds
  markModuleComplete: (moduleId: string) => void;
  
  // UI State
  activeWorkspaceMode: WorkspaceMode;
  setActiveWorkspaceMode: (mode: WorkspaceMode) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useDojoStore = create<DojoState>()(
  persist(
    (set) => ({
      userProfile: {
        xp: 0,
        level: 1,
        streak: 0,
        lastActive: null,
      },
      addXp: (amount) => set((state) => {
        const nextXp = state.userProfile.xp + amount;
        const nextLevel = Math.floor(nextXp / 1000) + 1; // Simple level logic
        return {
          userProfile: {
            ...state.userProfile,
            xp: nextXp,
            level: nextLevel,
          }
        };
      }),
      incrementStreak: () => set((state) => ({
        userProfile: {
          ...state.userProfile,
          streak: state.userProfile.streak + 1,
        }
      })),

      completedModules: [],
      markModuleComplete: (moduleId) => set((state) => ({
        completedModules: state.completedModules.includes(moduleId) 
          ? state.completedModules 
          : [...state.completedModules, moduleId]
      })),

      activeWorkspaceMode: 'terminal',
      setActiveWorkspaceMode: (mode) => set({ activeWorkspaceMode: mode }),
      isSidebarOpen: true,
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    }),
    {
      name: 'dojo-storage',
    }
  )
);
