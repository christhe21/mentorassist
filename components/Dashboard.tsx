import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Task } from '../types';
import { TrendingUp, AlertCircle, Award } from 'lucide-react';

interface DashboardProps {
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  // Mock data for autonomy trend (simulating history)
  const autonomyData = [
    { week: 'W1', score: 2 },
    { week: 'W2', score: 3 },
    { week: 'W3', score: 2 },
    { week: 'W4', score: 4 }, // Slight improvement
  ];

  const taskStats = [
    { name: 'To Do', count: tasks.filter(t => t.status === 'todo').length },
    { name: 'In Progress', count: tasks.filter(t => t.status === 'in-progress').length },
    { name: 'Done', count: tasks.filter(t => t.status === 'done').length },
  ];

  const avgAutonomy = tasks.length > 0 
    ? (tasks.reduce((acc, t) => acc + t.autonomyLevel, 0) / tasks.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-500">Independence Score</h3>
            <TrendingUp size={18} className="text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-slate-800">{avgAutonomy}<span className="text-sm text-slate-400 font-normal">/10</span></div>
          <p className="text-xs text-slate-500 mt-2">Target: 7/10 by Q4</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-500">Pending Tasks</h3>
            <AlertCircle size={18} className="text-amber-500" />
          </div>
          <div className="text-3xl font-bold text-slate-800">{tasks.filter(t => t.status !== 'done').length}</div>
          <p className="text-xs text-slate-500 mt-2">Require clearer definitions?</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-500">Completed</h3>
            <Award size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-slate-800">{tasks.filter(t => t.status === 'done').length}</div>
          <p className="text-xs text-slate-500 mt-2">Total tasks shipped</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
          <h3 className="text-slate-800 font-semibold mb-6">Autonomy Trend</h3>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={autonomyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
          <h3 className="text-slate-800 font-semibold mb-6">Task Status Distribution</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={taskStats} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
              <XAxis type="number" axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;