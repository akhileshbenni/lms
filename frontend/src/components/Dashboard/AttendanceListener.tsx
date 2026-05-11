"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";
import { AlertCircle, Clock } from "lucide-react";

export const AttendanceListener = () => {
  const [session, setSession] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [status, setStatus] = useState<"IDLE" | "ACTIVE" | "SUCCESS" | "FAILED">("IDLE");

  useEffect(() => {
    // SSE Connection to the backend
    const token = document.cookie.split('; ').find(row => row.startsWith('accessToken='))?.split('=')[1];
    
    // We cannot easily pass headers in native EventSource, so we pass it in query if needed, 
    // or rely on cookie if backend uses cookie. 
    // In our backend, requireAuth uses headers.authorization. 
    // To make EventSource work, we either rely on cookies (since we set refreshToken) or custom fetch.
    // Assuming backend also accepts cookie for auth, or we just pass it as query param `?token=...`
    // For simplicity here, we assume the backend handles it or we use a basic fetch-based SSE reader.
    
    let eventSource: EventSource;

    const connectSSE = () => {
      // Note: for production, passing token in URL isn't ideal, but EventSource doesn't support custom headers.
      eventSource = new EventSource(`http://localhost:5000/api/attendance/stream?token=${token}`, {
        withCredentials: true
      });

      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === "START_ATTENDANCE") {
          const expiresAt = new Date(data.session.expiresAt).getTime();
          const now = new Date().getTime();
          const diff = Math.floor((expiresAt - now) / 1000);

          if (diff > 0) {
            setSession(data.session);
            setTimeLeft(diff);
            setStatus("ACTIVE");
          }
        }
      };

      eventSource.onerror = () => {
        eventSource.close();
        // Try to reconnect after 5 seconds
        setTimeout(connectSSE, 5000);
      };
    };

    connectSSE();

    return () => {
      if (eventSource) eventSource.close();
    };
  }, []);

  // Timer logic
  useEffect(() => {
    if (status !== "ACTIVE" || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus("FAILED");
          setTimeout(() => setStatus("IDLE"), 5000); // Hide after 5 seconds
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const handleMarkPresent = async () => {
    try {
      await apiClient.post("/attendance/mark", { sessionId: session.id });
      setStatus("SUCCESS");
      setTimeout(() => setStatus("IDLE"), 3000); // Hide after 3 seconds
    } catch (error) {
      console.error("Failed to mark attendance", error);
    }
  };

  if (status === "IDLE") return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 text-center animate-in fade-in zoom-in duration-300">
        
        {status === "ACTIVE" && (
          <>
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <AlertCircle size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Live Attendance!</h2>
            <p className="text-gray-600 mb-6">Your trainer has invoked a live attendance check. Please mark yourself present immediately.</p>
            
            <div className="text-4xl font-black text-red-600 flex justify-center items-center gap-2 mb-8">
              <Clock size={36} /> {timeLeft}s
            </div>

            <button 
              onClick={handleMarkPresent}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-lg text-xl transition-transform active:scale-95 shadow-lg shadow-green-200"
            >
              MARK PRESENT
            </button>
          </>
        )}

        {status === "SUCCESS" && (
          <>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Success!</h2>
            <p className="text-gray-600">Your attendance has been recorded successfully.</p>
          </>
        )}

        {status === "FAILED" && (
          <>
            <div className="w-16 h-16 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Time Expired</h2>
            <p className="text-gray-600">You missed the attendance window. You have been marked absent.</p>
          </>
        )}

      </div>
    </div>
  );
};
