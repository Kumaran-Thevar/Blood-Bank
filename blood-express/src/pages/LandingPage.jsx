import React from 'react';
import { MapPin, Heart, Phone, Mail } from 'lucide-react';

export default function LandingPage({ onLogin }) {
  const bloodBanks = [
    { name: "City General Hospital Blood Bank", dist: "1.2 km", status: "Available", color: "text-green-500" },
    { name: "Red Cross Blood Center", dist: "2.5 km", status: "Available", color: "text-green-500" },
    { name: "Community Health Blood Bank", dist: "3.8 km", status: "Limited Stock", color: "text-amber-500" },
    { name: "St. Mary's Hospital Blood Bank", dist: "4.2 km", status: "Available", color: "text-green-500" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-12 py-6 border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="text-2xl font-bold text-[#E10600] italic">BloodExpress</div>
        <div className="flex items-center gap-8 text-slate-600 font-medium">
          <a href="#" className="hover:text-brand-red transition-colors">Home</a>
          <a href="#" className="hover:text-brand-red transition-colors">Request Blood</a>
          <a href="#" className="hover:text-brand-red transition-colors">Track Order</a>
          <button 
            onClick={onLogin}
            className="bg-[#E10600] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-red-700 hover:shadow-lg transition-all active:scale-95"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-red-50/50 px-12 py-24 flex justify-between items-center">
        <div className="max-w-2xl">
          <h1 className="text-6xl font-black text-slate-900 leading-tight mb-6">
            Emergency Blood <br />
            Delivered in <span className="text-[#E10600]">15 Minutes</span>
          </h1>
          <p className="text-slate-500 text-xl mb-10 leading-relaxed">
            Connect with verified blood banks instantly. Fast, reliable, and available 24/7 for life-saving emergencies.
          </p>
          <div className="flex gap-4">
            <button onClick={onLogin} className="bg-[#E10600] text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-red-200 hover:scale-105 transition-transform">Request Blood</button>
            <button className="border-2 border-[#E10600] text-[#E10600] px-10 py-4 rounded-2xl font-bold hover:bg-red-50 transition-colors">Find Blood Bank</button>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-center bg-white p-16 rounded-[40px] shadow-2xl border border-slate-100">
          <div className="bg-[#E10600] w-32 h-32 rounded-full flex items-center justify-center animate-pulse mb-6">
            <Heart size={64} fill="white" className="text-white" />
          </div>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Life-Saving Service</p>
        </div>
      </header>

      {/* Nearby List */}
      <section className="px-12 py-24 bg-white">
        <h2 className="text-4xl font-black text-slate-900 mb-12">Nearby Blood Banks</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-slate-50 rounded-[32px] border-2 border-dashed border-slate-200 h-[500px] flex flex-col items-center justify-center">
            <MapPin size={48} className="text-slate-300 mb-4" />
            <p className="text-slate-400 font-bold">Interactive Map View</p>
          </div>
          <div className="space-y-4">
            {bloodBanks.map((bank, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:border-red-200 transition-all group cursor-pointer">
                <div>
                  <h4 className="font-bold text-slate-800 text-lg group-hover:text-[#E10600] transition-colors">{bank.name}</h4>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-slate-400 text-sm flex items-center gap-1"><MapPin size={14}/> {bank.dist}</span>
                    <span className={`${bank.color} font-bold text-sm`}>● {bank.status}</span>
                  </div>
                </div>
                <button onClick={onLogin} className="bg-slate-100 text-slate-700 px-6 py-2 rounded-xl font-bold group-hover:bg-[#E10600] group-hover:text-white transition-all">Request</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-white px-12 py-20">
        <div className="flex justify-between border-b border-slate-800 pb-16">
          <div>
            <h4 className="text-3xl font-bold italic mb-6">BloodExpress</h4>
            <p className="text-slate-400 max-w-xs">Available anytime, anywhere for life-saving emergencies.</p>
          </div>
          <div className="flex gap-20">
            <div className="space-y-4">
              <h5 className="font-bold">Contact</h5>
              <p className="text-slate-400 flex items-center gap-2"><Phone size={16}/> 1-800-BLOOD</p>
              <p className="text-slate-400 flex items-center gap-2"><Mail size={16}/> support@be.com</p>
            </div>
          </div>
        </div>
        <p className="text-center text-slate-500 mt-10">© 2026 BloodExpress</p>
      </footer>
    </div>
  );
}