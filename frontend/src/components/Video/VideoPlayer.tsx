"use client";

import { useEffect, useState } from "react";
import YouTube from "react-youtube";
import { useVideoStore } from "@/store/videoStore";
import { useSidebarStore } from "@/store/sidebarStore";
import { apiClient } from "@/lib/apiClient";
import { useRouter } from "next/navigation";

interface VideoPlayerProps {
  videoId: number;
  youtubeUrl: string;
  nextVideoId: number | null;
}

// Function to extract youtube id from url
const extractVideoId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : url; // fallback to assuming it's already an ID
};

export const VideoPlayer = ({ videoId, youtubeUrl, nextVideoId }: VideoPlayerProps) => {
  const { isPlaying, setPlaying, setDuration } = useVideoStore();
  const { markCompleted, unlockNext } = useSidebarStore();
  const [startPos, setStartPos] = useState(0);
  const router = useRouter();
  
  const ytid = extractVideoId(youtubeUrl);

  useEffect(() => {
    apiClient.get(`/progress/videos/${videoId}`)
      .then(res => {
        if (res.data?.lastPositionSeconds && !res.data?.isCompleted) {
          setStartPos(res.data.lastPositionSeconds);
        }
      })
      .catch(console.error);
  }, [videoId]);

  const onReady = (event: any) => {
    setDuration(event.target.getDuration());
  };

  const onStateChange = (event: any) => {
    if (event.data === YouTube.PlayerState.PLAYING) {
      setPlaying(true);
      // Start polling for progress
      const interval = setInterval(async () => {
        const currentTime = await event.target.getCurrentTime();
        apiClient.post(`/progress/videos/${videoId}`, {
          lastPositionSeconds: Math.floor(currentTime),
          isCompleted: false
        }).catch(console.error);
      }, 10000); // update every 10s
      
      return () => clearInterval(interval);
    } else {
      setPlaying(false);
    }
  };

  const onEnd = async (event: any) => {
    try {
      const duration = await event.target.getDuration();
      await apiClient.post(`/progress/videos/${videoId}`, {
        lastPositionSeconds: Math.floor(duration),
        isCompleted: true
      });
      
      markCompleted(videoId);
      unlockNext(videoId);

      if (nextVideoId) {
        router.push(`./${nextVideoId}`);
      } else {
        alert("Course Completed! 🎉");
      }
    } catch (e) {
      console.error("Failed to mark complete", e);
    }
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      start: startPos
    },
  };

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg">
      <YouTube
        videoId={ytid}
        opts={opts}
        onReady={onReady}
        onStateChange={onStateChange}
        onEnd={onEnd}
        className="w-full h-full"
      />
    </div>
  );
};
