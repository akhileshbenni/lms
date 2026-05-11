"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, LogIn, Layers } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { login } = useAuthStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await apiClient.post("/auth/login", { email, password });
      login(data.accessToken, data.user);
      
      if (data.user.role === "TRAINER") {
        router.push("/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex w-1/2 bg-purple-900 p-12 items-center justify-center m-4 rounded-[1.5rem] relative overflow-hidden">
        <div className="relative w-full max-w-lg aspect-square">
          <Image 
            src="/purple_illustration.png" 
            alt="NodeStack Illustration" 
            fill 
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col relative p-8">
        {/* Logo */}
        <div className="absolute top-8 right-8 flex items-center gap-2 font-bold text-2xl tracking-tight">
          <Layers className="text-purple-600" size={28} />
          <span className="text-black">NodeStack</span>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back, Stackers!</h2>
            <p className="text-sm text-gray-500 mb-8">Let's build and make your dreams come true!</p>

            {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                  placeholder="your-email@gmail.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 transition-colors text-sm placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    placeholder="Please enter your password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-600 transition-colors text-sm placeholder:text-gray-400 pr-12"
                  />
                  <button 
                    type="button" 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex justify-start">
                <Link href="#" className="text-[13px] text-purple-600 hover:underline font-medium">
                  Forgot your password?
                </Link>
              </div>

              <button 
                type="submit" 
                className="w-full bg-purple-700 text-white rounded-lg py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-purple-800 transition-colors mt-2"
              >
                <LogIn size={16} />
                Log In
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
