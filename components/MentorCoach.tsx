import React, { useState } from 'react';
import { MessageSquare, Shield, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { getMentorAdvice } from '../services/geminiService';

const MentorCoach: React.FC = () => {
  const [situation, setSituation] = useState('');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    if (!situation.trim()) return;
    setLoading(true);
    setAdvice(null);
    const result = await getMentorAdvice(situation);
    setAdvice(result);
    setLoading(false);
  };

  const commonScenarios = [
    "He didn't read the documentation I sent.",
    "He keeps asking me the same question.",
    "He is rude when I give feedback.",
    "He is not delivering tasks on time."
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Section */}
      <div className="flex flex-col gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <Shield size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">Mentor's Safe Space</h2>
              <p className="text-slate-500 text-sm">Describe the behavior. Get professional management advice.</p>
            </div>
          </div>

          <textarea
            className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-700 text-sm resize-none"
            placeholder="e.g., I explained the Git workflow yesterday, but today he pushed directly to main again and broke the build. When I asked why, he shrugged."
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
          />

          <div className="mt-4 flex justify-between items-center">
            <div className="text-xs text-slate-400">Be specific about the behavior.</div>
            <button
              onClick={handleGetAdvice}
              disabled={loading || !situation}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <MessageSquare size={16} />}
              Generate Advice
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Common Scenarios</h3>
          <div className="space-y-2">
            {commonScenarios.map((s, i) => (
              <button
                key={i}
                onClick={() => setSituation(s)}
                className="w-full text-left p-3 rounded-lg border border-slate-100 hover:bg-slate-50 hover:border-indigo-200 transition-all text-slate-700 text-sm flex items-center justify-between group"
              >
                <span>{s}</span>
                <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-500" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output Section */}
      <div className="flex flex-col h-full min-h-[400px]">
        {advice ? (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full overflow-y-auto animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" />
              Recommended Approach
            </h3>
            <div className="prose prose-sm prose-slate max-w-none">
              <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                {advice}
              </div>
            </div>
            <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
              <h4 className="text-indigo-900 font-semibold text-sm mb-1">Remember</h4>
              <p className="text-indigo-700 text-xs">
                You are not responsible for his emotions, only for delivering clear feedback and setting the standard for the team.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400 flex-col gap-3">
             <div className="p-4 bg-white rounded-full shadow-sm">
                <Shield size={32} className="text-slate-300" />
             </div>
             <p>Enter a situation to receive coaching.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MentorCoach;