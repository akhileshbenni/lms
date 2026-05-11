"use client";

import { useState } from "react";
import { BookOpen, Code, FileText, CheckCircle, Clock } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Courses");

  // Form states
  const [courseTitle, setCourseTitle] = useState("");
  const [courseDesc, setCourseDesc] = useState("");

  const [practiceTitle, setPracticeTitle] = useState("");
  const [practiceDesc, setPracticeDesc] = useState("");
  const [practiceLevel, setPracticeLevel] = useState("Beginner");

  const [assessmentTitle, setAssessmentTitle] = useState("");
  const [assessmentDesc, setAssessmentDesc] = useState("");
  const [assessmentDuration, setAssessmentDuration] = useState("60");

  const [attendanceSubjectId, setAttendanceSubjectId] = useState("1"); // Default to 1
  const [attendanceTimer, setAttendanceTimer] = useState("60");

  const [message, setMessage] = useState("");

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/admin/courses", { title: courseTitle, description: courseDesc });
      setMessage("Course created successfully!");
      setCourseTitle(""); setCourseDesc("");
    } catch (error: any) {
      setMessage("Error: " + error.response?.data?.message);
    }
  };

  const handleCreatePractice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/admin/practice-sets", { title: practiceTitle, description: practiceDesc, level: practiceLevel });
      setMessage("Practice Set created successfully!");
      setPracticeTitle(""); setPracticeDesc("");
    } catch (error: any) {
      setMessage("Error: " + error.response?.data?.message);
    }
  };

  const handleCreateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/admin/assessments", { title: assessmentTitle, description: assessmentDesc, durationMin: assessmentDuration });
      setMessage("Assessment created successfully!");
      setAssessmentTitle(""); setAssessmentDesc("");
    } catch (error: any) {
      setMessage("Error: " + error.response?.data?.message);
    }
  };

  const handleInvokeAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post("/attendance/invoke", { subjectId: attendanceSubjectId, durationSeconds: attendanceTimer });
      setMessage(`Attendance invoked for ${attendanceTimer} seconds!`);
    } catch (error: any) {
      setMessage("Error: " + error.response?.data?.message);
    }
  };

  const tabs = [
    { name: "Courses", icon: BookOpen },
    { name: "Practice", icon: Code },
    { name: "Assessments", icon: FileText },
    { name: "Attendance", icon: Clock },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px] flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Admin Control Panel</h2>
        </div>
        <div className="flex-1 py-4">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.name}
                onClick={() => { setActiveTab(tab.name); setMessage(""); }}
                className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.name ? "bg-purple-100 text-purple-700 border-r-4 border-purple-600" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon size={18} />
                {tab.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage {activeTab}</h1>

        {message && (
          <div className="mb-6 p-4 bg-blue-50 text-blue-700 rounded-md border border-blue-200 flex items-center gap-2">
            <CheckCircle size={18} /> {message}
          </div>
        )}

        {/* COURSES TAB */}
        {activeTab === "Courses" && (
          <form onSubmit={handleCreateCourse} className="max-w-xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course Title</label>
              <input required value={courseTitle} onChange={e => setCourseTitle(e.target.value)} type="text" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. Master Web Development" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required value={courseDesc} onChange={e => setCourseDesc(e.target.value)} rows={4} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Describe the course..."></textarea>
            </div>
            <button type="submit" className="bg-purple-600 text-white font-medium px-6 py-2.5 rounded-md hover:bg-purple-700 transition">Create Course</button>
          </form>
        )}

        {/* PRACTICE TAB */}
        {activeTab === "Practice" && (
          <form onSubmit={handleCreatePractice} className="max-w-xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Practice Set Title</label>
              <input required value={practiceTitle} onChange={e => setPracticeTitle(e.target.value)} type="text" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. Arrays and Strings" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
              <select value={practiceLevel} onChange={e => setPracticeLevel(e.target.value)} className="w-full border border-gray-300 rounded-md p-2.5 outline-none">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required value={practiceDesc} onChange={e => setPracticeDesc(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Describe the practice set..."></textarea>
            </div>
            <button type="submit" className="bg-purple-600 text-white font-medium px-6 py-2.5 rounded-md hover:bg-purple-700 transition">Create Practice Set</button>
          </form>
        )}

        {/* ASSESSMENTS TAB */}
        {activeTab === "Assessments" && (
          <form onSubmit={handleCreateAssessment} className="max-w-xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assessment Title</label>
              <input required value={assessmentTitle} onChange={e => setAssessmentTitle(e.target.value)} type="text" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="e.g. Midterm Evaluation" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Minutes)</label>
              <input required value={assessmentDuration} onChange={e => setAssessmentDuration(e.target.value)} type="number" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required value={assessmentDesc} onChange={e => setAssessmentDesc(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none"></textarea>
            </div>
            <button type="submit" className="bg-purple-600 text-white font-medium px-6 py-2.5 rounded-md hover:bg-purple-700 transition">Create Assessment</button>
          </form>
        )}

        {/* ATTENDANCE TAB */}
        {activeTab === "Attendance" && (
          <form onSubmit={handleInvokeAttendance} className="max-w-xl space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md mb-6">
              <p className="text-yellow-800 text-sm font-medium">When you click 'Invoke Attendance', a pop-up will immediately appear on all active students' screens. They must mark themselves present before the timer runs out, otherwise they will be marked absent.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course ID (Subject ID)</label>
              <input required value={attendanceSubjectId} onChange={e => setAttendanceSubjectId(e.target.value)} type="number" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timer Duration (Seconds)</label>
              <input required value={attendanceTimer} onChange={e => setAttendanceTimer(e.target.value)} type="number" className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
            
            <button type="submit" className="bg-red-600 text-white font-bold px-8 py-3 rounded-md hover:bg-red-700 transition shadow-lg flex items-center gap-2">
              <Clock size={20} /> Invoke Live Attendance
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
