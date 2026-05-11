"use client";

import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import { useRef } from "react";

export const PracticeSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const practices = [
    {
      id: 1,
      title: "Advanced Algorithm...",
      level: "Intermediate Challenge",
      progress: 0,
      totalProblems: 15,
      bgHead: "bg-blue-50"
    },
    {
      id: 2,
      title: "Advanced Algorithm...",
      level: "Advanced Challenge",
      progress: 0,
      totalProblems: 25,
      bgHead: "bg-purple-50"
    },
    {
      id: 3,
      title: "Advanced Algorithm...",
      level: "Beginner Challenge",
      progress: 0,
      totalProblems: 10,
      bgHead: "bg-green-50"
    },
    {
      id: 4,
      title: "SQL Connect II - M",
      level: "Intermediate Challenge",
      progress: 0,
      totalProblems: 27,
      bgHead: "bg-blue-50"
    },
    {
      id: 5,
      title: "SQL Organizer - Su...",
      level: "Advanced Challenge",
      progress: 0,
      totalProblems: 45,
      bgHead: "bg-purple-50"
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
          Practice <span className="text-gray-400 text-sm font-normal">({practices.length})</span>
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
        {practices.map((practice) => (
          <div key={practice.id} className="min-w-[280px] bg-white rounded-lg shadow-sm border border-gray-200 snap-start flex flex-col overflow-hidden">
            <div className={`${practice.bgHead} p-4 flex justify-between items-start`}>
              <div className="flex items-start gap-2">
                <Award size={18} className="text-gray-600 mt-1" />
                <div>
                  <h3 className="font-bold text-sm text-gray-900 leading-tight">{practice.title}</h3>
                  <p className="text-[10px] text-blue-600 mt-0.5 font-medium">{practice.level}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold">{practice.progress}%</span>
                <p className="text-[10px] text-gray-500">Progress</p>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-center text-xs text-gray-500 pb-3 border-b border-gray-100 mb-3">
                <span>Total Problems</span>
                <span className="font-semibold text-gray-900">{practice.totalProblems}</span>
              </div>

              <div className="mt-auto flex justify-between items-center pt-2">
                <button className="text-xs font-medium text-gray-500 hover:text-gray-800 transition">
                  View Problems
                </button>
                <button className="bg-black text-white text-xs font-medium px-4 py-1.5 rounded-md hover:bg-gray-800 transition flex items-center gap-1">
                  Continue <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
