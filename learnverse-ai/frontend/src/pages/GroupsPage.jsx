import React, { useState } from 'react';
import { groupAPI } from '../services/api';
import { Users, Plus, MessageSquare, ShieldCheck, UserCheck, Lock } from 'lucide-react';

export const GroupsPage = () => {
  const [groups, setGroups] = useState([
    {
      id: 'g-1',
      name: 'NLP & AI Study Group',
      description: 'Collaborative group discussing transformer models, stemming, and dataset curation.',
      membersCount: 14,
      isPrivate: true,
      joined: true
    },
    {
      id: 'g-2',
      name: 'Machine Learning Research Circle',
      description: 'Weekly paper reviews, benchmark discussion, and Kaggle team prep.',
      membersCount: 28,
      isPrivate: false,
      joined: false
    }
  ]);
  const [showCreate, setShowCreate] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', description: '', isPrivate: false });

  const handleJoin = (id) => {
    setGroups(groups.map((g) => (g.id === id ? { ...g, joined: true, membersCount: g.membersCount + 1 } : g)));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    const created = {
      id: `g-${Date.now()}`,
      name: newGroup.name,
      description: newGroup.description,
      membersCount: 1,
      isPrivate: newGroup.isPrivate,
      joined: true
    };
    setGroups([created, ...groups]);
    setShowCreate(false);
    setNewGroup({ name: '', description: '', isPrivate: false });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Study Groups & Collaboration</h1>
          <p className="text-sm text-slate-400">Join subject groups, share study resources, and participate in peer discussions</p>
        </div>

        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>Create Study Group</span>
        </button>
      </div>

      {showCreate && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white">Create New Group</h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <input
              type="text"
              required
              value={newGroup.name}
              onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
              placeholder="Group Name (e.g. Deep Learning Squad)"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
            <textarea
              rows={2}
              value={newGroup.description}
              onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
              placeholder="Group purpose and study goals..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            ></textarea>

            <button
              type="submit"
              className="px-5 py-2.5 bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs"
            >
              Confirm & Launch Group
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((g) => (
          <div key={g.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-bold text-white">{g.name}</h3>
                  {g.isPrivate && <Lock className="h-3.5 w-3.5 text-amber-400" title="Private Group" />}
                </div>
                <p className="text-xs text-slate-400 mt-1">{g.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-800">
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4 text-cyan-400" /> {g.membersCount} Members
              </span>

              {g.joined ? (
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-semibold flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5" /> Joined Member
                </span>
              ) : (
                <button
                  onClick={() => handleJoin(g.id)}
                  className="px-4 py-1.5 bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs"
                >
                  Join Group
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupsPage;
