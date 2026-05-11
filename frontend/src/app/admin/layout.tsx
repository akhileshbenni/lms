import { TopNavbar } from "@/components/Navigation/TopNavbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNavbar />
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-6 lg:p-10">
        {children}
      </main>
    </div>
  );
}
