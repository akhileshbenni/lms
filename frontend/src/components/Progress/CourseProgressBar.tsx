"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";

export const CourseProgressBar = ({ subjectId }: { subjectId: number }) => {
  const [progress, setProgress] = useState({ totalVideos: 0, completedVideos: 0, percentComplete: 0 });

  useEffect(() => {
    apiClient.get(`/progress/subjects/${subjectId}`)
      .then(res => setProgress(res.data))
      .catch(console.error);
  }, [subjectId]);

  if (progress.totalVideos === 0) return null;

  return (
    <div className="w-full mt-4">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{progress.percentComplete}% Complete</span>
        <span>{progress.completedVideos} / {progress.totalVideos} Lessons</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-green-500 h-2 rounded-full transition-all duration-500" 
          style={{ width: `${progress.percentComplete}%` }}
        />
      </div>
    </div>
  );
};
