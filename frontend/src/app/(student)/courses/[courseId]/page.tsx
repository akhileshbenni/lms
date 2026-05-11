"use client";

import { useState } from "react";
import { mockCoursesData } from "@/data/mockCoursesData";
import { BookOpen, ChevronRight, Folder, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function CourseDetailsPage({ params }: { params: { courseId: string } }) {
  const course = mockCoursesData.find(c => c.id === parseInt(params.courseId));
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  if (!course) {
    notFound();
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId) 
        : [...prev, moduleId]
    );
  };

  // Get the first topic of the first module to start the course
  const firstModuleId = course.modules[0]?.id;
  const firstTopicId = course.modules[0]?.topics[0]?.id;
  const continueLink = firstModuleId && firstTopicId 
    ? `/courses/${course.id}/learn/${firstModuleId}/${firstTopicId}` 
    : "#";

  return (
    <div className="w-full bg-gray-50 dark:bg-[#121212] flex-1 min-h-screen pb-12 transition-colors">
      {/* Header Section */}
      <div className="bg-white dark:bg-[#1e1e1e] px-6 lg:px-12 py-8 border-b dark:border-gray-800 transition-colors">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{course.title}</h1>
              <div className="flex gap-3">
                <span className="flex items-center gap-1 text-[12px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2.5 py-1 rounded-md">
                  <BookOpen size={14} /> {course.modulesCount} Modules
                </span>
                <span className="flex items-center gap-1 text-[12px] font-semibold text-orange-500 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2.5 py-1 rounded-md">
                  <BookOpen size={14} /> {course.topicsCount} Topics
                </span>
              </div>
            </div>
            <span className={`text-xs px-3 py-1.5 rounded border font-semibold flex items-center gap-2 ${
              course.status === 'Completed' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-500 dark:border-green-900/50' : 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-500 dark:border-yellow-900/50'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${course.status === 'Completed' ? 'bg-green-600' : 'bg-yellow-500'}`}></span>
              {course.status === 'Completed' ? 'Completed' : 'In Progress'}
            </span>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-5xl">
            {course.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm ${
                course.status === 'Completed' ? 'bg-gray-800 dark:bg-gray-700' : 'bg-blue-600 dark:bg-blue-500'
              }`}>
                {course.avatar}
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Mentor Name</p>
                <p className="font-semibold text-gray-800 dark:text-gray-200">{course.mentor}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Start Date</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{course.startDate}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Course Type</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{course.type}</p>
            </div>
            
            <div className="col-span-1 md:col-span-1">
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span></span>
                <span className="text-gray-900 dark:text-white">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden border border-gray-300 dark:border-gray-600">
                <div 
                  className={`h-full rounded-full ${course.progress === 100 ? 'bg-green-500' : 'bg-[#00c885]'}`} 
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Link 
              href={continueLink}
              className="bg-black dark:bg-white text-white dark:text-black text-sm font-semibold px-6 py-2.5 rounded flex items-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md"
            >
              {course.status === 'Completed' ? 'Review' : 'Continue'} <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Syllabus Section */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-10">
        <h2 className="text-center text-lg font-bold text-gray-800 dark:text-gray-200 mb-6">Syllabus</h2>
        
        <div className="space-y-3 max-w-4xl mx-auto">
          {course.modules.map((module) => {
            const isExpanded = expandedModules.includes(module.id);
            return (
              <div key={module.id} className="bg-white dark:bg-[#1e1e1e] rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden transition-all duration-200">
                <button 
                  onClick={() => toggleModule(module.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Folder className="text-yellow-400 fill-yellow-100" size={24} strokeWidth={1.5} />
                    <span className="font-bold text-gray-800 dark:text-gray-200">{module.title}</span>
                  </div>
                  <div className="text-gray-400 dark:text-gray-500">
                    {isExpanded ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                
                {isExpanded && (
                  <div className="border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#1a1a1a]">
                    {module.topics.map((topic, index) => (
                      <Link 
                        href={`/courses/${course.id}/learn/${module.id}/${topic.id}`}
                        key={topic.id}
                        className={`block px-12 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm transition-colors ${
                          index !== module.topics.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className={`${topic.isCompleted ? 'text-gray-500 dark:text-gray-500' : 'text-gray-800 dark:text-gray-300 font-medium'}`}>
                            {topic.title}
                          </span>
                          {topic.isCompleted && (
                            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">
                              COMPLETED
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}
                    {module.topics.length === 0 && (
                      <div className="px-12 py-4 text-sm text-gray-500 italic">No topics available yet.</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
