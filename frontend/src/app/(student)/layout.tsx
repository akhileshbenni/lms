"use client";

import { TopNavbar } from "@/components/Navigation/TopNavbar";
import { AttendanceListener } from "@/components/Dashboard/AttendanceListener";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <AttendanceListener />
    </div>
  );
}
