"use client";

import { useState } from "react";
import { BookOpen, ChevronRight, Lock } from "lucide-react";
import Link from "next/link";
import { mockCoursesData as mockCourses } from "@/data/mockCoursesData";

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState<"Inprogress" | "Completed" | "Upcoming">("Inprogress");

  const filteredCourses = mockCourses.filter(c => {
    if (activeTab === "Completed") return c.status === "Completed";
    if (activeTab === "Inprogress") return c.status === "Inprogress";
    if (activeTab === "Upcoming") return c.status === "Upcoming";
    return true;
  });

  const countInprogress = mockCourses.filter(c => c.status === "Inprogress").length;
  const countCompleted = mockCourses.filter(c => c.status === "Completed").length;
  const countUpcoming = mockCourses.filter(c => c.status === "Upcoming").length;

  return (
    <div className="w-full bg-white dark:bg-[#121212] flex-1 flex flex-col transition-colors">
      {/* Top Filter Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-800 px-6 lg:px-12 flex space-x-6">
        <button 
          onClick={() => setActiveTab("Inprogress")}
          className={`py-4 font-semibold text-sm transition-colors border-b-2 ${activeTab === "Inprogress" ? "border-yellow-400 text-black dark:text-white" : "border-transparent text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"}`}
        >
          Inprogress <span className="ml-1 px-1.5 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-500 rounded-sm text-xs">{countInprogress}</span>
        </button>
        <button 
          onClick={() => setActiveTab("Completed")}
          className={`py-4 font-semibold text-sm transition-colors border-b-2 ${activeTab === "Completed" ? "border-yellow-400 text-black dark:text-white" : "border-transparent text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"}`}
        >
          Completed <span className="ml-1 px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-500 rounded-sm text-xs">{countCompleted}</span>
        </button>
        <button 
          onClick={() => setActiveTab("Upcoming")}
          className={`py-4 font-semibold text-sm transition-colors border-b-2 ${activeTab === "Upcoming" ? "border-yellow-400 text-black dark:text-white" : "border-transparent text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"}`}
        >
          Upcoming <span className="ml-1 px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-500 rounded-sm text-xs">{countUpcoming}</span>
        </button>
      </div>

      <div className="flex-1 bg-gray-50 dark:bg-[#121212] py-6 px-6 lg:px-12">
        {/* Dropdown Filter */}
        <div className="mb-6">
          <select className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1e1e1e] px-4 py-2 rounded-md text-sm text-gray-700 dark:text-gray-300 outline-none w-48 focus:ring-2 focus:ring-yellow-400">
            <option>All</option>
            <option>Academic</option>
            <option>Self-Paced</option>
          </select>
        </div>

        {/* Course List */}
        <div className="max-w-[1400px] mx-auto space-y-6">
          {filteredCourses.map(course => (
            <div key={course.id} className={`bg-white dark:bg-[#1e1e1e] rounded-lg shadow-sm border ${course.status === 'Completed' ? 'border-gray-200 dark:border-gray-800' : 'border-yellow-400 dark:border-yellow-500/50'} flex flex-col overflow-hidden`}>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{course.title}</h3>
                    <div className="flex gap-3 mt-2">
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
                        <BookOpen size={12} /> {course.modulesCount} Modules
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-orange-500 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded">
                        <BookOpen size={12} /> {course.topicsCount} Topics
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className={`text-[10px] px-2 py-1 rounded border font-semibold flex items-center gap-1 ${
                      course.status === 'Completed' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-500 dark:border-green-900/50' : 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-500 dark:border-yellow-900/50'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${course.status === 'Completed' ? 'bg-green-600' : 'bg-yellow-500'}`}></span>
                      {course.status === 'Completed' ? 'Completed' : 'In Progress'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                      course.status === 'Completed' ? 'bg-gray-800 dark:bg-gray-700' : 'bg-blue-600 dark:bg-blue-500'
                    }`}>
                      {course.avatar}
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">Mentor Name</p>
                      <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{course.mentor}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Start Date</p>
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{course.startDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Course Type</p>
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{course.type}</p>
                  </div>
                  
                  <div className="col-span-1 md:col-span-1">
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-gray-900 dark:text-white">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-3 overflow-hidden border border-gray-300 dark:border-gray-600">
                      <div 
                        className={`h-full rounded-full ${course.progress === 100 ? 'bg-green-500' : 'bg-green-400'}`} 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-end gap-3 items-center mt-4">
                      <Link href={`/courses/${course.id}`} className="flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">
                        View Syllabus
                      </Link>
                      <Link href={`/courses/${course.id}`} className="bg-black dark:bg-white text-white dark:text-black text-xs font-medium px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-800 dark:hover:bg-gray-200">
                        {course.status === 'Completed' ? 'Restart' : 'Continue'} <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Module Expansion for Inprogress */}
              {course.status === 'Inprogress' && (
                <div className="border-t border-yellow-200 dark:border-yellow-900/50 bg-yellow-50/30 dark:bg-yellow-900/10 p-3 flex justify-center items-center cursor-pointer hover:bg-yellow-50/50 dark:hover:bg-yellow-900/20 transition">
                  <span className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                    <span className="bg-yellow-400 dark:bg-yellow-500 text-white dark:text-black w-4 h-4 rounded-full flex items-center justify-center text-[10px] leading-none">+</span>
                    Active Module
                  </span>
                </div>
              )}
            </div>
          ))}

          {filteredCourses.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No courses found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
