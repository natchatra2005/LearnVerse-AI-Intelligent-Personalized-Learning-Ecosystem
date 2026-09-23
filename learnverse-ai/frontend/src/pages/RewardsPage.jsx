import React from 'react';
import { Award, Flame, Star, CheckCircle2, ShieldCheck } from 'lucide-react';

export const RewardsPage = () => {
  const points = 450;
  const streakDays = 5;

  const badges = [
    { name: 'RAG Pioneer', desc: 'Uploaded and processed first PDF material', unlocked: true, icon: '📄' },
    { name: 'Quiz Master', desc: 'Scored 80%+ on an adaptive MCQ assessment', unlocked: true, icon: '🏆' },
    { name: 'Streak Scholar', desc: 'Maintained 5 consecutive study days', unlocked: true, icon: '🔥' },
    { name: 'AI Scholar', desc: 'Generated over 10 smart revision notes', unlocked: false, icon: '💡' }
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex Mercer', points: 680, streak: 8 },
    { rank: 2, name: 'Samantha Lee', points: 590, streak: 6 },
    { rank: 3, name: 'Student (You)', points: 450, streak: 5 },
    { rank: 4, name: 'David Chen', points: 390, streak: 3 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Gamification & Rewards</h1>
        <p className="text-sm text-slate-400">Earn learning points for verified activities, unlock badges, and top leaderboards</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Learning Points</span>
            <h3 className="text-3xl font-extrabold text-cyan-400 mt-1">{points} XP</h3>
          </div>
          <Star className="h-8 w-8 text-cyan-400" />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Study Streak</span>
            <h3 className="text-3xl font-extrabold text-orange-400 mt-1">{streakDays} Days</h3>
          </div>
          <Flame className="h-8 w-8 text-orange-400" />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Badges Unlocked</span>
            <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">3 / 4</h3>
          </div>
          <Award className="h-8 w-8 text-emerald-400" />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4">
        <h3 className="text-lg font-bold text-white">Achievement Badges</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.name}
              className={`p-5 rounded-2xl border ${
                b.unlocked ? 'bg-slate-950 border-cyan-500/30' : 'bg-slate-950/40 border-slate-800 opacity-50'
              }`}
            >
              <div className="text-3xl mb-2">{b.icon}</div>
              <h4 className="text-sm font-bold text-white">{b.name}</h4>
              <p className="text-xs text-slate-400 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4">
        <h3 className="text-lg font-bold text-white">Student Leaderboard</h3>
        <div className="space-y-2">
          {leaderboard.map((user) => (
            <div
              key={user.rank}
              className={`p-4 rounded-xl flex items-center justify-between text-sm ${
                user.name.includes('You') ? 'bg-cyan-500/10 border border-cyan-500/30 font-bold text-cyan-300' : 'bg-slate-950 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className="w-6 font-bold text-slate-400">#{user.rank}</span>
                <span>{user.name}</span>
              </div>
              <div className="flex items-center space-x-6">
                <span>🔥 {user.streak} Days</span>
                <span className="font-bold text-cyan-400">{user.points} XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
