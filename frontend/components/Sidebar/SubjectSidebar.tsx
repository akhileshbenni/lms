"use client";

import { useSidebarStore } from "@/store/sidebarStore";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CourseProgressBar } from "../Progress/CourseProgressBar";

export const SubjectSidebar = () => {
  const { sections } = useSidebarStore();
  const params = useParams();
  const pathname = usePathname();
  const subjectId = Number(params.subjectId);

  return (
    <div className="w-80 border-r bg-white h-screen overflow-y-auto flex flex-col shadow-sm">
      <div className="p-6 border-b sticky top-0 bg-white z-10">
        <h2 className="text-xl font-bold text-gray-900">Course Outline</h2>
        <CourseProgressBar subjectId={subjectId} />
      </div>
      
      <div className="flex-1 py-4">
        {sections.map((section) => (
          <div key={section.id} className="mb-6">
            <h3 className="px-6 text-xs font-bold tracking-wider text-gray-500 uppercase mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.videos.map((video) => {
                const isCurrent = pathname.includes(`/video/${video.id}`);
                const Icon = video.locked ? Lock : (video.isCompleted ? CheckCircle : PlayCircle);
                
                return (
                  <li key={video.id}>
                    {video.locked ? (
                      <div className="flex items-center px-6 py-3 text-sm text-gray-400 cursor-not-allowed">
                        <Icon size={16} className="mr-3 shrink-0" />
                        <span className="truncate">{video.title}</span>
                      </div>
                    ) : (
                      <Link 
                        href={`/subjects/${subjectId}/video/${video.id}`}
                        className={cn(
                          "flex items-center px-6 py-3 text-sm transition-colors",
                          isCurrent 
                            ? "bg-blue-50 text-blue-700 font-medium border-r-4 border-blue-600" 
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        <Icon 
                          size={16} 
                          className={cn("mr-3 shrink-0", video.isCompleted ? "text-green-500" : (isCurrent ? "text-blue-600" : "text-gray-400"))} 
                        />
                        <span className="truncate">{video.title}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
