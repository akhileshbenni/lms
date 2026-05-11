"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { VideoPlayer } from "@/components/Video/VideoPlayer";
import { Lock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/common/Button";

export default function VideoPage({ params }: { params: { subjectId: string, videoId: string } }) {
  const [meta, setMeta] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get(`/videos/${params.videoId}`)
      .then(res => {
        setMeta(res.data);
        setLoading(false);
      })
      .catch(console.error);
  }, [params.videoId]);

  if (loading) return <div className="p-8">Loading video...</div>;

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{meta.title}</h1>
        <p className="text-gray-500">{meta.sectionTitle}</p>
      </div>

      {meta.locked ? (
        <div className="aspect-video w-full rounded-xl bg-gray-100 border-2 border-dashed flex flex-col items-center justify-center text-gray-500">
          <Lock size={48} className="mb-4 text-gray-400" />
          <h3 className="text-xl font-medium text-gray-700 mb-2">Video Locked</h3>
          <p>{meta.unlockReason}</p>
        </div>
      ) : (
        <VideoPlayer 
          videoId={meta.id} 
          youtubeUrl={meta.youtubeUrl} 
          nextVideoId={meta.nextVideoId} 
        />
      )}

      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-xl font-semibold mb-4">About this lesson</h3>
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
          {meta.description || "No description provided."}
        </p>
      </div>
      
      <div className="mt-8 flex justify-between">
        {meta.previousVideoId ? (
          <Link href={`/subjects/${params.subjectId}/video/${meta.previousVideoId}`}>
            <Button variant="outline">Previous Lesson</Button>
          </Link>
        ) : <div/>}
        
        {meta.nextVideoId ? (
          <Link href={`/subjects/${params.subjectId}/video/${meta.nextVideoId}`}>
            <Button>Next Lesson</Button>
          </Link>
        ) : <div/>}
      </div>
    </div>
  );
}
