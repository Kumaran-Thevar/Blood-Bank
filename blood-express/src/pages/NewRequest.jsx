import React, { useState } from 'react';
import { Upload, Minus, Plus, CheckCircle2 } from 'lucide-react';

export default function NewRequest({ onComplete }) {
  const [formData, setFormData] = useState({ patientName: '', bloodGroup: '', units: 1, location: '' });
  const [fileLabel, setFileLabel] = useState("Click to upload prescription");

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem('blood_requests') || '[]');
    const newRequest = {
      ...formData,
      id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "In Transit",
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('blood_requests', JSON.stringify([newRequest, ...existing]));
    alert("Request Created Locally!");
    onComplete();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-[40px] border border-slate-100 p-12 shadow-sm">
        <h3 className="text-3xl font-black mb-10 text-slate-800">Blood Request Form</h3>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-sm font-bold text-slate-600 mb-3">Patient Name *</label>
            <input required type="text" placeholder="Full name of patient" className="w-full px-6 py-4 rounded-2xl border border-slate-200 outline-none focus:border-red-500 bg-slate-50/50 transition-all"
              onChange={(e) => setFormData({...formData, patientName: e.target.value})} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-3">Blood Group *</label>
              <select required className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50"
                onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}>
                <option value="">Select Group</option>
                {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-3">Units Required</label>
              <div className="flex items-center gap-6 border border-slate-200 rounded-2xl p-2 px-6 bg-slate-50/50">
                <Minus className="cursor-pointer text-slate-400 hover:text-red-500" onClick={() => setFormData({...formData, units: Math.max(1, formData.units - 1)})} />
                <span className="font-black text-xl text-slate-800 w-10 text-center">{formData.units}</span>
                <Plus className="cursor-pointer text-slate-400 hover:text-red-500" onClick={() => setFormData({...formData, units: formData.units + 1})} />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-600 mb-3">Prescription</label>
            <label className="border-2 border-dashed border-slate-200 rounded-[32px] p-10 flex flex-col items-center justify-center hover:bg-red-50 hover:border-red-200 cursor-pointer transition-all group">
              <Upload className="text-slate-300 group-hover:text-red-400 mb-4" size={40} />
              <span className="text-slate-500 font-bold">{fileLabel}</span>
              <input type="file" className="hidden" onChange={(e) => setFileLabel(e.target.files[0]?.name || fileLabel)} />
            </label>
          </div>

          <button type="submit" className="w-full bg-[#E10600] text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-red-200 hover:scale-[1.02] active:scale-95 transition-all">
            Confirm & Dispatch
          </button>
        </form>
      </div>
    </div>
  );
}