"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LiveClassesSection } from "@/components/Dashboard/LiveClassesSection";
import { SelfPacedSection } from "@/components/Dashboard/SelfPacedSection";
import { PracticeSection } from "@/components/Dashboard/PracticeSection";
import { AttendanceSection } from "@/components/Dashboard/AttendanceSection";
import { AssessmentsSection } from "@/components/Dashboard/AssessmentsSection";

export default function StudentDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }
    if (user?.role === "TRAINER") {
      router.push("/trainer-dashboard"); // Redirect trainers
      return;
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="w-full bg-gray-50 flex-1 py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-2">
        <LiveClassesSection />
        <SelfPacedSection />
        <PracticeSection />
        <AttendanceSection />
        <AssessmentsSection />
      </div>
    </div>
  );
}
