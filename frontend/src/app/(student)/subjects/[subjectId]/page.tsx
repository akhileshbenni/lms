"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSidebarStore } from "@/store/sidebarStore";

export default function SubjectRootPage({ params }: { params: { subjectId: string } }) {
  const router = useRouter();
  const { sections } = useSidebarStore();

  useEffect(() => {
    if (sections.length > 0) {
      // Find the first unlocked, uncompleted video, or default to the very first video
      const allVideos = sections.flatMap(s => s.videos);
      const targetVideo = allVideos.find(v => !v.locked && !v.isCompleted) || allVideos[0];
      
      if (targetVideo) {
        router.replace(`/subjects/${params.subjectId}/video/${targetVideo.id}`);
      }
    }
  }, [sections, params.subjectId, router]);

  return <div className="flex items-center justify-center h-full">Redirecting to your lesson...</div>;
}
