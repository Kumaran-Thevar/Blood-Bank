import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function Login({ onLogin, onBack }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate authentication
    onLogin();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 page-fade">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-[#E10600] font-bold transition-colors"
      >
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-[#E10600] italic mb-2">BloodExpress</h1>
          <p className="text-slate-500 font-medium">Welcome back! Please login to your account.</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
                <input 
                  required
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-[#E10600] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-12 outline-none focus:border-[#E10600] focus:bg-white transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <a href="#" className="text-sm font-bold text-[#E10600] hover:underline">Forgot Password?</a>
            </div>

            {/* Login Button */}
            <button 
              type="submit"
              className="w-full bg-[#E10600] text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-red-100 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-slate-100"></div>
            <span className="px-4 text-xs font-bold text-slate-400 uppercase">Or connect with</span>
            <div className="flex-1 h-px bg-slate-100"></div>
          </div>

          <p className="text-center text-slate-500 font-medium">
            Don't have an account? <a href="#" className="text-[#E10600] font-black hover:underline">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}