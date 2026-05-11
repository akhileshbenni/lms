"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export const AttendanceSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const attendances = [
    { id: 1, title: "Python With Generative AI - 2026", percent: 95.0, total: 40, present: 38, absent: 2 },
    { id: 2, title: "Front-End Technologies", percent: 92.8, total: 28, present: 26, absent: 2 },
    { id: 3, title: "SQL - Across Database", percent: 94.7, total: 19, present: 18, absent: 1 },
    { id: 4, title: "LEARN HOW TO BUILD STARTUPS", percent: 88.8, total: 9, present: 8, absent: 1 },
  ];

  const scroll = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Attendance</h2>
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
        {attendances.map((att) => (
          <div key={att.id} className="min-w-[280px] bg-white rounded-lg shadow-sm border border-gray-200 p-4 snap-start flex flex-col">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-xs text-gray-900 truncate pr-2" title={att.title}>{att.title}</h3>
              <span className="text-xs font-bold text-blue-600">{att.percent}%</span>
            </div>
            
            <div className="w-full bg-gray-200 h-1 mb-4">
              <div className="bg-black h-1" style={{ width: `${att.percent}%` }}></div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 bg-gray-50 border border-gray-100 rounded p-2 text-center">
                <p className="text-[10px] text-gray-500 mb-1">Total</p>
                <p className="font-bold text-sm">{att.total}</p>
              </div>
              <div className="flex-1 bg-blue-50 border border-blue-100 rounded p-2 text-center">
                <p className="text-[10px] text-blue-500 mb-1">Present</p>
                <p className="font-bold text-sm text-blue-600">{att.present}</p>
              </div>
              <div className="flex-1 bg-red-50 border border-red-100 rounded p-2 text-center">
                <p className="text-[10px] text-red-500 mb-1">Absent</p>
                <p className="font-bold text-sm text-red-600">{att.absent}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
