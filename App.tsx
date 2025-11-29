import React, { useState } from 'react';
import { LayoutDashboard, MessageCircle, BrainCircuit, Users, LogOut, Menu } from 'lucide-react';
import Dashboard from './components/Dashboard';
import RubberDuck from './components/RubberDuck';
import MentorCoach from './components/MentorCoach';
import TaskManager from './components/TaskManager';
import { ViewState, Task } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.Dashboard);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Shared State for Tasks (In a real app, this would be in a Context or Database)
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Implement Login Form Validation',
      description: 'Create a reusable hook for form validation. Use Zod schema. Must handle email and password complexity.',
      status: 'in-progress',
      autonomyLevel: 2,
      feedback: 'Asked too many questions about Zod syntax.'
    },
    {
      id: '2',
      title: 'Fix Navigation Bug on Mobile',
      description: 'Menu does not close when clicking outside. Research "useOnClickOutside" hooks.',
      status: 'todo',
      autonomyLevel: 0,
      feedback: ''
    },
     {
      id: '3',
      title: 'Set up CI/CD Pipeline',
      description: 'Configure GitHub Actions to run tests on PR.',
      status: 'done',
      autonomyLevel: 4, // out of 5 for this simplified scale
      feedback: 'Good job, did 90% alone.'
    }
  ]);

  const navItems = [
    { id: ViewState.Dashboard, label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: ViewState.TaskManager, label: 'Task Contracts', icon: <Users size={20} /> },
    { id: ViewState.RubberDuck, label: 'The "Rubber Duck"', icon: <BrainCircuit size={20} /> },
    { id: ViewState.MentorCoach, label: 'Mentor Advisor', icon: <MessageCircle size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-white border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            AutonomyBuilder
          </h1>
          <p className="text-xs text-slate-400 mt-1">Mentor Toolkit v1.0</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                currentView === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 rounded-lg p-3">
             <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Current Mode</div>
             <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                Logged in as Mentor
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center z-20">
           <h1 className="font-bold">AutonomyBuilder</h1>
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
             <Menu />
           </button>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-14 left-0 w-full bg-slate-800 z-10 border-b border-slate-700 shadow-xl md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left p-4 border-b border-slate-700 ${currentView === item.id ? 'bg-slate-700 text-white' : 'text-slate-300'}`}
              >
                <div className="flex items-center gap-3">
                  {item.icon} {item.label}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* View Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            <header className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                {navItems.find(n => n.id === currentView)?.label}
              </h2>
              <p className="text-slate-500 text-sm">
                {currentView === ViewState.RubberDuck && "Direct your mentee here BEFORE they ask you."}
                {currentView === ViewState.MentorCoach && "Private coaching for your management skills."}
                {currentView === ViewState.TaskManager && "Track deliverables and autonomy scores."}
                {currentView === ViewState.Dashboard && "High-level overview of progress."}
              </p>
            </header>

            <div className="h-[calc(100%-80px)]">
              {currentView === ViewState.Dashboard && <Dashboard tasks={tasks} />}
              {currentView === ViewState.RubberDuck && <RubberDuck />}
              {currentView === ViewState.MentorCoach && <MentorCoach />}
              {currentView === ViewState.TaskManager && <TaskManager tasks={tasks} setTasks={setTasks} />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;