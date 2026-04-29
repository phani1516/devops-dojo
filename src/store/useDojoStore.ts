import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type WorkspaceMode = 'terminal' | 'editor' | 'visual' | 'simulation';

export type CourseId =
    | 'linux'
    | 'git'
    | 'docker'
    | 'kubernetes'
    | 'github-actions'
    | 'jenkins';

interface UserProfile {
    xp: number;
    level: number;
    streak: number;
    lastActive: string | null;
}

interface CourseProgress {
    unlockedModules: number[];
    completedModules: number[];
}

const defaultCourseProgress: CourseProgress = {
    unlockedModules: [1], // Module 1 is always unlocked as the starting point
    completedModules: [],
};

interface DojoState {
    // User Stats
    userProfile: UserProfile;
    addXp: (amount: number) => void;
    incrementStreak: () => void;

    // Per-course module progress (keyed by CourseId)
    courseProgress: Record<CourseId, CourseProgress>;
    completeModule: (courseId: CourseId, moduleId: number) => void;
    unlockModule: (courseId: CourseId, moduleId: number) => void;
    isModuleUnlocked: (courseId: CourseId, moduleId: number) => boolean;
    isModuleCompleted: (courseId: CourseId, moduleId: number) => boolean;
    getCourseProgress: (courseId: CourseId) => CourseProgress;
    resetCourse: (courseId: CourseId) => void;

    // UI State
    activeWorkspaceMode: WorkspaceMode;
    setActiveWorkspaceMode: (mode: WorkspaceMode) => void;
    isSidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const initialCourseProgress: Record<CourseId, CourseProgress> = {
    linux: { ...defaultCourseProgress },
    git: { ...defaultCourseProgress },
    docker: { ...defaultCourseProgress },
    kubernetes: { ...defaultCourseProgress },
    'github-actions': { ...defaultCourseProgress },
    jenkins: { ...defaultCourseProgress },
};

export const useDojoStore = create<DojoState>()(
    persist(
        (set, get) => ({
            userProfile: {
                xp: 0,
                level: 1,
                streak: 0,
                lastActive: null,
            },
            addXp: (amount) =>
                set((state) => {
                    const nextXp = state.userProfile.xp + amount;
                    const nextLevel = Math.floor(nextXp / 1000) + 1;
                    return {
                        userProfile: {
                            ...state.userProfile,
                            xp: nextXp,
                            level: nextLevel,
                        },
                    };
                }),
            incrementStreak: () =>
                set((state) => ({
                    userProfile: {
                        ...state.userProfile,
                        streak: state.userProfile.streak + 1,
                    },
                })),

            courseProgress: initialCourseProgress,

            completeModule: (courseId, moduleId) =>
                set((state) => {
                    const current =
                        state.courseProgress[courseId] ?? defaultCourseProgress;
                    if (current.completedModules.includes(moduleId)) return state;
                    return {
                        courseProgress: {
                            ...state.courseProgress,
                            [courseId]: {
                                ...current,
                                completedModules: [
                                    ...current.completedModules,
                                    moduleId,
                                ],
                            },
                        },
                    };
                }),

            unlockModule: (courseId, moduleId) =>
                set((state) => {
                    const current =
                        state.courseProgress[courseId] ?? defaultCourseProgress;
                    if (current.unlockedModules.includes(moduleId)) return state;
                    return {
                        courseProgress: {
                            ...state.courseProgress,
                            [courseId]: {
                                ...current,
                                unlockedModules: [
                                    ...current.unlockedModules,
                                    moduleId,
                                ],
                            },
                        },
                    };
                }),

            isModuleUnlocked: (courseId, moduleId) => {
                const progress =
                    get().courseProgress[courseId] ?? defaultCourseProgress;
                return progress.unlockedModules.includes(moduleId);
            },

            isModuleCompleted: (courseId, moduleId) => {
                const progress =
                    get().courseProgress[courseId] ?? defaultCourseProgress;
                return progress.completedModules.includes(moduleId);
            },

            getCourseProgress: (courseId) =>
                get().courseProgress[courseId] ?? defaultCourseProgress,

            resetCourse: (courseId) =>
                set((state) => ({
                    courseProgress: {
                        ...state.courseProgress,
                        [courseId]: { ...defaultCourseProgress },
                    },
                })),

            activeWorkspaceMode: 'terminal',
            setActiveWorkspaceMode: (mode) => set({ activeWorkspaceMode: mode }),
            isSidebarOpen: false,
            setSidebarOpen: (open) => set({ isSidebarOpen: open }),
        }),
        {
            name: 'dojo-storage',
            // Migrate old persisted state that lacks courseProgress
            merge: (persisted: any, current) => ({
                ...current,
                ...persisted,
                courseProgress: {
                    ...initialCourseProgress,
                    ...(persisted?.courseProgress ?? {}),
                },
            }),
        }
    )
);
