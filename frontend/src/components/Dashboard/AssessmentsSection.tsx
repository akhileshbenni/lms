"use client";

import { Award } from "lucide-react";

export const AssessmentsSection = () => {
  return (
    <div className="mb-10">
      <h2 className="text-lg font-bold text-gray-800 mb-4">Assessments</h2>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden max-w-sm">
        <div className="bg-green-50 p-4 border-b border-green-100 flex items-center gap-2">
          <Award size={18} className="text-green-600" />
          <h3 className="font-bold text-sm text-gray-900">Evaluation Report Assessment Python</h3>
        </div>
        
        <div className="p-4 relative">
          <div className="absolute right-4 top-4 flex items-center gap-1 text-xs font-medium text-red-500">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> End time: 13:00
          </div>
          
          <div className="space-y-1 mb-4 text-xs text-gray-600">
            <p>Start date: Apr 25 2026</p>
            <p>Start time: 20:00</p>
          </div>

          <div className="flex justify-end">
            <button className="bg-gray-500 text-white text-xs font-medium px-4 py-1.5 rounded-md cursor-not-allowed">
              Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
