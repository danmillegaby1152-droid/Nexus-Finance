import React from 'react';
import { MOCK_GOALS } from '../constants';
import { Target, Calendar } from 'lucide-react';

const Goals: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Metas Financeiras</h2>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
          Nova Meta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_GOALS.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                   <div className={`p-3 rounded-lg ${goal.color.replace('bg-', 'bg-opacity-10 text-').replace('500', '600')}`}>
                      <Target className="w-6 h-6" />
                   </div>
                   <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded text-slate-500">
                     {progress.toFixed(0)}%
                   </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800">{goal.name}</h3>
                <div className="mt-2 text-sm text-slate-500 flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Alvo: {new Date(goal.deadline).toLocaleDateString()}
                </div>
              </div>
              
              <div className="mt-6">
                 <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-slate-600">R$ {goal.currentAmount.toLocaleString()}</span>
                    <span className="text-slate-400">R$ {goal.targetAmount.toLocaleString()}</span>
                 </div>
                 <div className="w-full bg-slate-100 rounded-full h-2.5">
                   <div 
                     className={`h-2.5 rounded-full ${goal.color}`} 
                     style={{ width: `${progress}%` }}
                   ></div>
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;