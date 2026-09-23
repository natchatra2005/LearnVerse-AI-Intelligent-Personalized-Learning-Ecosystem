import React, { useState } from 'react';
import { Users, Shield, Trash2, Edit3, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminUsersPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([
    { id: 'u-1', fullName: 'Alex Mercer', email: 'alex@university.edu', role: 'STUDENT', createdAt: '2026-09-18' },
    { id: 'u-2', fullName: 'Dr. Sarah Connor', email: 'admin@learnverse.ai', role: 'ADMIN', createdAt: '2026-09-15' },
    { id: 'u-3', fullName: 'David Chen', email: 'david@university.edu', role: 'STUDENT', createdAt: '2026-09-20' }
  ]);

  const toggleRole = (id) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, role: u.role === 'ADMIN' ? 'STUDENT' : 'ADMIN' } : u)));
  };

  const deleteUser = (id) => {
    if (!window.confirm('Delete user account?')) return;
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/admin')}
        className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Admin Panel</span>
      </button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">User Account Management</h1>
          <p className="text-sm text-slate-400">View and update system roles for students and administrators</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Registered</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-slate-800/80 hover:bg-slate-950/50">
                <td className="p-4 font-semibold text-white">{u.fullName}</td>
                <td className="p-4 text-slate-400">{u.email}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.role === 'ADMIN' ? 'bg-red-500/10 text-red-400' : 'bg-cyan-500/10 text-cyan-400'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-slate-500 text-xs">{u.createdAt}</td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => toggleRole(u.id)}
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium"
                  >
                    Toggle Role
                  </button>
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPage;
