import React, { useState } from 'react';
import { Mail, Phone, MapPin, ShieldCheck, Edit2, Save } from 'lucide-react';

export default function Profile({ user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    localStorage.setItem('user_profile', JSON.stringify(user));
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto page-fade">
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-[#0F172A] p-12 text-white flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#E10600] rounded-3xl flex items-center justify-center text-4xl font-black shadow-xl">
              {user.name.charAt(0)}
            </div>
            <div>
              {isEditing ? (
                <input 
                  className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-2xl font-black outline-none focus:border-red-500" 
                  value={user.name} 
                  onChange={e => setUser({...user, name: e.target.value})} 
                />
              ) : (
                <h2 className="text-3xl font-black flex items-center gap-2">{user.name} <ShieldCheck className="text-blue-400" /></h2>
              )}
              <p className="text-slate-400 uppercase font-bold text-xs tracking-widest mt-1">Verified Patient</p>
            </div>
          </div>
          <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} 
            className={`${isEditing ? 'bg-green-500' : 'bg-white/10'} p-4 rounded-2xl flex items-center gap-2 transition-all`}>
            {isEditing ? <><Save size={20}/> Save</> : <><Edit2 size={20}/> Edit Profile</>}
          </button>
        </div>

        <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b pb-2">Information</h3>
            <EditableItem label="Email" value={user.email} isEditing={isEditing} icon={Mail} onChange={v => setUser({...user, email: v})} />
            <EditableItem label="Phone" value={user.phone} isEditing={isEditing} icon={Phone} onChange={v => setUser({...user, phone: v})} />
            <EditableItem label="Address" value={user.address} isEditing={isEditing} icon={MapPin} onChange={v => setUser({...user, address: v})} />
          </div>
          <div className="bg-red-50 p-10 rounded-[32px] border border-red-100 text-center flex flex-col justify-center">
             <p className="text-red-600 font-black text-xs uppercase mb-4">Blood Group</p>
             {isEditing ? (
               <select className="bg-white border p-2 rounded-xl text-2xl font-black text-red-600 outline-none" value={user.bg} onChange={e => setUser({...user, bg: e.target.value})}>
                 {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
               </select>
             ) : <p className="text-red-600 text-6xl font-black">{user.bg}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableItem({ label, value, isEditing, icon: Icon, onChange }) {
  return (
    <div className="flex gap-4">
      <div className="bg-slate-50 p-4 rounded-2xl text-slate-300 h-fit"><Icon size={20}/></div>
      <div className="flex-1">
        <p className="text-slate-400 text-[10px] font-black uppercase mb-1">{label}</p>
        {isEditing ? (
          <input className="w-full bg-slate-50 border rounded-xl px-4 py-2 font-bold outline-none focus:border-red-500" value={value} onChange={e => onChange(e.target.value)} />
        ) : <p className="text-slate-800 font-bold text-lg">{value}</p>}
      </div>
    </div>
  );
}