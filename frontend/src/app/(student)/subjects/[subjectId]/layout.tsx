"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { useSidebarStore } from "@/store/sidebarStore";
import { SubjectSidebar } from "@/components/Sidebar/SubjectSidebar";

export default function SubjectLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { subjectId: string };
}) {
  const { setSections } = useSidebarStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get(`/subjects/${params.subjectId}/tree`)
      .then(res => {
        setSections(res.data.sections);
        setLoading(false);
      })
      .catch(console.error);
  }, [params.subjectId, setSections]);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading course data...</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <SubjectSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
