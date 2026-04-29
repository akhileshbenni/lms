"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StudentDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [enrollments, setEnrollments] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }
    if (user?.role === "TRAINER") {
      router.push("/trainer-dashboard"); // Redirect trainers
      return;
    }

    apiClient.get("/subjects/assigned")
      .then(res => setEnrollments(res.data))
      .catch(console.error);
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated) return null;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">My Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrollments.map((enr: any) => (
          <div key={enr.id} className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">{enr.subject.title}</h2>
            <p className="text-sm text-gray-500 mb-4">{enr.subject.description}</p>
            <p className="text-xs text-gray-400 mb-6">Assigned by {enr.assignedBy?.name || "Admin"}</p>
            <Link 
              href={`/subjects/${enr.subjectId}`}
              className="block text-center bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Continue Learning
            </Link>
          </div>
        ))}
        {enrollments.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-12">
            No courses assigned yet.
          </div>
        )}
      </div>
    </div>
  );
}
