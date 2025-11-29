import React, { useState } from 'react';
import { Task } from '../types';
import { Plus, Check, MoreHorizontal, Clock, Star } from 'lucide-react';

interface TaskManagerProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

const TaskManager: React.FC<TaskManagerProps> = ({ tasks, setTasks }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      description: newTaskDesc,
      status: 'todo',
      autonomyLevel: 0,
      feedback: ''
    };
    setTasks([...tasks, task]);
    setIsAdding(false);
    setNewTaskTitle('');
    setNewTaskDesc('');
  };

  const updateStatus = (id: string, status: Task['status']) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const updateAutonomy = (id: string, level: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, autonomyLevel: level } : t));
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'todo': return 'bg-slate-100 text-slate-600';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'review': return 'bg-amber-100 text-amber-700';
      case 'done': return 'bg-emerald-100 text-emerald-700';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-xl font-bold text-slate-800">Task Contract</h2>
            <p className="text-slate-500 text-sm">Clear requirements reduce "basic questions".</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
        >
          <Plus size={16} /> Assign Task
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 bg-white p-4 rounded-xl border border-indigo-200 shadow-sm animate-fadeIn">
          <input
            type="text"
            placeholder="Task Title (Be extremely specific)"
            className="w-full mb-3 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <textarea
            placeholder="Definition of Done: What exactly needs to be true for this to be complete?"
            className="w-full mb-3 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm h-24"
            value={newTaskDesc}
            onChange={(e) => setNewTaskDesc(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <button onClick={() => setIsAdding(false)} className="px-3 py-1 text-slate-500 text-sm">Cancel</button>
            <button onClick={addTask} className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Create Assignment</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 overflow-y-auto pb-10">
        {tasks.map(task => (
          <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)} uppercase tracking-wide`}>
                  {task.status.replace('-', ' ')}
                </span>
                <h3 className="text-lg font-semibold text-slate-800 mt-2">{task.title}</h3>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            <p className="text-slate-600 text-sm mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
              {task.description || "No description provided."}
            </p>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
               <div className="flex items-center gap-2">
                 <span className="text-xs text-slate-500">Autonomy Score:</span>
                 <div className="flex">
                   {[1, 2, 3, 4, 5].map((star) => (
                     <Star 
                       key={star} 
                       size={16} 
                       className={`cursor-pointer ${star <= task.autonomyLevel ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                       onClick={() => updateAutonomy(task.id, star)}
                     />
                   ))}
                 </div>
               </div>

               <div className="flex gap-2">
                  {task.status !== 'done' && (
                    <button 
                      onClick={() => updateStatus(task.id, 'done')}
                      className="text-xs bg-emerald-50 text-emerald-600 hover:bg-emerald-100 px-3 py-1.5 rounded-md font-medium flex items-center gap-1 border border-emerald-200"
                    >
                      <Check size={14} /> Mark Done
                    </button>
                  )}
                  {task.status === 'todo' && (
                    <button 
                      onClick={() => updateStatus(task.id, 'in-progress')}
                      className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-md font-medium flex items-center gap-1 border border-blue-200"
                    >
                      <Clock size={14} /> Start
                    </button>
                  )}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManager;