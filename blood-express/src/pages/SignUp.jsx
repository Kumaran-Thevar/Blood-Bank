import React, { useState } from 'react';
import { User, Mail, Lock, Phone, ArrowLeft } from 'lucide-react';

export default function SignUp({ onSignUp, onBack }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', bg: 'A+' });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user_profile', JSON.stringify({ ...formData, address: 'Update your address' }));
    onSignUp();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 page-fade">
      <button onClick={onBack} className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-red-600 font-bold"><ArrowLeft size={20} /> Back</button>
      <div className="w-full max-w-lg bg-white rounded-[40px] shadow-2xl p-12 border border-slate-100">
        <h2 className="text-4xl font-black text-slate-800 mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input required placeholder="Full Name" className="w-full bg-slate-50 border rounded-2xl py-5 px-6 outline-none focus:border-red-500" onChange={e => setFormData({...formData, name: e.target.value})} />
          <input required type="email" placeholder="Email Address" className="w-full bg-slate-50 border rounded-2xl py-5 px-6 outline-none focus:border-red-500" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input required type="tel" placeholder="Phone Number" className="w-full bg-slate-50 border rounded-2xl py-5 px-6 outline-none focus:border-red-500" onChange={e => setFormData({...formData, phone: e.target.value})} />
          <div className="bg-slate-50 border rounded-2xl py-5 px-6 flex justify-between items-center">
            <span className="font-bold text-slate-400">Blood Group</span>
            <select className="bg-transparent font-black text-red-600 outline-none" onChange={e => setFormData({...formData, bg: e.target.value})}>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full bg-[#E10600] text-white py-5 rounded-3xl font-black text-xl shadow-xl shadow-red-200 mt-4">Create Account</button>
        </form>
      </div>
    </div>
  );
}