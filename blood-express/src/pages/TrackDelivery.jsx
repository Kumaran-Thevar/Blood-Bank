import React, { useState, useEffect } from 'react';
import { Bike, Phone, MapPin, CheckCircle2, Clock } from 'lucide-react';

export default function TrackDelivery({ requests }) {
  const latestRequest = requests[0]; // Get newest request

  if (!latestRequest) return (
    <div className="flex flex-col items-center justify-center p-20 text-slate-400 border-2 border-dashed rounded-[40px]">
      <MapPin size={48} className="mb-4 opacity-20" />
      <p className="font-black text-xl">No Active Deliveries</p>
      <p className="text-sm">Submit a blood request to see live tracking.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 page-fade">
      <div className="bg-white p-8 rounded-[40px] border shadow-sm flex justify-between items-end">
        <div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Tracking</span>
          <h2 className="text-3xl font-black text-slate-800">{latestRequest.id}</h2>
          <p className="text-slate-400 font-medium">Destination: {latestRequest.location}</p>
        </div>
        <div className="text-right">
          <p className="text-red-600 font-black text-5xl italic">{latestRequest.bloodGroup}</p>
          <span className="text-[10px] font-black text-red-300 uppercase">Urgent Requirement</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-100 rounded-[40px] h-[500px] border-2 border-dashed flex flex-col items-center justify-center text-slate-300 relative overflow-hidden">
           {/* Animated Pulse for "Live" effect */}
           <div className="absolute w-20 h-20 bg-red-500/10 rounded-full animate-ping"></div>
           <MapPin size={40} className="text-red-500 relative z-10" />
           <p className="mt-4 font-black text-slate-400 uppercase tracking-widest text-xs">Live GPS Tracking Enabled</p>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] border shadow-sm">
            <h4 className="font-black text-slate-800 mb-6">Delivery Partner</h4>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-slate-900 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black">RS</div>
              <div><p className="font-black text-slate-800">Rajesh Sharma</p><p className="text-xs text-slate-400 font-bold">5.0 ★ Rating</p></div>
            </div>
            <button className="w-full bg-green-500 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg shadow-green-100 hover:scale-105 transition-all">
              <Phone size={18} /> Call Rajesh
            </button>
          </div>

          <div className="bg-white p-8 rounded-[32px] border shadow-sm">
            <h4 className="font-black text-slate-800 mb-6">ETA</h4>
            <div className="flex items-center gap-4 text-red-600">
              <Clock size={32} />
              <div><p className="text-4xl font-black">08 min</p><p className="text-xs font-bold opacity-60 uppercase">Expected Arrival</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}