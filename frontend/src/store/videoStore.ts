import { create } from "zustand";

interface VideoState {
  currentVideoId: number | null;
  subjectId: number | null;
  duration: number;
  isPlaying: boolean;
  setVideoInfo: (videoId: number, subjectId: number) => void;
  setPlaying: (playing: boolean) => void;
  setDuration: (duration: number) => void;
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideoId: null,
  subjectId: null,
  duration: 0,
  isPlaying: false,
  setVideoInfo: (currentVideoId, subjectId) => set({ currentVideoId, subjectId }),
  setPlaying: (isPlaying) => set({ isPlaying }),
  setDuration: (duration) => set({ duration }),
}));
