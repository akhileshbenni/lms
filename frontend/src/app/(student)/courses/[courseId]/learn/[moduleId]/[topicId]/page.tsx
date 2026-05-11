"use client";

import { mockCoursesData } from "@/data/mockCoursesData";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { useState } from "react";

export default function LearnPage({ 
  params 
}: { 
  params: { courseId: string, moduleId: string, topicId: string } 
}) {
  const router = useRouter();
  const course = mockCoursesData.find(c => c.id === parseInt(params.courseId));
  
  if (!course) notFound();

  const moduleIndex = course.modules.findIndex(m => m.id === params.moduleId);
  if (moduleIndex === -1) notFound();
  
  const currentModule = course.modules[moduleIndex];
  
  const topicIndex = currentModule.topics.findIndex(t => t.id === params.topicId);
  if (topicIndex === -1) notFound();
  
  const currentTopic = currentModule.topics[topicIndex];

  // We are mutating local mock data for demonstration purposes.
  const [isCompleted, setIsCompleted] = useState(currentTopic.isCompleted);

  // Find next topic
  let nextTopic = null;
  let nextModule = null;

  if (topicIndex + 1 < currentModule.topics.length) {
    nextTopic = currentModule.topics[topicIndex + 1];
    nextModule = currentModule;
  } else if (moduleIndex + 1 < course.modules.length) {
    nextModule = course.modules[moduleIndex + 1];
    if (nextModule.topics.length > 0) {
      nextTopic = nextModule.topics[0];
    }
  }

  const handleMarkComplete = () => {
    setIsCompleted(true);
    currentTopic.isCompleted = true; // Mutating mock data directly
  };

  const handleNext = () => {
    if (nextTopic && nextModule) {
      router.push(`/courses/${course.id}/learn/${nextModule.id}/${nextTopic.id}`);
    } else {
      router.push(`/courses/${course.id}`);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-[#121212] min-h-screen flex flex-col transition-colors">
      {/* Top Nav */}
      <div className="bg-white dark:bg-[#1e1e1e] border-b dark:border-gray-800 px-6 py-4 flex items-center justify-between transition-colors">
        <div className="flex items-center gap-4">
          <Link href={`/courses/${course.id}`} className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
            <ChevronLeft size={24} />
          </Link>
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{course.title}</p>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">{currentModule.title}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {!isCompleted ? (
            <button 
              onClick={handleMarkComplete}
              className="bg-green-600 dark:bg-green-500 text-white dark:text-black text-sm font-semibold px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700 dark:hover:bg-green-400 transition"
            >
              <CheckCircle size={16} /> Mark as Complete
            </button>
          ) : (
            <span className="text-sm font-bold text-green-600 dark:text-green-400 flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-md border border-green-200 dark:border-green-900/50">
              <CheckCircle size={16} /> Completed
            </span>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 max-w-4xl mx-auto w-full p-8">
        <div className="bg-white dark:bg-[#1e1e1e] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-10 min-h-[500px] flex flex-col transition-colors">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 pb-4 border-b dark:border-gray-800">
            {currentTopic.title}
          </h2>
          
          {currentTopic.type === 'video' && currentTopic.videoUrl && (
            <div className="w-full aspect-video mb-8 rounded-lg overflow-hidden bg-black flex items-center justify-center">
              <video 
                controls 
                className="w-full h-full"
                src={currentTopic.videoUrl}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {currentTopic.type === 'video' && currentTopic.embedUrl && (
            <div className="w-full aspect-video mb-8 rounded-lg overflow-hidden bg-black flex items-center justify-center">
              <iframe 
                className="w-full h-full"
                src={currentTopic.embedUrl}
                title="Video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          )}

          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed text-lg flex-1 whitespace-pre-wrap">
            {currentTopic.content}
          </div>
          
          <div className="mt-12 pt-6 border-t dark:border-gray-800 flex justify-end">
            <button 
              onClick={handleNext}
              className="bg-black dark:bg-white text-white dark:text-black text-sm font-bold px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition"
            >
              {nextTopic ? 'Next Topic' : 'Finish Course'} <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
