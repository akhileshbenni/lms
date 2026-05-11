import { create } from "zustand";

interface Video {
  id: number;
  title: string;
  orderIndex: number;
  isCompleted: boolean;
  locked: boolean;
}

interface Section {
  id: number;
  title: string;
  orderIndex: number;
  videos: Video[];
}

interface SidebarState {
  sections: Section[];
  setSections: (sections: Section[]) => void;
  markCompleted: (videoId: number) => void;
  unlockNext: (currentVideoId: number) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  sections: [],
  setSections: (sections) => set({ sections }),
  markCompleted: (videoId) => set((state) => ({
    sections: state.sections.map(s => ({
      ...s,
      videos: s.videos.map(v => v.id === videoId ? { ...v, isCompleted: true } : v)
    }))
  })),
  unlockNext: (currentVideoId) => set((state) => {
    // Basic unlock logic: find current, find next, unlock it.
    const allVideos = state.sections.flatMap(s => s.videos);
    const currentIndex = allVideos.findIndex(v => v.id === currentVideoId);
    if (currentIndex >= 0 && currentIndex < allVideos.length - 1) {
      const nextId = allVideos[currentIndex + 1].id;
      return {
        sections: state.sections.map(s => ({
          ...s,
          videos: s.videos.map(v => v.id === nextId ? { ...v, locked: false } : v)
        }))
      };
    }
    return state;
  })
}));
