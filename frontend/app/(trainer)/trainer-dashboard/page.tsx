"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";

export default function TrainerDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [subjects, setSubjects] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }
    if (user?.role !== "TRAINER" && user?.role !== "ADMIN") {
      router.push("/dashboard"); // Redirect students
      return;
    }

    apiClient.get("/subjects")
      .then(res => setSubjects(res.data))
      .catch(console.error);
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== "TRAINER") return null;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Trainer Dashboard</h1>
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Available Subjects</h2>
        <div className="space-y-4">
          {subjects.map(sub => (
            <div key={sub.id} className="flex justify-between items-center border-b pb-4 last:border-0">
              <div>
                <h3 className="font-medium">{sub.title}</h3>
                <p className="text-sm text-gray-500">{sub._count?.sections || 0} sections, {sub._count?.enrollments || 0} students enrolled</p>
              </div>
              <Button variant="outline" onClick={() => alert("Assignment modal would open here")}>
                Assign to Student
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
