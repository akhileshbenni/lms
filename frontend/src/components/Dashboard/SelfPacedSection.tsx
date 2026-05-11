"use client";

import { BookOpen, ChevronRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";

export const SelfPacedSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const courses = [
    {
      id: 1,
      name: "Aptitude and Reasoning",
      mentor: "KodNest",
      progress: 44.4,
      type: "Self-Paced",
      color: "border-purple-400"
    }
  ];

  const scroll = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          Self-Paced Courses <span className="text-gray-400 text-sm font-normal">({courses.length})</span>
        </h2>
        <div className="flex gap-2">
          <button onClick={() => scroll(-300)} className="p-1 border rounded hover:bg-gray-100">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => scroll(300)} className="p-1 border rounded hover:bg-gray-100">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {courses.map((course) => (
          <div key={course.id} className={`min-w-[320px] bg-white border-t-4 ${course.color} rounded-lg shadow-sm border border-gray-200 p-5 snap-start flex flex-col`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">
                  {course.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900 line-clamp-1" title={course.name}>{course.name}</h3>
                  <p className="text-xs text-gray-500">Mentor: {course.mentor}</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-1 rounded border font-semibold text-purple-600 border-purple-200 bg-purple-50">
                Self-Paced
              </span>
            </div>

            <div className="mt-4 mb-2">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span className="font-semibold">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-800 h-1.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-2 pt-3 border-t text-xs text-gray-500 mb-6">
              <span>Course Type</span>
              <span className="font-medium">{course.type}</span>
            </div>

            <div className="mt-auto flex justify-between items-center">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-800 transition">
                <BookOpen size={16} /> View Syllabus
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-800 transition">
                <ChevronRight size={16} /> Continue
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
