import React from 'react';
import { EyeIcon } from 'lucide-react'; // Basic lucide icon for the password toggle

const LoginPage = () => {
  return (
    <div className="flex min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-indigo-500/30">
      
      {/* Left Side: Branding & Features */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6366F1] p-16 flex-col justify-center relative overflow-hidden">
        {/* Subtle background glow effect */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">✨</span>
            </div>
            <span className="text-xl font-bold tracking-tight">RAG Document Modifier</span>
          </div>

          <h1 className="text-6xl font-extrabold leading-[1.1] mb-12 max-w-md">
            Modify documents with precision AI
          </h1>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="mt-1 w-5 h-5 flex items-center justify-center bg-white/20 rounded text-[10px]">📄</div>
              <div>
                <h3 className="font-bold text-lg">Context-Aware Editing</h3>
                <p className="text-white/80 text-sm">AI understands your entire document for consistent changes</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-5 h-5 flex items-center justify-center bg-white/20 rounded text-[10px]">✨</div>
              <div>
                <h3 className="font-bold text-lg">Multiple AI Models</h3>
                <p className="text-white/80 text-sm">Choose between GPT-4o, Claude 3.5, and more</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-5 h-5 flex items-center justify-center bg-white/20 rounded text-[10px]">🕒</div>
              <div>
                <h3 className="font-bold text-lg">Complete History</h3>
                <p className="text-white/80 text-sm">Track and revert any modification with full audit trail</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 sm:px-16 py-12">
        <div className="w-full max-w-[420px]">
          {/* Mobile/Small Screen Logo */}
          <div className="flex items-center gap-2 mb-10">
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">✨</span>
             </div>
             <span className="font-bold text-lg">RAG Document Modifier</span>
          </div>

          <h2 className="text-3xl font-bold mb-2 text-gray-100">Welcome back</h2>
          <p className="text-gray-500 mb-8 text-sm font-medium">Continue to your workspace</p>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-[#121214] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition"
              />
            </div>

            <div className="space-y-2 relative">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-400">Password</label>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  className="w-full bg-[#121214] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition"
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  <EyeIcon size={18} />
                </button>
              </div>
              <div className="flex justify-end">
                <button type="button" className="text-xs font-semibold text-indigo-500 hover:text-indigo-400">Forgot password?</button>
              </div>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-500/20">
              Continue with Email
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#0A0A0B] px-4 text-gray-600 font-semibold tracking-widest">or continue with</span>
            </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-transparent border border-white/10 rounded-xl py-3 text-sm font-semibold hover:bg-white/5 transition">
              <span className="text-lg">G</span> Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-transparent border border-white/10 rounded-xl py-3 text-sm font-semibold hover:bg-white/5 transition">
              <span className="text-lg"></span> GitHub
            </button>
          </div>

          <p className="text-center mt-10 text-sm text-gray-500">
            Don't have an account? <button className="text-indigo-500 font-bold hover:underline">Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;