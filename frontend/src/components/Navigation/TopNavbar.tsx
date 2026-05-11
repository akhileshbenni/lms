"use client";

import Link from "next/link";
import { 
  Layers, Mail, Settings, Phone,
  User, Code, MessageSquare, FileText, Video, Calendar, BookOpen, LogOut, Sun, Moon 
} from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

export const TopNavbar = () => {
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: "Home", href: "/dashboard" },
    { name: "Courses", href: "/courses" },
    { name: "Practice", href: "/practice" },
    { name: "Placements", href: "/placements" },
    { name: "Community", href: "/community" },
  ];

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-gray-800 px-6 h-16 flex items-center justify-between sticky top-0 z-50 transition-colors">
      {/* Logo */}
      <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
        <Layers className="text-purple-600 dark:text-purple-400" size={24} />
        <span className="text-black dark:text-white">NodeStack</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors border-b-2 py-5",
                isActive
                  ? "border-yellow-400 text-black dark:text-white"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
              )}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/* Action Icons */}
      <div className="flex items-center space-x-4">
        <a href="https://feedback.akhileshbenni.in/" target="_blank" rel="noopener noreferrer" className="block text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 p-2 border border-blue-200 dark:border-blue-900/50 rounded-md">
          <Mail size={18} />
        </a>
        
        {/* Settings Dropdown */}
        <div className="relative" ref={settingsRef}>
          <button 
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="text-white bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 p-2 rounded-md transition-colors"
          >
            <Settings size={18} />
          </button>
          
          {isSettingsOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 shadow-lg rounded-md flex flex-col py-2 z-50">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Preferences
              </div>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left"
              >
                <div className="flex items-center gap-3">
                  {mounted && theme === 'dark' ? (
                    <Sun size={16} className="text-yellow-400" />
                  ) : (
                    <Moon size={16} className="text-gray-700 dark:text-gray-300" />
                  )}
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Dark Mode</span>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${mounted && theme === 'dark' ? 'bg-purple-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${mounted && theme === 'dark' ? 'translate-x-4' : 'translate-x-0'}`}></div>
                </div>
              </button>
            </div>
          )}
        </div>

        <button className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-2 border dark:border-gray-700 rounded-md">
          <Phone size={18} />
        </button>
        
        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button 
            className="flex items-center justify-center w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700 hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600 transition-all"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-12 w-60 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 shadow-lg rounded-md flex flex-col py-1 z-50">
              {/* Profile Header */}
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-12 h-12 rounded-full object-cover" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">akhilesh</span>
                  <span className="text-[10px] font-bold text-orange-500 dark:text-orange-400 mt-0.5">KOD-VTU-INTERN-BATCH7</span>
                  <span className="text-xs font-semibold text-blue-500 dark:text-blue-400">Online</span>
                </div>
              </div>

              {/* Menu Items */}
              <div className="flex flex-col mt-1">
                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <User size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">My Account</span>
                </button>
                
                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <Code size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Compiler</span>
                </button>

                <a 
                  href="https://feedback.akhileshbenni.in/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left"
                >
                  <MessageSquare size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">User Feedback</span>
                </a>

                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <FileText size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Resume Builder</span>
                </button>

                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <Video size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Mock Interview</span>
                </button>

                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <Calendar size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Apply for Leave</span>
                </button>

                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <BookOpen size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Session diaries</span>
                </button>

                <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 transition-colors w-full text-left">
                  <Settings size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Admin Portal</span>
                </Link>

                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-full text-left mt-1">
                  <LogOut size={16} className="text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
