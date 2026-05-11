"use client";

import { PlayCircle, Clock, CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";

export const LiveClassesSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const classes = [
    {
      id: 1,
      name: "Python With Generative AI - 2026",
      mentor: "Sandesh",
      status: "Completed",
      progress: 87.2,
      time: "08:00 AM - 10:00 AM",
      color: "border-green-400"
    },
    {
      id: 2,
      name: "SQL - Across Database",
      mentor: "Sandesh",
      status: "Not Started",
      progress: 99.33,
      time: "10:00 AM - 12:00 AM",
      color: "border-yellow-400"
    },
    {
      id: 3,
      name: "LEARN HOW TO BUILD STARTUPS",
      mentor: "Pratik Gauri",
      status: "Upcoming",
      progress: 87.0,
      time: "05:00 PM - 07:00 PM",
      color: "border-blue-400"
    },
    {
      id: 4,
      name: "Front-End Technologies",
      mentor: "syedama",
      status: "Upcoming",
      progress: 80.85,
      time: "02:00 PM - 03:00 PM",
      color: "border-blue-400"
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
          Live Classes <span className="text-gray-400 text-sm font-normal">({classes.length})</span>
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
        {classes.map((cls) => (
          <div key={cls.id} className={`min-w-[320px] bg-white border-t-4 ${cls.color} rounded-lg shadow-sm border border-gray-200 p-5 snap-start flex flex-col`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">
                  {cls.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900 line-clamp-1" title={cls.name}>{cls.name}</h3>
                  <p className="text-xs text-gray-500">Mentor: {cls.mentor}</p>
                </div>
              </div>
              <span className={`text-[10px] px-2 py-1 rounded border font-semibold ${
                cls.status === 'Completed' ? 'text-green-600 border-green-200 bg-green-50' :
                cls.status === 'Upcoming' ? 'text-blue-600 border-blue-200 bg-blue-50' :
                'text-yellow-600 border-yellow-200 bg-yellow-50'
              }`}>
                {cls.status === 'Completed' && <CheckCircle size={10} className="inline mr-1" />}
                {cls.status}
              </span>
            </div>

            <div className="mt-4 mb-2">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span className="font-semibold">{cls.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-800 h-1.5 rounded-full" style={{ width: `${cls.progress}%` }}></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-2 pt-3 border-t text-xs text-gray-500 mb-4">
              <span>Class Time</span>
              <span className="font-medium">{cls.time}</span>
            </div>

            <div className="mt-auto flex justify-between items-center">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-gray-700 transition">
                <PlayCircle size={16} /> Join Class
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
