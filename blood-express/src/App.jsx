import React, { useState, useEffect } from 'react';
import { LayoutDashboard, PlusSquare, MapPin, History, User, Search, Bell, LogOut } from 'lucide-react';
import dbData from '../db.json';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import NewRequest from './pages/NewRequest';
import TrackDelivery from './pages/TrackDelivery';
import Profile from './pages/Profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [requests, setRequests] = useState([]);
  const [user, setUser] = useState(dbData.profile);

  // Initialize Data from JSON
  useEffect(() => {
    const savedRequests = localStorage.getItem('blood_requests');
    const savedUser = localStorage.getItem('user_profile');

    if (!savedRequests) {
      localStorage.setItem('blood_requests', JSON.stringify(dbData.requests));
      setRequests(dbData.requests);
    } else {
      setRequests(JSON.parse(savedRequests));
    }

    if (!savedUser) {
      localStorage.setItem('user_profile', JSON.stringify(dbData.profile));
      setUser(dbData.profile);
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (currentPage === 'landing') return <LandingPage onLogin={() => setCurrentPage('login')} />;
  if (currentPage === 'login') return <Login onLogin={() => setCurrentPage('dashboard')} onSignUp={() => setCurrentPage('signup')} onBack={() => setCurrentPage('landing')} />;
  if (currentPage === 'signup') return <SignUp onSignUp={() => setCurrentPage('profile')} onBack={() => setCurrentPage('login')} />;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F172A] text-white flex flex-col fixed h-full z-20">
        <div className="p-8 text-2xl font-bold italic cursor-pointer" onClick={() => setCurrentPage('landing')}>BloodExpress</div>
        <nav className="flex-1 mt-4">
          <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} active={currentPage === 'dashboard'} onClick={setCurrentPage} />
          <NavItem id="request" label="New Request" icon={PlusSquare} active={currentPage === 'request'} onClick={setCurrentPage} />
          <NavItem id="track" label="Track Delivery" icon={MapPin} active={currentPage === 'track'} onClick={setCurrentPage} />
          <NavItem id="history" label="History" icon={History} active={currentPage === 'history'} onClick={setCurrentPage} />
          <NavItem id="profile" label="Profile" icon={User} active={currentPage === 'profile'} onClick={setCurrentPage} />
        </nav>
        <div className="p-6 border-t border-slate-800">
          <button onClick={() => setCurrentPage('landing')} className="flex items-center gap-3 text-slate-400 hover:text-white font-bold"><LogOut size={20} /> Logout</button>
        </div>
      </aside>

      <div className="flex-1 ml-64">
        <header className="h-20 bg-white border-b px-10 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input className="w-full bg-slate-50 rounded-xl py-2.5 pl-10 border border-slate-200 outline-none" placeholder="Search orders..." />
          </div>
          <div className="flex items-center gap-6">
            <Bell size={22} className="text-slate-400" />
            <div className="flex items-center gap-3 border-l pl-6 cursor-pointer" onClick={() => setCurrentPage('profile')}>
              <div className="bg-[#E10600] text-white w-10 h-10 rounded-full flex items-center justify-center font-black">
                {user.name.charAt(0)}
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-800">{user.name}</p>
                <p className="text-slate-400 font-bold uppercase tracking-tighter">Verified</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-10 page-fade">
          {currentPage === 'dashboard' && <DashboardHome requests={requests} onNewRequest={() => setCurrentPage('request')} />}
          {currentPage === 'request' && <NewRequest onComplete={() => setCurrentPage('dashboard')} />}
          {currentPage === 'track' && <TrackDelivery requests={requests} />}
          {currentPage === 'profile' && <Profile user={user} setUser={setUser} />}
          {currentPage === 'history' && <HistoryTable requests={requests} setRequests={setRequests} />}
        </main>
      </div>
    </div>
  );
}

function NavItem({ id, label, icon: Icon, active, onClick }) {
  return (
    <div onClick={() => onClick(id)} className={`flex items-center gap-4 px-8 py-4 cursor-pointer transition-all ${active ? 'bg-[#E10600] text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
      <Icon size={20} /> <span className="font-bold">{label}</span>
    </div>
  );
}

function DashboardHome({ requests, onNewRequest }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard num={requests.length} label="Requests" color="bg-blue-600" />
        <StatCard num={requests.filter(r => r.status !== "Delivered").length} label="In Transit" color="bg-amber-500" />
        <StatCard num={requests.filter(r => r.status === "Delivered").length} label="Completed" color="bg-green-500" />
      </div>
      <div className="bg-white p-8 rounded-[32px] border flex justify-between items-center shadow-sm">
        <h3 className="font-bold text-lg">Need an urgent blood delivery?</h3>
        <button onClick={onNewRequest} className="bg-[#E10600] text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">Create New Request</button>
      </div>
    </div>
  );
}

function HistoryTable({ requests, setRequests }) {
  const deleteItem = (id) => {
    const filtered = requests.filter(r => r.id !== id);
    setRequests(filtered);
    localStorage.setItem('blood_requests', JSON.stringify(filtered));
  };

  return (
    <div className="bg-white rounded-[32px] border shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase">
          <tr><th className="px-6 py-4">ID</th><th className="px-6 py-4">Patient</th><th className="px-6 py-4">Status</th><th className="px-6 py-4 text-right">Manage</th></tr>
        </thead>
        <tbody className="divide-y">
          {requests.map(r => (
            <tr key={r.id} className="text-sm">
              <td className="px-6 py-4 font-bold">{r.id}</td>
              <td className="px-6 py-4 font-medium">{r.patientName} ({r.bloodGroup})</td>
              <td className={`px-6 py-4 font-bold ${r.status === 'Delivered' ? 'text-green-500' : 'text-amber-500'}`}>{r.status}</td>
              <td className="px-6 py-4 text-right"><button onClick={() => deleteItem(r.id)} className="text-red-500 font-bold">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ num, label, color }) {
  return (
    <div className="bg-white p-6 rounded-[28px] border flex items-center gap-4 shadow-sm">
      <div className={`${color} text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black`}>{num}</div>
      <span className="text-slate-500 font-bold">{label}</span>
    </div>
  );
}