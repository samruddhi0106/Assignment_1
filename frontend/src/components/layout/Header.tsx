import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, GraduationCap } from 'lucide-react';

export const Header: React.FC = () => {
  const { teacherName, logout } = useAuth();

  return (
    <header className="bg-slate-900 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">Student Attendance System</h1>
            <p className="text-xs text-slate-400">Class Teacher Workspace</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-right">
            <span className="block text-xs text-slate-400">Signed in as</span>
            <span className="text-sm font-semibold text-indigo-300">{teacherName || 'Class Teacher'}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/20 text-sm px-4 py-2 rounded-xl transition font-medium"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </header>
  );
};